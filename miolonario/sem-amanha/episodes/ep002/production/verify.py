"""Verify actual MP4, decoded frames, two reference images and dialogue synchronization."""
import sys,json,subprocess as sp,hashlib
from pathlib import Path
from PIL import Image
from scipy import signal
from scipy.io import wavfile
import numpy as np
v=Path(sys.argv[1]);report=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,avg_frame_rate,duration,nb_frames,sample_rate,channels:format=duration,size','-of','json',str(v)]))
a,b=report['streams'];assert (a['width'],a['height'],a['avg_frame_rate'],a['nb_frames'])==(720,1280,'30/1','4410');assert b['channels']==2 and abs(float(b['duration'])-147)<.04
report['sha256']=hashlib.sha256(v.read_bytes()).hexdigest()
def decode(flags):return sp.check_output(['ffmpeg','-v','error','-xerror','-threads','2','-i',str(v),*flags,'-'])
y=np.frombuffer(decode(['-an','-vf','scale=90:160','-pix_fmt','gray','-f','rawvideo']),np.uint8).reshape(-1,160,90);assert len(y)==4410
black=np.flatnonzero(y.max(axis=(1,2))<16);report['dark']=[int(n) for n in black];assert all(4080<=n<4108 or n>4390 for n in black)
report['references']={}
for n,p in [(0,'production/ep001.png'),(4079,'production/last-frame.png')]:
 image=np.asarray(Image.open(p).convert('L').resize((90,160)),float);delta=np.abs(image-y[n]);report['references'][p]={'MAE_255':round(float(delta.mean()),3),'r':round(float(np.corrcoef(image.flatten(),y[n].flatten())[0,1]),5)};assert delta.mean()<7
x=np.frombuffer(decode(['-vn','-ar','24000','-ac','2','-f','f32le']),np.float32);r,mix=wavfile.read('audio/mix.wav');mix=mix.mean(axis=1)/32768;report['audioPeak']=round(float(abs(x).max()),4);assert abs(x).max()<1;x=x.reshape(-1,2).mean(axis=1)
report['sync']={}
for k,s in json.load(open('audio/falas.json')).items():
 i=int(r*s['start']);n=int(s['duration']*r);ref=mix[i:i+n];segment=x[i-2400:i+n+2400];delay=int(np.argmax(signal.correlate(segment,ref,mode='valid')))-2400;cor=np.corrcoef(ref,x[i+delay:i+delay+n])[0,1];assert cor>.92 and abs(delay)<r/30,(k,delay,cor);report['sync'][k]=[delay,round(float(cor),4)]
assert len(report['sync'])==26
print(report['streams'],report['references'],report['sha256'],report['audioPeak'],len(black),'dark frames, max delay samples',max(abs(a[0]) for a in report['sync'].values()))
Path('production/verified.json').write_text(json.dumps(report,indent=2))
