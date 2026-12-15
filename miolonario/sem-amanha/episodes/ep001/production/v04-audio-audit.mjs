// Read-only structural audit of V04 voice originals and the licensed local
// audio catalogue. Transcription is a clue, never evidence of real listening.
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';

const root=resolve('miolonario/sem-amanha/episodes/ep001');
const series=resolve(root,'../..');
const script=JSON.parse(readFileSync(resolve(root,'production/v04-dialogue.json'),'utf8'));
const received=JSON.parse(readFileSync(resolve(series,'library/audio/recebidos-catalogo.json'),'utf8'));
const own=JSON.parse(readFileSync(resolve(series,'library/audio/catalog.json'),'utf8'));
const privateDir=process.env.SEM_AMANHA_AUDIO_DIR||resolve(process.env.HOME,'sem-amanha-audios/audios');
const probe=file=>{
  const result=spawnSync('ffprobe',['-v','error','-show_entries',
    'format=duration:stream=codec_name,sample_rate,channels','-of','json',file],
  {encoding:'utf8'});
  if(result.status!==0)throw Error(`Failed to decode/probe ${file}`);
  return JSON.parse(result.stdout);
};
const dialogue=[];
for(const [id,record] of Object.entries(script.characters)){
  const file=resolve(root,`audio/original-v04/${id}.wav`);
  const json=resolve(root,`audio/original-v04/${id}.json`);
  const meta=existsSync(json)?JSON.parse(readFileSync(json,'utf8')):null;
  dialogue.push({character:id,voice:record.voice,
    present:existsSync(file)&&Boolean(meta),
    ...(meta?{model:meta.engine,duration:meta.duration,
      wordCount:meta.words?.length,probe:probe(file)}:{})});
}
const supplied=received.items.map(item=>{
  const file=resolve(privateDir,item.arquivo);
  if(!existsSync(file))return {file:item.arquivo,present:false,license:item.licenca};
  const hash=createHash('sha256').update(readFileSync(file)).digest('hex');
  return {file:item.arquivo,present:true,hashMatches:hash===item.sha256,
    license:item.licenca,probe:probe(file)};
});
const local=own.items.map(item=>{
  const file=resolve(series,'library/audio',item.file);
  return {id:item.id,present:existsSync(file),
    ...(existsSync(file)?{probe:probe(file)}:{})};
});
const ids=script.scriptOrder;
if(ids.length!==20||new Set(ids).size!==20)throw Error('Expected 20 unique line IDs');
console.log(JSON.stringify({revision:script.revision,dialogue,
  suppliedDirectoryPresent:supplied.some(s=>s.present),supplied,
  ownLibrary:local,permissionToRedistributeReceived:false,
  note:'ffprobe, hashes and ASR do not constitute listening or permission'},null,2));
