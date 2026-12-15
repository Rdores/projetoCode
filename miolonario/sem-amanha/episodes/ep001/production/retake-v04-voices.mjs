// Isolated Gemini retakes for lines with apparent lexical deviations.
// Private candidates are not the approved per-character original masters.
import {readFileSync,existsSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
const root=resolve('miolonario/sem-amanha/episodes/ep001');
const spec=JSON.parse(readFileSync(resolve(root,'production/v04-dialogue.json'),'utf8'));
const fixes=['L01','L02','L03','L04','L06','L07','C01','C03','C04'];
if(!process.env.GEMINI_API_KEY)throw Error('Gemini key unavailable; no other engine permitted');
const out=resolve(root,'audio/retakes-v04');mkdirSync(out,{recursive:true});
for(const id of fixes){
  const [actor,character]=Object.entries(spec.characters)
    .find(([,record])=>record.lines.some(line=>line.id===id));
  const target=resolve(out,`${id}.wav`);
  if(existsSync(target)){console.log(`${id}: preserved`);continue}
  const line=character.lines.find(item=>item.id===id);
  const style=`Brazilian Portuguese; ${actor}, young adult, ${character.voice} voice identity. Natural fiction acting, not narration. Speak exactly the supplied words, including the informal contractions and articles. Do not add words, translate, explain, or change tense. ${line.mode==='thought'?'Intimate first-person inner voice.':'Conversational dramatic line.'}`;
  const child=spawnSync(resolve('.venv/bin/python'),[
    resolve('scripts/audio_pipeline.py'),line.text,target,
    '--voice',character.voice,'--style',style
  ],{env:process.env,stdio:'inherit'});
  if(child.error)throw child.error;
  if(child.status!==0)throw Error(`Retake ${id} failed (${child.status}); earlier files preserved`);
}
