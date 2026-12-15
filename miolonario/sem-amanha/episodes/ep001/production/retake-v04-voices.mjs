// One quota-aware Gemini request per invocation; schedule later invocations,
// never sleep in a production/render process or change the approved TTS engine.
import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const workspace=resolve(root,'../../../..');
const spec=JSON.parse(readFileSync(resolve(root,'production/v04-dialogue.json'),'utf8'));
const fixes=['L01','L02','L03','L04','L06','L07','C01','C03','C04','L02-v2'];
const out=resolve(root,'audio/retakes-v04');
const statePath=resolve(out,'retry-state.json');
mkdirSync(out,{recursive:true});
const state=existsSync(statePath)?JSON.parse(readFileSync(statePath,'utf8')):{
  attempts:0,nextAttemptAt:null,lastDiagnostic:null
};
const pending=fixes.filter(id=>!existsSync(resolve(out,`${id}.wav`)));
if(!pending.length){
  console.log('Retakes complete; audition and approve separately.');
  process.exit(0);
}
if(!process.env.GEMINI_API_KEY)throw Error('Gemini key unavailable; no fallback engine');
const now=Date.now();
if(state.nextAttemptAt&&now<Date.parse(state.nextAttemptAt)){
  console.log(`Quota cooldown: next attempt no earlier than ${state.nextAttemptAt}; pending ${pending.join(',')}`);
  process.exit(0);
}
const id=pending[0];
const sourceId=id.replace(/-v\d+$/,'');
const [actor,character]=Object.entries(spec.characters)
  .find(([,record])=>record.lines.some(line=>line.id===sourceId));
const line=character.lines.find(item=>item.id===sourceId);
const target=resolve(out,`${id}.wav`);
const style=`Brazilian Portuguese; ${actor}, young adult, ${character.voice} voice identity. Natural fiction acting, not narration. Speak exactly the supplied words, including the informal contractions and articles. Do not add words, translate, explain, or change tense. ${sourceId==='L02'?'Hold a small pause before the final sentence. Say “E ainda não faço ideia” as written; do not say “Gente”.':''} ${line.mode==='thought'?'Intimate first-person inner voice.':'Conversational dramatic line.'}`;
const child=spawnSync(resolve(workspace,'.venv/bin/python'),[
  resolve(workspace,'scripts/audio_pipeline.py'),line.text,target,
  '--voice',character.voice,'--style',style
],{env:process.env,cwd:workspace,encoding:'utf8',maxBuffer:1024*1024*2});
if(child.error)throw child.error;
if(child.status===0&&existsSync(target)){
  state.attempts=0;state.nextAttemptAt=null;state.lastDiagnostic=null;
  writeFileSync(statePath,JSON.stringify(state,null,2)+'\n');
  console.log(`${id}: Gemini file and transcription saved; ${pending.length-1} retakes remain. Not audition-approved.`);
  process.exit(0);
}
const stderr=child.stderr||'';
const lineDiagnostic=stderr.split('\n').find(s=>s.startsWith('GEMINI_QUOTA_DIAGNOSTIC='));
if(!lineDiagnostic){
  console.error(stderr.slice(-900).replaceAll(process.env.GEMINI_API_KEY,'[redacted]'));
  throw Error(`${id}: non-quota synthesis/transcription failure; no automatic API retry`);
}
const diagnostic=JSON.parse(lineDiagnostic.slice('GEMINI_QUOTA_DIAGNOSTIC='.length));
const metric=diagnostic.quota.map(x=>`${x.quotaMetric||''} ${x.quotaId||''}`).join(' ');
const kind=/per.day|per_day|perday|rpd|daily|requests.day|day/i.test(metric+' '+diagnostic.message)?'RPD':
  /per.minute|per_minute|perminute|rpm|tpm|minute/i.test(metric+' '+diagnostic.message)?'RPM/TPM':'unknown';
function duration(s){
  if(!s)return 0;
  const match=String(s).match(/^(\d+(?:\.\d+)?)(ms|s|m|h)$/i);
  return match?Number(match[1])*({ms:1,s:1000,m:60000,h:3600000}[match[2].toLowerCase()]):0;
}
function retryHeader(s){
  if(!s)return 0;
  if(/^\d+(?:\.\d+)?$/.test(s))return Number(s)*1000;
  const parsed=Date.parse(s);
  return Number.isFinite(parsed)?Math.max(0,parsed-now):0;
}
const explicit=Math.max(retryHeader(diagnostic.retryAfter),
  Number(diagnostic.retryAfterMs)||0,duration(diagnostic.retryDelay));
const hinted=diagnostic.message.match(/retry in\s*(?:(\d+)h)?\s*(?:(\d+)m)?\s*(?:(\d+(?:\.\d+)?)s)?/i);
const messageDelay=hinted?((Number(hinted[1])||0)*3600+(Number(hinted[2])||0)*60+
  (Number(hinted[3])||0))*1000:0;
state.attempts=(state.attempts||0)+1;
const exponential=Math.min(kind==='RPD'?24*3600000:3600000,
  (kind==='RPD'?3600000:60000)*2**Math.min(state.attempts-1,8));
const delay=Math.max(explicit,messageDelay,exponential)+15000;
state.nextAttemptAt=new Date(now+delay).toISOString();
state.lastDiagnostic={status:diagnostic.status,kind,quota:diagnostic.quota,
  retryAfter:diagnostic.retryAfter,retryAfterMs:diagnostic.retryAfterMs,
  retryDelay:diagnostic.retryDelay,message:diagnostic.message,
  observedAt:new Date(now).toISOString()};
writeFileSync(statePath,JSON.stringify(state,null,2)+'\n');
console.log(JSON.stringify({id,kind,status:diagnostic.status,
  retryAfter:diagnostic.retryAfter,retryDelay:diagnostic.retryDelay,
  quota:diagnostic.quota,nextAttemptAt:state.nextAttemptAt},null,2));
