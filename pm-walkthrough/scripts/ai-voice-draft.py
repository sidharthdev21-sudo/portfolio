# AI voice DRAFT: speaks each caption cue from captions.srt at its start time -> public/voiceover.mp3
# Needs: pip install kokoro-onnx soundfile, ffmpeg, and the Kokoro v1.0 model files
# (kokoro-v1.0.onnx, voices-v1.0.bin) in $KOKORO_DIR.
# Run after `npm run text`:  KOKORO_DIR=/path/to/kokoro python3 scripts/ai-voice-draft.py
import os, re, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D=os.environ.get('KOKORO_DIR','kokoro')+'/'
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')+'/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
VOICE='af_heart'; SR=24000
def ts(s):
    h,m,r=s.split(':'); sec,ms=r.split(','); return int(h)*3600+int(m)*60+int(sec)+int(ms)/1000
cues=[]
for b in open(P+'captions.srt').read().strip().split('\n\n'):
    l=b.split('\n'); a,z=l[1].split(' --> '); cues.append((ts(a),ts(z),' '.join(l[2:])))
total=max(z for _,z,_ in cues)+0.5; out=np.zeros(int(total*SR))
def trim(a,th=0.01):
    i=np.where(np.abs(a)>th)[0]; return a[max(0,i[0]-int(0.02*SR)):i[-1]+int(0.08*SR)]
for a,z,text in cues:
    say=text.replace('PRD','P R D').replace('RICE','rice')
    room=(z-a)-0.25
    for sp in (0.95,1.0,1.05,1.1,1.15,1.2):
        w,sr=k.create(say,voice=VOICE,speed=sp,lang='en-us'); w=trim(w)
        if len(w)/SR<=room: break
    d=len(w)/SR; flag='' if d<=room else '  <-- OVER'
    print(f'{a:7.2f} {d:5.2f}/{z-a:5.2f} x{sp}{flag}  {text}')
    i=int((a+0.1)*SR); out[i:i+len(w)]+=w[:len(out)-i]
os.makedirs(P+'out',exist_ok=True); sf.write(P+'out/voice-raw.wav',out,SR)
subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-i',P+'out/voice-raw.wav','-af','highpass=f=80,equalizer=f=3000:t=q:w=1.2:g=2,acompressor=threshold=-20dB:ratio=2.5:attack=5:release=80,loudnorm=I=-16:TP=-1.5:LRA=7','-ar','44100','-ac','2','-c:a','libmp3lame','-b:a','160k',P+'public/voiceover.mp3'],check=True)
