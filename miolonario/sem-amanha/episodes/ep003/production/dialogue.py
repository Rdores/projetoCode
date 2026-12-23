from faster_whisper import WhisperModel
import json
model=WhisperModel('small',device='cpu',compute_type='int8',local_files_only=True,cpu_threads=2)
words=[]
for seg in model.transcribe('audio/stems/voz.wav',language='pt',word_timestamps=True,condition_on_previous_text=False,beam_size=4)[0]:
 print(round(seg.start,2),seg.text)
 words.extend([{'word':w.word,'start':w.start,'end':w.end} for w in seg.words])
json.dump(words,open('production/dialogue-asr.json','w'),ensure_ascii=False,indent=1)
