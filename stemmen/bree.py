"""Spreekt stemmen/bree.json in met Bree (Azure) voor Shuttle-school 2.0 en zet de opnames in bree/<id>-<n>.mp3.
Knipt stilte weg, brengt alles op hetzelfde volume en laat Azure elke opname uitschrijven ter controle (bree/tekst.json).
Raakt de app niet. Bestaande opnames blijven staan; tussendoor wordt steeds opgeslagen."""
import json, os, re, subprocess, threading, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from xml.sax.saxutils import escape

import numpy as np

KEY = os.environ['AZURE_SPEECH_KEY'].strip()
REG = os.environ['AZURE_SPEECH_REGION'].strip().lower()
TTS = f'https://{REG}.tts.speech.microsoft.com/cognitiveservices/v1'
STT = (f'https://{REG}.stt.speech.microsoft.com/speech/recognition/conversation/'
       'cognitiveservices/v1?language=nl-NL&format=detailed&wordLevelTimestamps=true')
STEM = 'en-US-Bree:DragonHDLatestNeural'
UIT, BEGIN, MAXTIJD = 'bree', time.time(), 330 * 60
os.makedirs(UIT, exist_ok=True)
TF = f'{UIT}/tekst.json'
tekst = json.load(open(TF, encoding='utf-8')) if os.path.exists(TF) else {}
slot, stop, stt_op, fouten = threading.Lock(), threading.Event(), threading.Event(), {}


class Tempo:
    """Zoveel aanvragen per seconde als Azure toelaat: begin vlot, en ga naar het gratis tempo zodra Azure remt."""
    def __init__(self, pauze, traag):
        self.pauze, self.traag, self.vrij, self.rem, self.s = pauze, traag, 0, 0, threading.Lock()

    def wacht(self):
        with self.s:
            nu = time.time()
            t = max(nu, self.vrij)
            self.vrij = t + self.pauze
        time.sleep(t - nu)

    def geremd(self):
        with self.s:
            self.rem += 1
            self.pauze = min(self.traag, self.pauze * 1.6)
            self.vrij = max(self.vrij, time.time() + 8)
            print('Azure remt, pauze nu', round(self.pauze, 2), flush=True)


tts, stt = Tempo(.35, 3.1), Tempo(.35, 1.5)


def haal(tempo, url, data, kop):
    for poging in range(8):
        if stop.is_set():
            return None
        tempo.wacht()
        try:
            return urllib.request.urlopen(urllib.request.Request(url, data=data, headers={
                'Ocp-Apim-Subscription-Key': KEY, 'User-Agent': 'stemmen', **kop}), timeout=90).read()
        except urllib.error.HTTPError as e:
            uitleg = e.read()[:300]
            if e.code == 429:
                tempo.geremd()
                time.sleep(5 * (poging + 1))
            elif e.code in (401, 403):
                print('Azure weigert:', e.code, uitleg, flush=True)
                stop.set()
            elif e.code == 400:
                raise RuntimeError(f'HTTP 400 {uitleg}')
            else:
                time.sleep(4 * (poging + 1))
        except OSError:
            time.sleep(4 * (poging + 1))
    raise RuntimeError('te vaak mislukt')


def ff(args, data):
    return subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', *args], input=data, capture_output=True, check=True).stdout


