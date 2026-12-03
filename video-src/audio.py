"""Voice, original music and sound effects for one film. Everything except the voice is made from maths."""
import sys,json,subprocess,wave,os
import numpy as np
from scipy.signal import butter,lfilter
SR=48000;name,out,tmp=sys.argv[1:4];F=json.load(open(sys.argv[4]));VOICE=os.environ.get('VOICE','Samantha');RATE=os.environ.get('RATE','168')
def load(p):
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,highpass=f=80,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=3200:t=q:w=1:g=2','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,'<f4').astype(float)
t=0;T=[];V=[]
for i,s in enumerate(F['scenes']):
    if s.get('say'):
        p=f'{tmp}/{name}_{i}.aiff';subprocess.run(['say','-v',VOICE,'-r',RATE,'-o',p,s['say']],check=True);v=load(p);lead=.18 if i==0 else .34;d=max(len(v)/SR+lead+.42,2.2);V.append((t+lead,v))
        w=s['say'].replace('A.I.','AI').replace('M.C.P.','MCP').split();caps=[];cur=[];tot=sum(len(x)+2 for x in w);pos=0;st=0
        for k,x in enumerate(w):
            cur.append(x);pos+=len(x)+2
            if len(cur)==3 or x[-1] in '.,?!' or k==len(w)-1:
                caps.append(dict(a=t+lead+len(v)/SR*st/tot,b=t+lead+len(v)/SR*pos/tot,t=' '.join(cur)));cur=[];st=pos
        T.append(dict(start=t,dur=d,caps=caps,vs=t+lead,ve=t+lead+len(v)/SR))
    elif s.get('lines'):
        c=t+(.2 if i==0 else .4);caps=[];LN=[]
        for j,(who,txt) in enumerate(s['lines']):
            p=f'{tmp}/{name}_{i}_{j}.aiff';subprocess.run(['say','-v',{'M':'Samantha','K':'Rishi'}[who],'-r','172',  '-o',p,txt.replace('S.S.H.','S S H').replace('E.D.','E D').replace('I.D.','I D').replace('P.H.P.','P H P')],check=True);v=load(p);L=len(v)/SR;V.append((c,v))
            fr=int(SR/30);e=np.array([np.sqrt(np.mean(v[k*fr:(k+1)*fr]**2)) if len(v[k*fr:(k+1)*fr]) else 0 for k in range(int(L*30)+1)]);e=e/(np.percentile(e,95)+1e-9);e=np.clip(np.convolve(e,[.25,.5,.25],'same'),0,1)
            show=txt.replace('S.S.H.','SSH').replace('E.D. two five five one nine','ed25519').replace('I.D.','ID').replace('P.H.P. eight point three','PHP 8.3').replace('local host, four thousand','localhost:4000')
            LN.append(dict(who=who,text=show,a=c,b=c+L,env=[round(float(x),2) for x in e]))
            w=show.split();cur=[];tot=sum(len(x)+2 for x in w);pos=0;st=0
            for k,x in enumerate(w):
                cur.append(x);pos+=len(x)+2
                if len(cur)==6 or x[-1] in '.?!' or k==len(w)-1: caps.append(dict(a=c+L*st/tot,b=c+L*pos/tot,t=' '.join(cur)));cur=[];st=pos
            c+=L+.28
        d=c-t+.35;T.append(dict(start=t,dur=d,caps=caps,lines=LN))
    else: d=s['dur'];T.append(dict(start=t,dur=d))
    t+=d
N=int(t*SR);rng=np.random.default_rng(len(name))
voice=np.zeros(N)
for a,v in V:
    k=int(a*SR);v=v[:N-k];voice[k:k+len(v)]+=v/(np.sqrt(np.mean(v**2))+1e-9)*.1
def env(n,a,r): e=np.minimum(1,np.arange(n)/(a*SR+1));return e*np.exp(-np.arange(n)/(r*SR))
def lp(x,f): b,a=butter(2,f/(SR/2));return lfilter(b,a,x)
def hp(x,f): b,a=butter(2,f/(SR/2),'high');return lfilter(b,a,x)
mus=np.zeros(N+SR*4);bpm={'hero':116,'tour':108,'reel-ai':112}.get(name,92);b=60/bpm
keys={'ai-wikipedia':0,'wikidata-ai':3,'wikifunctions':-2,'spot-misinformation':-4,'wiki-loves-photos':5}.get(name,2)
prog=[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]];lively=name in('hero','tour','reel-ai')
def add(x,at,g):
    k=int(at*SR)
    if 0<=k<N: mus[k:k+len(x)]+=x[:len(mus)-k]*g
