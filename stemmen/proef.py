# Losse proefopname met een gekozen stem; levert mp3's als download (niets wordt in de app gezet).
import os, urllib.request, time
from xml.sax.saxutils import escape
KEY=os.environ['AZURE_SPEECH_KEY']; REG=os.environ['AZURE_SPEECH_REGION']
URL=f'https://{REG}.tts.speech.microsoft.com/cognitiveservices/v1'
tekst=os.environ['TEKST']
varianten=[('fenna','nl-NL-FennaNeural',"pitch='+8%' rate='+4%'"),
           ('colette','nl-NL-ColetteNeural',"pitch='+8%' rate='+4%'"),
           ('fenna-extra','nl-NL-FennaNeural',"pitch='+14%' rate='+8%' volume='+10%'")]
os.makedirs('proef',exist_ok=True)
for naam,stem,pros in varianten:
    ssml=f"<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='nl-NL'><voice name='{stem}'><prosody {pros}>{escape(tekst)}</prosody></voice></speak>"
    for poging in range(4):
        try:
            req=urllib.request.Request(URL,data=ssml.encode('utf-8'),method='POST',headers={'Ocp-Apim-Subscription-Key':KEY,'Content-Type':'application/ssml+xml; charset=utf-8','X-Microsoft-OutputFormat':'audio-24khz-96kbitrate-mono-mp3','User-Agent':'luck-raeck-proef'})
            data=urllib.request.urlopen(req,timeout=60).read()
            open(f'proef/{naam}.mp3','wb').write(data); print(naam,len(data)); break
        except Exception as e:
            print(naam,'poging',poging,e); time.sleep(3*(poging+1))
