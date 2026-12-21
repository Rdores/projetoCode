from faster_whisper import WhisperModel
import json,numpy as np
from scipy.io import wavfile
from pathlib import Path
import subprocess as sp
model=WhisperModel('small',device='cpu',compute_type='int8',local_files_only=True,cpu_threads=2)
# Listen computationally to the dialogue bus in isolation; timestamps are from the original cuts.
words=[]
for seg in model.transcribe('audio/voz.wav',language='pt',word_timestamps=True,vad_filter=False,condition_on_previous_text=False,beam_size=4)[0]:
 print(round(seg.start,2),seg.text);words.extend([{'w':w.word,'start':w.start,'end':w.end} for w in seg.words])
json.dump(words,open('production/dialogue-asr.json','w'),ensure_ascii=False,indent=1)
info=json.load(open('audio/falas.json'));R,bus=wavfile.read('audio/voz.wav');_,mix=wavfile.read('audio/mix.wav');levels={}
for k,a in info.items():
 dur=float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/cuts/{k}.wav']));assert abs(dur-a['duration'])<.001
 i=round(R*a['start']);j=round(R*(a['start']+dur));voice=bus[i:j].astype(float);other=mix[i:j]-voice;snr=20*np.log10(np.std(voice)/max(1,np.std(other)));levels[k]=round(float(snr),1)
print('voice/background dB',levels);json.dump(levels,open('production/snr.json','w'),indent=2)
