import json,re,sys,glob,os,numpy as np,onnxruntime as ort,soundfile as sf
import espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
import phonemizer
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/models'
m=S+'/kokoro.onnx'
if not os.path.exists(m):
    ps=sorted(glob.glob(S+'/weights/package/*part*.bin'),key=lambda p:int(re.findall(r'part(\d+)',p)[0]))
    tmp=f'{m}.{os.getpid()}'; open(tmp,'wb').write(b''.join(open(p,'rb').read() for p in ps)); os.replace(tmp,m)  # safe if several episodes start at once
vocab=json.load(open(S+'/config.json'))['vocab']
sess=ort.InferenceSession(m,providers=['CPUExecutionProvider'])
names=[(i.name,i.type) for i in sess.get_inputs()]
def g2p(t):
    parts=re.split(r'([.,!?;:…—]+)',t); out=''
    for p in parts:
        if re.fullmatch(r'[.,!?;:…—]+',p): out+=('…' if p.startswith('..') else p[0])
        elif p.strip():
            out+=(' ' if out else '')+phonemizer.phonemize(p.strip(),'en-us','espeak',with_stress=True,preserve_punctuation=True).strip()
    for a,b in [('ʲ','j'),('r','ɹ'),('x','k'),('ɬ','l'),('ɐ','ə'),('ɚ','əɹ'),('eɪ','A'),('aɪ','I'),('ɔɪ','Y'),('oʊ','O'),('aʊ','W'),('tʃ','ʧ'),('dʒ','ʤ'),('ɜː','ɜ'),('ː','')]: out=out.replace(a,b)
    out=out.replace('ɹɹ','ɹ')
    return ''.join(c for c in out if c in vocab)
def speak(t,voice,speed=1.0):
    ph=g2p(t); ids=[vocab[c] for c in ph]
    v=np.fromfile(f'{S}/voices/package/voices/{voice}.bin',dtype=np.float32).reshape(-1,1,256)
    for ds in (0,-.02,.02,-.04,.04,-.06,.06,-.08,.08,-.1):
        f={names[0][0]:np.array([[0]+ids+[0]],dtype=np.int64),names[1][0]:v[len(ids)],names[2][0]:np.array([speed+ds],dtype=np.float32)}
        a=np.asarray(sess.run(None,f)[0]).squeeze().astype(np.float32)
        if not np.isnan(a).any(): break
    else: raise RuntimeError('nan: '+t)
    idx=np.where(np.abs(a)>0.012)[0]; a=a[max(0,idx[0]-600):idx[-1]+1800]
    return a/np.abs(a).max()*0.85
