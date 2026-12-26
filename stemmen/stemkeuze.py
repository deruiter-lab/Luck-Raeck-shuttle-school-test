"""Spreekt de proefzinnen uit stemmen/stemkeuze.json in met elke stem daarin en zet ze in stemkeuze/.
Bewaart ook de lijst met stemmen die Azure voor Nederlands aanbiedt. Raakt de app niet."""
import json, os, subprocess, time, urllib.error, urllib.request

KEY = os.environ['AZURE_SPEECH_KEY'].strip()
REG = os.environ['AZURE_SPEECH_REGION'].strip().lower()
BASIS = f'https://{REG}.tts.speech.microsoft.com/cognitiveservices/'
UIT = 'stemkeuze'
os.makedirs(UIT, exist_ok=True)


def vraag(pad, ssml=None):
    kop = {'Ocp-Apim-Subscription-Key': KEY, 'User-Agent': 'stemkeuze'}
    if ssml:
        kop |= {'Content-Type': 'application/ssml+xml; charset=utf-8',
                'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3'}
    req = urllib.request.Request(BASIS + pad, data=ssml.encode() if ssml else None, headers=kop)
    return urllib.request.urlopen(req, timeout=90).read()


try:
    stemmen = json.loads(vraag('voices/list'))
except urllib.error.HTTPError as e:
    print('stemmenlijst: HTTP', e.code, e.read()[:500])
    if e.code == 401:
        raise SystemExit('Azure weigert de sleutel.')
    stemmen = []
velden = ('ShortName', 'Gender', 'Locale', 'VoiceType', 'Status', 'StyleList', 'SecondaryLocaleList', 'VoiceTag')
bruikbaar = [{k: s[k] for k in velden if k in s} for s in stemmen
             if s['Gender'] == 'Female' and (s['Locale'].startswith('nl-') or 'nl-NL' in s.get('SecondaryLocaleList', []))]
with open(f'{UIT}/stemmen.json', 'w', encoding='utf-8') as f:
    json.dump(bruikbaar, f, ensure_ascii=False, indent=1)

P = json.load(open('stemmen/stemkeuze.json', encoding='utf-8'))
verslag = {}
for stem in P['stemmen']:
    for zin in P['zinnen']:
        naam = f"{stem['id']}-{zin['id']}"
        pad = f'{UIT}/{naam}.mp3'
        if os.path.exists(pad):
            continue
        # zin['ssml'] bevat de tekst zoals de stem hem moet lezen (getallen voluit)
        binnen = stem.get('voor', '') + zin['ssml'] + stem.get('na', '')
        ssml = ("<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' "
                "xmlns:mstts='http://www.w3.org/2001/mstts' xml:lang='nl-NL'>"
                f"<voice name='{stem['stem']}'>{binnen}</voice></speak>")
        for poging in range(5):
            try:
                data = vraag('v1', ssml)
                with open(pad, 'wb') as f:
                    f.write(data)
                verslag[naam] = len(data)
                break
            except urllib.error.HTTPError as e:
                verslag[naam] = f'HTTP {e.code} {e.reason}'
                print(naam, verslag[naam], e.read()[:500])
                if e.code in (400, 401, 403):
                    break
                time.sleep(10 * (poging + 1))
            except Exception as e:
                verslag[naam] = type(e).__name__
                time.sleep(10 * (poging + 1))
        time.sleep(3.1)  # gratis tegoed: hoogstens 20 per minuut
with open(f'{UIT}/verslag.json', 'w', encoding='utf-8') as f:
    json.dump(verslag, f, ensure_ascii=False, indent=1)

# laat Azure elke opname uitschrijven, om te controleren of de tekst goed te verstaan is
uitf = f'{UIT}/uitgeschreven.json'
tekst = json.load(open(uitf, encoding='utf-8')) if os.path.exists(uitf) else {}
STT = (f'https://{REG}.stt.speech.microsoft.com/speech/recognition/conversation/'
       'cognitiveservices/v1?language=nl-NL&format=detailed&wordLevelTimestamps=true')
for f in sorted(os.listdir(UIT)):
    naam = f[:-4]
    if not f.endswith('.mp3') or naam in tekst:
        continue
    wav = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', f'{UIT}/{f}', '-ar', '16000', '-ac', '1',
                          '-f', 'wav', '-'], capture_output=True, check=True).stdout
    req = urllib.request.Request(STT, data=wav, headers={
        'Ocp-Apim-Subscription-Key': KEY, 'Accept': 'application/json',
        'Content-Type': 'audio/wav; codecs=audio/pcm; samplerate=16000'})
    try:
        r = json.load(urllib.request.urlopen(req, timeout=60))
        beste = (r.get('NBest') or [{}])[0]
        tekst[naam] = {'tekst': beste.get('Lexical', ''), 'zekerheid': beste.get('Confidence'),
                       'woorden': [[w['Word'], w['Offset'] / 1e7, w['Duration'] / 1e7] for w in beste.get('Words', [])]}
    except Exception as e:
        print('uitschrijven', naam, e)
    time.sleep(0.5)
with open(uitf, 'w', encoding='utf-8') as f:
    json.dump(tekst, f, ensure_ascii=False, indent=1)
