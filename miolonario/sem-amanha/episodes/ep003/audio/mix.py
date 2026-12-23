from pathlib import Path
import subprocess as sp,json,numpy as np
from scipy import signal
from scipy.io import wavfile
R=24000
edit=json.load(open('audio/edit.json'))
N=round(edit['duration']*R)
bus={b:np.zeros((N,2),np.float32) for b in ['voz','foley','ambiente','motor','musica']}
cache={};cues=[];base=Path('../../library/audio')
files={p.stem:p for folder in [base,base/'wav',Path('audio/cuts'),Path('../ep002/audio/foley')] for p in folder.iterdir() if p.suffix in ('.wav','.mp3','.opus','.m4a')}
def load(k):
 if k not in cache:cache[k]=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(files[k]),'-ar',str(R),'-ac','1','-f','f32le','-']),np.float32)
 return cache[k]
def put(k,t,db,offset=0,dur=200,pan=0,lp=10500,hp=58,room=0,fade=.012,b='foley',rate=1):
 x=load(k)[round(offset*R):round((offset+dur)*R)]
 if rate!=1:x=np.interp(np.arange(0,len(x),rate),np.arange(len(x)),x)
 x=signal.sosfilt(signal.butter(3,[hp,lp],fs=R,btype='bandpass',output='sos'),x)
 n=min(len(x)//2,round(fade*R));x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
 x*=min(10**(db/20)/max(np.std(x),1e-6),(.78 if b=='voz' else .48)/max(abs(x).max(),1e-6))
 for delay,level,side in [(0,1,pan),(.037,room,-pan),(.076,.47*room,.32)]:
  i=round((t+delay)*R);j=min(i+len(x),N);bus[b][i:j]+=x[:j-i,None]*np.sqrt([1-side,1+side])*level
 cues.append(dict(bus=b,asset=str(files.get(k,k)),at=t,inSec=offset,duration=round(len(x)/R,5),rate=rate,rmsTarget=db,pan=pan,band=[hp,lp],room=room,fade=fade))
for k,v in edit['lines'].items():
 filtered=k[0] in 'RM'
 put(k,v['start'],-18.6 if not filtered else -19.2,pan=dict(C=.13,L=0,D=-.19,R=-.1,M=.16)[k[0]],lp=3440 if filtered else 10600,hp=330 if filtered else 80,room=.065,fade=.004,b='voz')
rng=np.random.default_rng(392)
def tone(t,f,d,db,pan=0):
 u=np.arange(round(R*d))/R
 cache['tone'+str(t)]=np.sin(2*np.pi*f*u)*np.exp(-4*u/d)
 put('tone'+str(t),t,db,pan=pan,fade=.004)
for t,f in [(0,550),(.42,700),(.86,550),(1.32,700),(1.95,740),(2.07,1110),(2.19,1480),(6.84,410),(132.76,832),(132.91,1047)]:
 tone(t,f,.39 if t>=1.95 else .14,-27)
for t in [88.08,90.39]:
 for j in range(2):tone(t+j*.26,425,.21,-30,.22)
for t,db,offset,dur in [(0,-30,19,7),(7,-27,4,9.5),(16,-32,14,6.3),(21.7,-39,3,5.5)]:
 put('respiracao-corrida',t,db,offset,dur,lp=2230,fade=.38)
put('zumbis',0,-31,3,8.8,.14,4200,fade=.25)
put('zumbis',8.3,-29,18,5.9,.52,2500,fade=.45)
put('rua-diurna',0,-38,4,6.84,.1,2500,440)
put('sirene-distante',1,-39,0,2,-.41)
put('gritos-coletivos',8.7,-37,24,6.38,-.32,2400,fade=.4)
for t,db,off,dur,lp in [(0,-32,4,15,6300),(14.6,-38,12,22,2900),(35,-33,20,4,4600)]+[(37+i*32,-40,i,33,1250) for i in range(5)]:
 put('rua-diurna',t,db,off,dur,lp=lp,b='ambiente',fade=.65)
for i in range(29):
 t=i*6
 put('idle',t,-30 if t<18 or 34<t<40 else -40 if t<34 else -35,i%3*.11,6.54,-.15,1200,fade=.25,b='motor')
u=np.arange(N)/R
speed=np.interp(u,[0,15,18,18.4,21,37,90,112,145,157,167,172],[0,0,1,.42,.82,.68,.56,.35,.41,.22,0,0])
phase=np.cumsum(2*np.pi*(41+59*speed+1.8*np.sin(u*1.42))/R)
road=signal.sosfilt(signal.butter(2,1250,fs=R,output='sos'),rng.normal(size=N))
bed=(np.sin(phase)+.52*np.sin(phase*2)+.21*np.sin(phase*3)+road*speed*4)*np.interp(u,[0,15,17,23,32,35.5,37.1,38,165,171,177,178.6],[.009,.02,.055,.009,.009,.052,.046,.013,.014,.02,.009,0])
bus['motor']+=bed[:,None]
for i,t in enumerate(np.arange(9.57,12.7,.205)):
 put('passo-piso-0'+str(1+i%2),t,-27-i%3,pan=.21*(-1)**i,rate=.95+i%4*.06)
for t,p in [(11.4,-.36),(14.54,.28),(15.13,.41)]:
 put('porta-fechar',t-.1,-23,pan=p,room=.15)
 put('knock',t,-25,.37,.37,p,850)
for t in [12.23,12.86,17.28,117.7,133.49]:put('porta-trinco',t,-27,dur=.28)
put('toque-tela',6.78,-29)
put('laugh',48.45,-30,.21,.46,-.2,4900,fade=.075)
put('vibracao-celular',132.5,-29,dur=.55,pan=.2)
for t,d,db in [(8.26,.17,-20),(8.47,.09,-25),(8.61,.07,-31),(117.84,1.5,-33),(121.87,.26,-36),(126.9,1.08,-28),(159.9,1.2,-32),(165.06,1.31,-29),(169.08,3,-39)]:
 v=np.arange(int(R*d))/R
 hit=t<9
 cache['noise']=rng.normal(size=len(v))*(np.exp(-7*v/d) if hit else .7+.3*np.sin(v*18))
 put('noise',t,db,pan=.5 if hit else -.12,hp=1100 if hit else 590,lp=9800 if hit else 4000,fade=.001 if hit else .07)
 if hit:tone(t,2250,d,-28,.43)
# Original: sustained bowed fifths under a damped, struck motif.
for i,chord in enumerate([[38,45,53,57,64],[34,41,50,57,62],[41,48,52,57,60],[36,43,52,55,62],[38,45,53,60,64],[34,41,50,57,65],[36,43,50,55,64],[38,45,53,57,62]]):
 for j,note in enumerate(chord):
  t=16+2.24*i;v=np.arange(R*4)/R
  f=440*2**((note-69)/12)
  w=2*np.pi*v*f
  pad=(np.sin(w)+.4*np.sin(2*w+.08*np.sin(v*23))+.21*np.sin(w*3.003))*np.minimum(1,v/.78)*np.minimum(1,(4-v)/1.54)
  cache['strings']=pad
  put('strings',t,-33+(i>=4)*3,pan=.19*(j-2),hp=32,b='musica')
  if j>1:
   cache['felt']=(np.sin(w*2)+.31*np.sin(w*4.006)+.15*np.sin(w*6.02))*np.exp(-2.55*v)
   put('felt',t+[0,0,.56,1.4,0][j],-36 if j<4 else -31,pan=.18*(3-j),room=.25,b='musica')
bus['musica']*=np.interp(u,[16,19,27,31.8,34],[0,.74,1,1,0])[:,None]
Path('audio/stems').mkdir(exist_ok=True)
for k,x in bus.items():wavfile.write('audio/stems/'+k+'.wav',R,(np.clip(x,-1,1)*32767).astype('int16'))
mix=.9*np.tanh(1.32*sum(bus.values()))
wavfile.write('audio/mix.wav',R,(mix*32767).astype('int16'))
json.dump(cues,open('audio/cues.json','w'),indent=1)
