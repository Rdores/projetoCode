from scipy.io import wavfile
from pathlib import Path
import numpy as np,json
script=Path('roteiro.md').read_text().splitlines();out={};env={}
for k,name,cuts,starts in [('D','dante',[0,2.65,4.29,7.21,10,12.71,15],[.48,14.1,27.6,68.3,78.3,113]),('C','clara',[0,1.72,4.23,8.52,10.69,12,13.4,14.95,17],[3.18,11,15.7,21.96,56.5,58.18,87.8,117.3]),('L','lucas',[0,2.25,6.94,14,16.14,19.1,21],[19.8,23.58,50,59.6,100,121.8]),('K','crianca',[0,4,6,9.95,11.65,16.48,20],[92,98.1,103,120,123.45,130.1])]:
 f='audio/original/'+name+'.wav';sr,y=wavfile.read(f);assert sr==24000
 for i,(a,b,start) in enumerate(zip(cuts,cuts[1:],starts)):
  id=k+'0'+str(i+1);z=y[round(sr*a):round(sr*b)];ii=np.where(np.abs(z.astype(float))>180)[0];l=max(0,ii[0]-3000);u=min(len(z),ii[-1]+4000);z=z[l:u];dur=len(z)/sr
  wavfile.write('audio/cuts/'+id+'.wav',sr,z);out[id]=dict(source=name,offset=a+l/sr,start=start,duration=dur,text=next(line.split(': ')[1] for line in script if line.startswith(id)))
  rms=np.array([np.std(z[n:n+800]) for n in range(0,len(z),800)]);env[id]=[start,np.minimum(1,(rms/np.percentile(rms,92))**.65).round(3).tolist()]
order=sorted(out,key=lambda id:out[id]['start']);print([(id,out[id]['start'],round(out[id]['start']+out[id]['duration'],2)) for id in order]);json.dump({id:out[id] for id in order},open('audio/falas.json','w'),indent=2,ensure_ascii=False);Path('scenes/lips.mjs').write_text('export default '+json.dumps(env))
