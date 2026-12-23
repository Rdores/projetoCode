import subprocess as sp,json,numpy as np,sys,hashlib
from pathlib import Path
from scipy.io import wavfile
movie=Path(sys.argv[1])
def ff(*args):
 return sp.check_output(['ffmpeg','-v','error','-xerror','-i',movie,*args])
probe=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',movie]))
v,a=probe['streams']
info=json.load(open('audio/edit.json'))
assert (v['width'],v['height'],v['r_frame_rate'],a['channels'])==(720,1280,'30/1',2)
assert int(v['nb_frames'])==round(30*info['duration'])
assert abs(float(a['duration'])-info['duration'])<.05
frames=np.frombuffer(ff('-vf','scale=36:64','-pix_fmt','gray','-f','rawvideo','-'),np.uint8).reshape(-1,64,36)
assert len(frames)==int(v['nb_frames'])
mean=frames.mean(axis=(1,2))
assert mean.min()>4,mean.argmin()
rate,mix=wavfile.read('audio/mix.wav')
loaded=np.frombuffer(ff('-ar',str(rate),'-f','s16le','-'),np.int16).reshape(-1,2)
scores={}
for k,line in info['lines'].items():
 i=round(rate*line['start']);j=i+round(rate*line['duration'])
 scores[k]=round(float(np.corrcoef(loaded[i:j].flatten(),mix[i:j].flatten())[0,1]),5)
assert min(scores.values())>.96
report=dict(sha256=hashlib.sha256(movie.read_bytes()).hexdigest(),frames=len(mean),minMean=float(min(mean)),minFrame=int(mean.argmin()),seconds=info['duration'],correlation=scores,streams=probe['streams'])
Path('production/verified.json').write_text(json.dumps(report,indent=2))
print(report['sha256'],len(mean),min(mean),min(scores.values()))
