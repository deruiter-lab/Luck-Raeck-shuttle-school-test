"""Tweede luisteraar voor de opnames van Bree: schrijft de zinnen uit stemmen/luister.json uit met Whisper (zonder Azure).
python3 stemmen/luister.py <deel> <delen> -> bree/luister-<deel>.json, zelfde vorm als bree/tekst.json."""
import glob, json, os, subprocess, sys, time

import numpy as np
from faster_whisper import WhisperModel


def geluid(pad):
    r = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', pad, '-ar', '16000', '-ac', '1', '-f', 's16le', '-'],
                       capture_output=True, check=True).stdout
    return np.frombuffer(r, np.int16).astype(np.float32) / 32768


deel, delen = int(sys.argv[1]), int(sys.argv[2])
uit = f'bree/luister-{deel}.json'
R = json.load(open(uit, encoding='utf-8')) if os.path.exists(uit) else {}
ids = json.load(open('stemmen/luister.json', encoding='utf-8'))[deel::delen]
model = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=4)
begin = time.time()
for i in ids:  # een id (alle pogingen) of een losse poging id-nummer
    for pad in sorted(glob.glob(f'bree/{i}.mp3' if '-' in i else f'bree/{i}-*.mp3')):
        naam = os.path.basename(pad)[:-4]
        if naam in R:
            continue
        delen_, _ = model.transcribe(geluid(pad), language='nl', beam_size=5, temperature=0, word_timestamps=True,
                                     condition_on_previous_text=False)
        D = list(delen_)
        R[naam] = {'t': ' '.join(d.text.strip() for d in D), 'z': round(min([d.avg_logprob for d in D] or [-9]), 3),
                   'w': [[w.word.strip(), round(w.start, 2), round(w.end - w.start, 2)] for d in D for w in d.words or []]}
print(len(R), 'uitgeschreven in', round(time.time() - begin), 's')
json.dump(R, open(uit, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
tak = os.environ['GITHUB_REF_NAME']
subprocess.run(['git', 'add', uit], check=True)
subprocess.run(['git', 'commit', '-qm', f'Controle van de opnames, deel {deel} [skip ci]'])
for _ in range(25):
    subprocess.run(['git', 'pull', '-q', '--rebase', 'origin', tak])
    if not subprocess.run(['git', 'push', '-q', 'origin', f'HEAD:{tak}']).returncode:
        break
    time.sleep(2 + deel % 5)
