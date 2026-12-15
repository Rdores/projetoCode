// One unbroken Gemini synthesis for each character, new V04 originals only.
// Never include the key or voice audio in diagnostic output.
import {readFileSync,existsSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';

const root=resolve('miolonario/sem-amanha/episodes/ep001');
const script=JSON.parse(readFileSync(resolve(root,'production/v04-dialogue.json'),'utf8'));
if(script.revision!=='V04.1')throw Error('Wrong dialogue revision');
const styles={
  lucas:'Brazilian Portuguese; young adult Lucas, conversational Zubenelgenubi identity. Start intimate and weary, continue relaxed with a friend, finish frightened and restrained. Natural pauses between utterances; clearly speak every word exactly once; no announcing, no character names between lines.',
  dante:'Brazilian Portuguese; young adult Dante, conversational Fenrir identity. Playful at first, then very urgent, then impatient with fear beneath anger. Clear distinct sentences with pauses; speak only the supplied lines, once each; no announcing.',
  clara:'Brazilian Portuguese; young adult Clara, conversational Leda identity. Genuine concern first; after attack startled question, clearly articulate the short word é in “O que que é isso?!”; later anxious and frustrated, finally quietly decided. Pause between utterances; exactly one reading of each line.'
};
if(!process.env.GEMINI_API_KEY)throw Error('GEMINI_API_KEY unavailable; no substitute TTS');
const dir=resolve(root,'audio/original-v04');mkdirSync(dir,{recursive:true});
for(const [id,character] of Object.entries(script.characters)){
  const target=resolve(dir,`${id}.wav`);
  if(existsSync(target)){console.log(`${id}: original V04 preserved`);continue}
  const text=character.lines.map(line=>line.text).join('\n\n');
  const child=spawnSync(resolve('.venv/bin/python'),[
    resolve('scripts/audio_pipeline.py'),text,target,'--voice',character.voice,'--style',styles[id]
  ],{env:process.env,stdio:'inherit'});
  if(child.error)throw child.error;
  if(child.status!==0)throw Error(`${id}: synthesis failed (${child.status}); inspect quota/model, preserve any originals`);
  console.log(`${id}: original V04 generated; audition and align before scene timing`);
}
