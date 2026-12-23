import json, subprocess as sp, numpy as np
from pathlib import Path
from scipy.io import wavfile

cuts={
 'C':[(0,.84),(1.98,3.45),(4.91,6.89),(8,12.85),(13.8,20.61),(21.54,27.04),(27.94,29.5),(30.46,31.61),(32.5,34.68),(35.55,38.48),(39.06,40.88),(41.65,43.42)],
 'L':[(0,.48),(1.43,2.79),(3.3,5.21),(7.67,16.97),(17.73,18.37),(19.04,19.61),(20.2,22.32),(22.61,23.47),(23.7,25.22)],
 'D':[(0,.94),(1.72,5.62),(6.53,8.02),(9.28,10.81),(10.81,12.13),(12.13,15.54),(16.33,18.36),(20.04,21.38),(22.29,26.32),(26.63,28.99),(29.62,32.12),(33.28,35)],
 'M':[(0,9.63)],'R01':[(0,8.3)],'R02':[(0,4.7)]
}
Path('audio/cuts').mkdir(exist_ok=True)
edit={}; lips={}
for key,ranges in cuts.items():
 for line,(a,b) in zip(json.load(open('audio/original/'+key+'.json'))['take'],ranges,strict=True):
  k=line['id']; path='audio/cuts/'+k+'.wav'
  sp.run(['ffmpeg','-loglevel','error','-y','-ss',str(a),'-to',str(b),'-i','audio/original/'+key+'.wav',path],check=True)
  sr,x=wavfile.read(path);assert sr==24000
  env=np.array([np.std(x[i:i+800]) for i in range(0,len(x),800)])
  lips[k]=np.round(np.clip(env/np.percentile(env,90),0,1)**.68,2).tolist()
  edit[k]=dict(source=key,offset=a,duration=len(x)/sr,text=line['text'])
order=[s[2:5] for s in open('roteiro.md') if s.startswith('**') and s[3:5].isdigit()]
pause={'L02':1.05,'L03':.47,'C02':1.6,'C04':.55,'D03':.12,'C06':.12,'D05':.49,'C07':5.9,'C09':2.15,'L06':.87,'L07':1.65,'L08':.61,'D07':3.4,'L09':.58,'R01':1.6,'D09':.86,'M01':1.68,'C10':1.2,'C11':.55,'D11':.93,'C12':.21,'R02':3.35,'D12':1.66}
pause.update(C07=5,D07=2,R02=2.6,L07=1.1)
t=0;starts={}
for k in order:
 t={'C01':5.12,'L01':9.45,'D01':38.4}.get(k,round(t+pause.get(k,.26),4))
 starts[k]=edit[k]['start']=t
 t+=edit[k]['duration']
stop=np.ceil((t+3.1)*30)/30
duration=round(stop+7,6)
json.dump(dict(lines=edit,stop=stop,duration=duration),open('audio/edit.json','w'),indent=2,ensure_ascii=False)
Path('scenes/cues.mjs').write_text('export const marks='+json.dumps(starts)+',stop='+str(stop)+',lips='+json.dumps(lips))
print(starts,stop,duration)