def netjes(mp3):
    a = np.frombuffer(ff(['-i', 'pipe:0', '-ac', '1', '-ar', '24000', '-f', 's16le', '-'], mp3), np.int16).astype(np.float32) / 32768
    n = 240
    e = np.sqrt((a[:len(a) // n * n].reshape(-1, n) ** 2).mean(1))
    luid = np.where(e > e.max() * .012)[0]
    a = a[max(0, luid[0] * n - 960):(luid[-1] + 1) * n + 3360].copy()
    actief = e[e > e.max() * .1]
    sterk = min(.12 / np.sqrt((actief ** 2).mean()), .97 / np.abs(a).max())
    a *= sterk
    k = min(1200, len(a))
    a[-k:] *= np.linspace(1, 0, k)
    return a


def met_rust(t):
    """Tekst voor SSML; alleen <break time=".."/> blijft staan."""
    return re.sub(r'&lt;break time="(\w+)"/&gt;', r'<break time="\1"/>', escape(t))


def neem(o, i):
    naam = f"{o['id']}-{i}"
    pad = f'{UIT}/{naam}.mp3'
    try:
        if not os.path.exists(pad):
            ssml = ("<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='nl-NL'>"
                    f"<voice name='{STEM}'><lang xml:lang='nl-NL'>{met_rust(o.get('v', {}).get(str(i), o['s']))}</lang></voice></speak>")
            ruw = haal(tts, TTS, ssml.encode(), {'Content-Type': 'application/ssml+xml; charset=utf-8',
                                                 'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3'})
            if not ruw:
                return
            a = netjes(ruw)
            pcm = (np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()
            mp3 = ff(['-f', 's16le', '-ar', '24000', '-ac', '1', '-i', 'pipe:0', '-c:a', 'libmp3lame', '-b:a', '40k',
                      '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], pcm)
            with open(pad + '.deel', 'wb') as f:
                f.write(mp3)
            os.replace(pad + '.deel', pad)
        if naam not in tekst and not stt_op.is_set():
            wav = ff(['-i', pad, '-af', 'adelay=400,apad=pad_dur=0.6', '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', '-f', 'wav', '-'], None)
            r = haal(stt, STT, wav, {'Accept': 'application/json',
                                     'Content-Type': 'audio/wav; codecs=audio/pcm; samplerate=16000'})
            if not r:
                return
            b = (json.loads(r).get('NBest') or [{}])[0]
            with slot:
                tekst[naam] = {'t': b.get('Lexical', ''), 'z': b.get('Confidence'),
                               'w': [[w['Word'], round(w['Offset'] / 1e7 - .4, 2), round(w['Duration'] / 1e7, 2)] for w in b.get('Words', [])]}
    except Exception as e:
        if 'Quota exceeded' in str(e):  # gratis uitschrijven van Azure is op: alleen nog inspreken, controle met luister.py
            stt_op.set()
        fouten[naam] = str(e)[:200]


def bewaar():
    with slot:
        json.dump(tekst, open(TF, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        json.dump(fouten, open(f'{UIT}/fouten.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    tak = os.environ['GITHUB_REF_NAME']
    for c in (['git', 'add', UIT, ':!*.deel'], ['git', 'commit', '-qm', 'Opnames van Bree voor 2.0 [skip ci]'],
              ['git', 'pull', '-q', '--rebase', '--autostash', 'origin', tak], ['git', 'push', '-q', 'origin', f'HEAD:{tak}']):
        if subprocess.run(c).returncode and c[1] != 'commit':
            print('git ging mis:', c[1], flush=True)


werk = [(o, i) for o in json.load(open('stemmen/bree.json', encoding='utf-8')) for i in o.get('n', [1])
        if f"{o['id']}-{i}" not in tekst or not os.path.exists(f"{UIT}/{o['id']}-{i}.mp3")]
print(len(werk), 'opnames te doen', flush=True)
with ThreadPoolExecutor(6) as pool:
    taken = [pool.submit(neem, *x) for x in werk]
    vorige = time.time()
    while not all(t.done() for t in taken):
        time.sleep(5)
        if time.time() - BEGIN > MAXTIJD:
            stop.set()
        if time.time() - vorige > 420:
            bewaar()
            vorige = time.time()
            print(sum(t.done() for t in taken), 'klaar na', round((time.time() - BEGIN) / 60), 'min', flush=True)
bewaar()
print('klaar;', len(tekst), 'uitgeschreven,', len(fouten), 'fouten', flush=True)
