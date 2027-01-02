import json,os,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O=R+'/out/'; os.makedirs(O,exist_ok=True)
sys.path.insert(0,R+'/episodes')
from tts import speak
from scripts import V,EP
SR=48000
rng=np.random.default_rng(4)
def T(d): return np.arange(int(d*SR))/SR
def sweep(f0,f1,d): t=T(d); return np.sin(2*np.pi*np.cumsum(np.geomspace(f0,f1,len(t)))/SR)
def noise(d,lo,hi): return sosfilt(butter(2,[lo,hi],'bandpass',fs=SR,output='sos'),rng.standard_normal(int(d*SR)))
def tone(f,d,dec): t=T(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*dec)*np.minimum(1,t*400)
def fx(n):
    if n=='pop': return sweep(380,900,.07)*np.hanning(int(.07*SR))*.5
    if n=='whoosh': return noise(.35,500,2600)*np.hanning(int(.35*SR))*.5
    if n=='thud': t=T(.28); return (sweep(160,55,.28)*np.exp(-t*14)+.3*noise(.28,300,2500)*np.exp(-t*50))*.9
    if n=='boing': t=T(.45); return np.sin(2*np.pi*(260*t+14*np.sin(2*np.pi*9*t)*np.exp(-t*4)))*np.exp(-t*7)*.35
    if n=='ding': return (tone(1319,.7,6)+np.pad(tone(1976,.6,6),(int(.1*SR),0)))*.22
    if n=='buzz': t=T(.28); return np.tanh(3*np.sin(2*np.pi*140*t))*np.hanning(len(t))**.3*.14
    if n=='rise': return sweep(300,1100,.7)*np.hanning(int(.7*SR))*.2
    if n=='cricket': t=T(.9); return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0)*((t%.3)<.16)*.06
    if n=='sad':
        return np.concatenate([tone(f,d,2.5) for f,d in((392,.28),(370,.28),(349,.28),(330,.7))])*.17
    if n=='tada': return sum(np.pad(tone(f,.9-o,4),(int(o*SR),0))[:int(.89*SR)] for f,o in((523,0),(659,.08),(784,.16),(1047,.24)))*.17
def add(b,a,t):
    i=max(0,int(t*SR)); n=min(len(a),len(b)-i)
    if n>0: b[i:i+n]+=a[:n]
def pluck(f,d=.5,dec=8):
    t=T(d); return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*dec*(1+.5*k))/k**1.3 for k in range(1,6))*np.minimum(1,t*500)
def music(dur):
    b=np.zeros(int(dur*SR)); bt=60/116; n=int(dur/bt)+1
    ch=[(48,(64,67,72)),(45,(64,69,72)),(53,(65,69,72)),(43,(62,67,71))]
    mel=[76,None,79,76,74,None,72,None,72,74,76,None,69,None,72,None,77,None,76,74,72,None,69,None,71,None,74,None,79,None,None,None]
    hz=lambda m:440*2**((m-69)/12)
    for k in range(n):
        r,c=ch[(k//4)%4]; t=k*bt
        add(b,pluck(hz(r if k%2==0 else r+7),.45,6)*.5,t)
        for m in c: add(b,pluck(hz(m),.25,16)*.13,t+bt/2)
        add(b,noise(.05,5000,11000)*np.exp(-T(.05)*80)*.16,t+bt/2)
        if k%2: add(b,noise(.09,1200,5000)*np.exp(-T(.09)*45)*.14,t)
        if (k//32)%2==0 or k%32>=16:
            for h in (0,1):
                m=mel[(k*2+h)%32]
                if m: add(b,pluck(hz(m),.4,9)*.2,t+h*bt/2)
    return b
def build(ep):
    d=EP[ep]; t=0; tl={}; voices=[]
    for l in d['lines']:
        if len(l)==2: tl[l[0]]=dict(s=t,e=t+l[1]); t+=l[1]; continue
        id,who,cap,say,gap=l; a=speak(say or cap,*V[who]); a=resample_poly(a,2,1); t+=gap
        rms=np.sqrt((a[np.abs(a)>.03]**2).mean()); a=np.clip(a*.17/rms,-.95,.95)
        D=len(a)/SR; h=SR//24; env=[float(np.sqrt((a[i:i+h]**2).mean())) for i in range(0,len(a),h)]; mx=max(env)
        tl[id]=dict(s=t,e=t+D,who=who,cap=cap,env=[round(x/mx,2) for x in env]); voices.append((t,a)); t+=D
    v=np.zeros(int(t*SR)); 
    for s,a in voices: add(v,a,s)
    g=np.ones(len(v))
    for s,a in voices: g[max(0,int((s-.1)*SR)):int((s+len(a)/SR+.1)*SR)]=.42
    for a,x,b,y in d['mute']: g[int(tl[a][x]*SR):int(tl[b][y]*SR)]=0
    w=int(.12*SR); g=np.convolve(g,np.ones(w)/w,'same')
    m=music(t)*g*.33; f=np.zeros(len(v))
    for n,id,w,o in d['sfx']: add(f,fx(n),tl[id][w]+o)
    mix=v*1.15+m+f*.6; fo=int(.9*SR); mix[-fo:]*=np.linspace(1,0,fo); mix=np.tanh(mix*1.1)*.89
    sf.write(O+ep+'.wav',np.stack([mix,mix],1),SR); sf.write(O+ep+'_v.wav',resample_poly(v,1,3),16000)
    json.dump(dict(dur=t,tl=tl),open(O+ep+'.json','w'))
    print(ep,round(t,1)); [print('  %-7s %5.2f-%5.2f %s'%(k,x['s'],x['e'],x.get('cap',''))) for k,x in tl.items()]
if __name__=="__main__":
    for e in sys.argv[1:] or EP: build(e)
