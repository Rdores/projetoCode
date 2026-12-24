import wave, numpy as np,json
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',local_files_only=True)
a=[];w=[]
for i in range(4):
 t=sum(map(len,a))/24000
 y=np.frombuffer(wave.open(f'assets/take{i}.wav').readframes(9999999),dtype='<i2');a.extend([y,np.zeros(7200,dtype='int16')]);print(i,t,len(y)/24000)
 for s in m.transcribe(str('assets/take%d.wav'%i),language='pt',word_timestamps=True,beam_size=5)[0]:
  for v in s.words:w.append([round(t+v.start,3),round(t+v.end,3),v.word.strip()])
with wave.open('assets/voz.wav','wb') as f:f.setparams((1,2,24000,0,'NONE','NONE'));f.writeframes(np.concatenate(a).tobytes())
json.dump(w,open('tempo.json','w'),ensure_ascii=False)
for i,q in enumerate(w):print(i,*q)
