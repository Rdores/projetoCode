"""Run on the exported MP4; verify every frame, channel and synchronization."""
import json,subprocess as sp,sys,numpy as np, pathlib as p
file=sys.argv[1]
meta=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',file]))['streams']
v=next(m for m in meta if m['codec_type']=='video');a=next(m for m in meta if m['codec_type']=='audio')
print(v['codec_name'],v['width'],v['height'],v['r_frame_rate'],v['duration'],v['nb_frames'],a['codec_name'],a['sample_rate'],a['duration'])
assert (v['width'],v['height'],v['r_frame_rate'],int(v['nb_frames']))==(720,1280,'30/1',3840)
assert abs(float(a['duration'])-128)<.08
raw=sp.check_output(['ffmpeg','-v','error','-xerror','-i',file,'-vf','scale=72:128:flags=area,format=gray','-f','rawvideo','-'])
frames=np.frombuffer(raw,np.uint8).reshape((-1,128,72));assert len(frames)==3840
sd=frames.std(axis=(1,2));flat=np.where(sd<5)[0];print('flat frames',flat[:30],len(flat));assert len(flat)==0
for i in [0,3,6,24.2,27.4,33.2,43,49.4,62.2,106.4,109.4,119]:
 start=round(i*30);shot=frames[start+4:start+49,20:98,10:62];delta=shot.std(axis=0).mean();print('motion',i,round(delta,2));assert delta>1

def audio(f):return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-xerror','-i',f,'-ar','16000','-ac','1','-f','f32le','-']),'<f4')
x=audio('assets/master.wav');y=audio(file)
for i in [0,12,33,49,65,83,97,115,121]:
 b=i*16000;r=np.corrcoef(x[b:b+24000],y[b:b+24000])[0,1];print('master correlation',i,round(r,4));assert r>.9
print('validated')
