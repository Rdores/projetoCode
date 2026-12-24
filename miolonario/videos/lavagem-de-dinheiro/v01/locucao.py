import subprocess as sp,re,pathlib as p
lines=re.findall(r'^\*\*(?:Narração|Investigador):\*\* (.+)',p.Path('../roteiro-final.md').read_text(),re.M)
for i,group in enumerate([lines[:3],lines[3:4],lines[4:9],lines[9:]]):
 dest=p.Path(f'assets/take{i}.wav')
 if dest.exists():continue
 style='Brazilian Portuguese, mature male investigator, forty five, low firm conversational register, puzzled, quietly skeptical, spontaneous question to himself' if i==1 else 'Brazilian Portuguese, intimate financial investigation documentary. Warm adult male speaking directly to one listener with restrained suspense, lively natural conversational pace. Clear numbers and proper names. Short pauses between ideas. Questions build curiosity, revelations land with quiet weight. No announcer voice.'
 result=sp.run(['node','../../../../scripts/gemini_tts.mjs',str(dest),'Orus' if i==1 else 'Charon',style],input='\n'.join(group),text=True,capture_output=True)
 if result.returncode: print(re.sub('AIza[\\w-]+','***',result.stderr[:600]));break
 print(dest,dest.stat().st_size,flush=True)
