"""Stem van Lucy (Bree, Azure) voor de promovideo. Opnames in promo/stem/, uitgeschreven door Whisper in promo/stem/tekst.json. Raakt de app niet."""
import json, os, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from xml.sax.saxutils import escape
KEY=os.environ['AZURE_SPEECH_KEY'].strip(); REG=os.environ['AZURE_SPEECH_REGION'].strip().lower()
os.makedirs('promo/stem',exist_ok=True)
def neem(x):
    naam,t=x; pad=f'promo/stem/{naam}.mp3'
    if os.path.exists(pad): return
    s=("<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='nl-NL'><voice name='en-US-Bree:DragonHDLatestNeural'>"
       f"<lang xml:lang='nl-NL'>{escape(t)}</lang></voice></speak>")
    for p in range(8):
        try:
            d=urllib.request.urlopen(urllib.request.Request(f'https://{REG}.tts.speech.microsoft.com/cognitiveservices/v1',data=s.encode(),headers={
              'Ocp-Apim-Subscription-Key':KEY,'User-Agent':'stemmen','Content-Type':'application/ssml+xml; charset=utf-8','X-Microsoft-OutputFormat':'audio-48khz-192kbitrate-mono-mp3'}),timeout=90).read()
            open(pad,'wb').write(d); return
        except urllib.error.HTTPError as e:
            print(naam,e.code,e.read()[:200],flush=True)
            if e.code in (400,401,403): return
            time.sleep(5*(p+1))
        except OSError: time.sleep(5)
werk=[(f"{o['id']}-{i}{k}",t) for o in json.load(open('promo/stem.json')) for i,t in enumerate(o['v'],1) for k in 'abc']
with ThreadPoolExecutor(3) as p: list(p.map(neem,werk))
from faster_whisper import WhisperModel
import subprocess, numpy as np
lees=lambda f: np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
m=WhisperModel('small',compute_type='int8'); uit={}
for f in sorted(os.listdir('promo/stem')):
    if f.endswith('.mp3'):
        seg,_=m.transcribe(lees('promo/stem/'+f),language='nl',word_timestamps=True); w=[[q.word.strip(),round(q.start,2),round(q.end,2)] for s in seg for q in s.words]
        uit[f[:-4]]={'t':' '.join(q[0] for q in w),'w':w}
json.dump(uit,open('promo/stem/tekst.json','w'),ensure_ascii=False,indent=0)
