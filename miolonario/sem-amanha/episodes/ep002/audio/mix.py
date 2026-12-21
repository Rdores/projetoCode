"""Montagem a 24 kHz; executar da pasta ep002. Cortes e cues em segundos."""
from pathlib import Path
import subprocess as sp, json, numpy as np
from scipy import signal
from scipy.io import wavfile
R=24000;N=147*R
bus={b:np.zeros((N,2),dtype='float32') for b in ['voz','ambiente','foley']}
cache={};cues=[];base=Path('../../library/audio')
files={p.stem:p for folder in [base,base/'wav',Path('audio/cuts'),Path('audio/foley')] for p in folder.iterdir() if p.suffix in ('.wav','.mp3','.opus','.m4a')}
def load(k):
 if k not in cache:cache[k]=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(files[k]),'-ar',str(R),'-ac','1','-f','f32le','-']),np.float32)
 return cache[k]
def gain(db):return 10**(db/20)
def put(k,t,db,offset=0,dur=200,pan=0,lp=10500,hp=58,room=0,fade=.012,b='foley',rate=1):
 x=load(k)[round(offset*R):round((offset+dur)*R)];assert len(x)>0,(k,t)
 if rate!=1:x=np.interp(np.arange(0,len(x),rate),np.arange(len(x)),x)
 x=signal.sosfilt(signal.butter(3,[hp,lp],fs=R,btype='bandpass',output='sos'),x)
 n=min(len(x)//2,round(fade*R));x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
 rms=np.sqrt(np.mean(x**2));x*=min(gain(db)/max(rms,1e-6),gain(-4 if b=='voz' else -8)/max(abs(x).max(),1e-6))
 if b=='voz':x=.68*np.tanh(x/.68)
 for delay,level,side in [(0,1,pan),(.04,room,-pan-.14),(.071,.62*room,.3),(.105,.34*room,-.4),(.154,.22*room,.04)]:
  if not level:continue
  i=round((t+delay)*R);j=min(i+len(x),N);bus[b][i:j]+=x[:j-i,None]*np.sqrt([1-side,1+side])*level
 cues.append(dict(bus=b,asset=str(files.get(k,k)),at=t,inSec=offset,duration=round(len(x)/R,5),rate=rate,rmsTarget=db,pan=pan,band=[hp,lp],room=room,fade=fade))
for k,a in json.load(open('audio/falas.json')).items():
 kid=k.startswith('K');inner=k=='L03';far=k=='D06';p={'C':.08,'D':-.085,'L':0,'K':.025}[k[0]]
 put(k,a['start'],-19.7 if far else -18.7 if kid else -18.3,pan=p,lp=3660 if kid else 6700 if far else 10800,hp=315 if kid else 82,room=.036 if inner or kid else .19 if far else .12 if a['start']<42 else .056,fade=.004,b='voz')
def bed(k,t,db,offset,dur,pan,lp,fade=.6):put(k,t,db,offset,dur,pan,lp,fade=fade,b='ambiente')
# Occlusion changes across the threshold. Preserve a very low outside floor in the hall.
bed('rua-diurna',0,-46,10,32,0,780);bed('zumbis',0,-26,11.4,8.69,-.31,1540,.21);bed('zumbis',8.52,-40,21,10,-.36,540)
for t,u in [(0,.06),(1.18,.36),(3.92,.25),(6.66,.03),(9.89,.04)]:put('knock',t,-23 if t<5 else -30 if t<9 else -43,u,1.14,-.27,1750 if t<9 else 600,room=.22)
for t in [.89,1.31,4.16,4.71]:put('porta-trinco',t,-30 if t<4.6 else -23,pan=-.2,room=.11)
put('porta-abrindo',4.69,-25,.27,1.65,.16,room=.16);put('porta-fechar',8.92,-24,room=.21);put('knock',8.995,-23,.37,.41,lp=810,room=.28)
for t,db,a,n in [(0,-29,1,10.9),(10.47,-37,13,6.7),(31.24,-31,18,10),(42,-38,29,5.5),(60.81,-32,7,10.3),(84.95,-35,27,5.5),(102.69,-36,33,5),(109,-31,4,8.51),(128.44,-37,20,7.55)]:bed('respiracao-corrida',t,db,a,n,0,2840,.42)
# Locate actual shoe attacks and map each to a foot plant.
def attacks(k):
 x=load(k);a=np.std(x[:len(x)//240*240].reshape(-1,240),axis=1);return signal.find_peaks(a,distance=27,prominence=.18*a.max())[0]/100
for k,segments in [('tiles',[(2.42,4.3,.38),(4.71,8.36,.337),(8.57,11.21,.5),(12.2,14.2,.61),(20,22.12,.69),(31.25,34.9,.351),(38.32,43.25,.5),(56.24,57.2,.52),(65.22,69.65,.39),(70.12,71.26,.46),(85.1,90,.36),(90.85,92.88,.51),(94.12,96.21,.66),(107.44,112.69,.81),(115.98,119.38,.76),(133.23,135.82,.76)]),('passos-escada',[(33.86,37.21,.303),(35,38.18,.3),(61.5,64.55,.3),(62,65,.3)])]:
 idx=attacks(k);print(k,len(idx))
 for start,end,step in segments:
  for i,t in enumerate(np.arange(start,end,step)):
   a=idx[(i+int(start*7))%len(idx)];db=-35 if t>100 or 11<t<31 else -29 if k=='tiles' else -28 if start in (35,62) else -34
   put(k,round(t,3),db+i%3,max(0,a-.085),.285,.18*(-1)**i,4500 if t<100 else 1700,room=.14 if t<65 else .044,fade=.024)
put('grito-feminino',30.42,-22,4.25,2.5,.13,3360,room=.29,fade=.055)
bed('rua-diurna',30.5,-40,2,12,.24,1450);bed('gritos-coletivos',34,-35,6,8,.33,2040);bed('sirene-distante',36.9,-35,0,2,.4,1860)
for t in [38.42,39.48,40.48]:put('vibracao-celular',t,-26,0,.63,.29,room=.09)
bed('rua-diurna',40,-31,12,23,.1,3340);bed('sirene-rua',41.11,-29,0,6.91,.27,4120);bed('multidao-assustada',42.1,-31,0,4.93,-.23,3650);bed('gritos-coletivos',45,-37,24,11,.28,2330)
# Two short error cadences, locally authored UI audio.
q=np.arange(int(.4*R))/R;cache['ui-falha']=np.sin(2*np.pi*485*q)*.6+np.sin(2*np.pi*620*q)*.4
for t in [48.37,52.1]:
 for n in range(3):put('ui-falha',t+.236*n,-29,dur=.121,fade=.011)
for t in [46.23,49.95,97.82]:put('toque-tela',t,-32)
bed('rua-diurna',61.19,-31,0,44.5,-.1,6100,1.94);bed('rua-diurna',104,-34,7,32,.08,5320,1.22);bed('sirene-rua',63.45,-31,.05,6.86,-.28,4930);bed('gritos-coletivos',62.37,-34,56,16,.2,4810)
put('open',70.76,-29,.39,.51,-.13,1440);put('tiles',71.25,-32,4.2,.4,-.24,1210)
for t,u,n in [(73.52,.49,1.44),(76.08,2.17,1.37),(80.81,0,2.79)]:
 put('porta-trinco',t-.06,-30,dur=.24,pan=-.17);put('cold' if t<80 else 'start',t,-23,u,n,-.18,6200,room=.064,fade=.04)
for i in range(9):bed('idle',82.11+6*i,-29 if not i else -36 if i<6 else -39,i%3*.1,6.58,-.32,2240 if i<2 else 930,.32)
put('laugh',82.73,-25,.08,1.32,-.1,6200,fade=.12)
for t,db,a,n in [(84.46,-28,3.1,2.69),(87,-33,6.69,2.04),(89.22,-27,10,2.79),(128.36,-28,3.38,1.59),(133.31,-33,8.24,2.58)]:put('cry',t,db,a,n,.18,3270,384,fade=.14)
put('open',90.19,-23,pan=.084,room=.058);put('ring',95.85,-26,0,1.94,.11,4500,fade=.025);put('vibracao-celular',95.87,-30,dur=1.86)
bed('zumbis',106.01,-32,13,7.18,.29,4120);put('horn',115.41,-22,.32,.88,-.33,room=.18,fade=.04);bed('zumbis',116.09,-31,22.55,7.09,-.29,4330);bed('gritos-coletivos',121.37,-41,13,9,-.22,3200);bed('zumbis',131.7,-30,3,4.28,.17,4340,.23)
put('knock',128.03,-25,.041,1.75,.02,2700,440,room=.041)
# Dialogue priority: preserve impact transients between lines, duck the beds before each entrance.
automation=np.ones(N,dtype='float32');rides={}
for k,a in json.load(open('audio/falas.json')).items():
 i=round(a['start']*R);j=i+round(a['duration']*R);x=bus['voz'][i:j];bedmix=bus['ambiente'][i:j]+bus['foley'][i:j];snr=20*np.log10(x.std()/max(1e-6,bedmix.std()));attenuation=min(0.,float(snr)-9.25);rides[k]=attenuation
 l=max(0,i-4800);h=min(N,j+9000);q=np.interp(np.arange(l,h),[l,i,j,h],[1,gain(attenuation),gain(attenuation),1]);automation[l:h]=np.minimum(q,automation[l:h]);
for b in ('foley','ambiente'):bus[b]*=automation[:,None]
allmix=sum(bus.values());scale=min(1.34,.849/abs(allmix).max());print('peak',abs(allmix).max(),'scale',scale)
for k,x in {**bus,'mix':allmix}.items():
 x[round(136*R):]=0;x[round(135.94*R):136*R]*=np.linspace(1,0,1440)[:,None];wavfile.write('audio/'+k+'.wav',R,np.rint(x*scale*32766).astype('<i2'))
json.dump(dict(rate=R,gain=float(scale),duckDb=rides,cues=sorted(cues,key=lambda x:x['at'])),open('audio/cues.json','w'),ensure_ascii=False,indent=2)
