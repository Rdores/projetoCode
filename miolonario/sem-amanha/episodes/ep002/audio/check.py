import numpy as np,glob,json,hashlib,subprocess as sp
from scipy.io import wavfile
from scipy import signal
from faster_whisper import WhisperModel
from pathlib import Path
base=Path('../../library/audio')
for a in json.load(open(base/'recebidos-catalogo.json'))['items']:
 p=base/a['arquivo'];assert hashlib.sha256(p.read_bytes()).hexdigest()==a['sha256'];sp.run(['ffmpeg','-v','error','-xerror','-i',str(p),'-f','null','-'],check=True)
m=WhisperModel('small',device='cpu',compute_type='int8',local_files_only=True,cpu_threads=2)
for p in glob.glob('audio/original/*.wav')+glob.glob('/tmp/opencode/test-zephyr.wav'):
 sr,y=wavfile.read(p);f0=[];y=y.astype(float)
 for i in range(0,len(y)-1200,480):
  s=y[i:i+1200];a=signal.correlate(s,s)[1199:];k=55+np.argmax(a[55:275]);
  if a[k]>.55*a[0] and np.std(s)>500:f0.append(sr/k)
 print(p,len(y)/sr,np.percentile(f0,[20,50,80]) if f0 else '-')
 w=[dict(word=w.word,start=w.start,end=w.end) for s in m.transcribe(p,language='pt',word_timestamps=True,condition_on_previous_text=False)[0] for w in s.words];print(' '.join(str(a['start'])+a['word'] for a in w));json.dump(w,open(p+'.words.json','w'),ensure_ascii=False)