f=lambda m:220*2**((m+keys)/12)
bar=0;tt=0
while tt<t:
    ch=prog[bar%4];n=int(4*b*SR*1.15);q=np.arange(n)/SR
    pad=sum(np.sin(2*np.pi*f(m)*q*(1+dt))+.4*np.sin(4*np.pi*f(m)*q*(1-dt)) for m in ch for dt in(0,.003));pad*=np.sin(np.pi*np.minimum(1,np.arange(n)/n))**.5;add(lp(pad,1400),tt,.016)
    bs=np.arange(int(b*1.6*SR))/SR
    for k in(0,2): add(np.sin(2*np.pi*f(ch[0]-24)*bs)*env(len(bs),.01,.5),tt+k*b,.11)
    for k in range(8):
        m=ch[[0,2,1,3,2,1,3,2][k]]+12;x=np.arange(int(.7*SR))/SR;add((np.sin(2*np.pi*f(m)*x)+.3*np.sin(6*np.pi*f(m)*x)*np.exp(-x*9))*env(len(x),.004,.2),tt+k*b/2,.05 if lively else .034)
    if lively:
        for k in range(4):
            x=np.arange(int(.3*SR))/SR;add(np.sin(2*np.pi*(50*x+6*(1-np.exp(-x*28))))*env(len(x),.002,.1),tt+k*b,.26)
            add(hp(rng.standard_normal(int(.06*SR)),6000)*env(int(.06*SR),.001,.018),tt+k*b+b/2,.05)
            if k%2: add(hp(rng.standard_normal(int(.18*SR)),1500)*env(int(.18*SR),.001,.05),tt+k*b,.07)
    tt+=4*b;bar+=1
mus=mus[:N];fade=int(1.1*SR);mus[-fade:]*=np.linspace(1,0,fade);mus[:int(.1*SR)]*=np.linspace(0,1,int(.1*SR))
# music steps back while someone speaks
if V:
    e=np.zeros(N)
    for a,v in V:e[int((a-.15)*SR) if a>.15 else 0:int((a+len(v)/SR+.2)*SR)]=1
    k=int(.25*SR);e=np.convolve(e,np.ones(k)/k,'same');mus*=1-.62*e
sfx=np.zeros(N+SR)
def put(x,at,g):
    k=int(at*SR)
    if 0<=k<N:sfx[k:k+len(x)]+=x[:len(sfx)-k]*g
def whoosh(d=.45):
    n=int(d*SR);x=rng.standard_normal(n);o=np.zeros(n);m=6
    for j in range(m):o+=lp(hp(x,250*(j+1)),500*(j+1)*1.6)*np.clip(1-abs(np.linspace(0,m,n)-j)/1.4,0,1)
    return o*np.sin(np.pi*np.arange(n)/n)**1.5/ (np.max(abs(o))+1e-9)
def pop(h=520):
    x=np.arange(int(.16*SR))/SR;return np.sin(2*np.pi*np.cumsum(np.linspace(h,h*.4,len(x)))/SR)*env(len(x),.002,.05)
def tick(h=2400):
    x=np.arange(int(.05*SR))/SR;return np.sin(2*np.pi*h*x)*env(len(x),.001,.012)
for i,(s,c) in enumerate(zip(F['scenes'],T)):
    a,d=c['start'],c['dur']
    if i:put(whoosh(.36+.05*(i%3)),a-.1,.05)
    if s['type']=='screen':put(pop(480+40*(i%4)),a+.9,.07);put(tick(),a+1.15,.04)
    if s['type']=='term':
        for j,(cm,_) in enumerate(s['cmds']):
            ln=c.get('lines',[]);b0=(ln[min(j,len(ln)-1)]['a'] if ln else a)+(.5 if j<len(ln) else 1.6*(j-len(ln)+1))
            for k in range(min(len(cm),26)):put(tick(1500+(k*379)%900),b0+k*min(1.8,len(cm)*.045+.3)/min(len(cm),26),.018)
    if s['type']=='points':
        for j in range(len(s['items'])):put(pop(440+90*j),a+.35+j*(d-1.2)/len(s['items']),.08)
    if s['type']=='photo':put(tick(3200),a+d*.6,.16);put(tick(1800),a+d*.6+.07,.12)
    if s['type']=='check':put(pop(660),a+d*.6,.1)
    if s['type']in('title','kinetic','end'):
        x=np.arange(int(.6*SR))/SR;put(np.sin(2*np.pi*np.cumsum(np.linspace(110,45,len(x)))/SR)*env(len(x),.003,.16),a+.05,.12)
mix=voice+mus+sfx[:N];mix=np.tanh(mix*1.2)/1.2
def save(p,x):
    w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32000).astype('<i2').tobytes());w.close()
save(out,mix);save(out.replace('.wav','_voice.wav'),voice);json.dump(T,open(out.replace('.wav','.json'),'w'))
if V:
    rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);m=np.zeros(N,bool)
    for a,v in V:m[int(a*SR):int(a*SR)+len(v)]=1
    print(name,f'{t:.1f}s voice over music {rms(voice[m])-rms((mus+sfx[:N])[m]):.1f} dB')
else:print(name,f'{t:.1f}s')
def ts(x):return f'{int(x//3600):02d}:{int(x//60)%60:02d}:{x%60:06.3f}'
if V:
    o='WEBVTT\n\n'
    for c in T:
        g=c.get('caps',[]);j=0
        while j<len(g):
            k=g[j:j+(1 if 'lines' in c else 3)];o+=f"{ts(k[0]['a'])} --> {ts(k[-1]['b'])}\n{' '.join(x['t'] for x in k)}\n\n";j+=len(k)
    open(out.replace('.wav','.vtt'),'w').write(o)
