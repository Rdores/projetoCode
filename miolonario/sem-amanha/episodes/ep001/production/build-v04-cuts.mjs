// Measured dialogue sources, no timing guessed by text length.
// Private WAV derivatives. Cuts do not mean an acting/audition approval.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const ep=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const script=JSON.parse(readFileSync(resolve(ep,'production/v04-dialogue.json')));
const sources={
 L01:['retakes-v04/L01',0,null],L02:['retakes-v04/L02-v2',0,null],
 L03:['retakes-v04/L03',0,null],L04:['retakes-v04/L04',0,null],
 L05:['original-v04/lucas',28.43,32.58],
 L06:['retakes-v04/L06',0,null],L07:['retakes-v04/L07',0,null],
 D01:['original-v04/dante',0,3.12],D02:['original-v04/dante',4.1,5.48],
 D03:['original-v04/dante',7.46,9.46],D04:['original-v04/dante',10.64,12.08],
 D05:['original-v04/dante',13.36,14.12],D06:['original-v04/dante',14.72,16],
 D07:['original-v04/dante',17.38,19.36],D08:['original-v04/dante',20.3,21.7],
 C01:['retakes-v04/C01',0,null],C02:['original-v04/clara',2.14,3.32],
 C03:['original-v04/clara',4.54,6.64],
 C04:['retakes-v04/C04',0,null],C05:['original-v04/clara',10.1,12.62]
};
const dest=resolve(ep,'audio/cuts-v04');mkdirSync(dest,{recursive:true});
const cuts=[];
for(const id of script.scriptOrder){
  const [source,start,requestedEnd]=sources[id];
  const src=resolve(ep,`audio/${source}.wav`),json=JSON.parse(
    readFileSync(resolve(ep,`audio/${source}.json`),'utf8'));
  const end=requestedEnd??json.duration;
  if(!(end>start&&end<=json.duration+.001))throw Error(`${id}: invalid measured range`);
  const voice=Object.values(script.characters)
    .find(character=>character.lines.some(line=>line.id===id));
  const target=resolve(dest,`${id}.wav`);
  const run=spawnSync('ffmpeg',['-y','-loglevel','error','-i',src,
    '-ss',String(start),'-t',String(end-start),'-ar','48000','-ac','1',
    '-c:a','pcm_s16le',target],{encoding:'utf8'});
  if(run.status!==0)throw Error(`${id}: cut failed: ${run.stderr.slice(-300)}`);
  const probe=spawnSync('ffprobe',['-v','error','-show_entries','format=duration',
    '-of','default=noprint_wrappers=1:nokey=1',target],{encoding:'utf8'});
  const duration=Number(probe.stdout.trim());
  if(!Number.isFinite(duration)||Math.abs(duration-(end-start))>.08)
    throw Error(`${id}: cut duration unexpected: ${duration}`);
  cuts.push({id,text:voice.lines.find(line=>line.id===id).text,
    voice:voice.voice,source:`audio/${source}.wav`,sourceStart:start,sourceEnd:end,
    duration:+duration.toFixed(6),path:`audio/cuts-v04/${id}.wav`,
    review:'ASR only; not audition-approved'});
}
writeFileSync(resolve(ep,'production/v04-measured-cuts.json'),JSON.stringify({
  revision:'V04.1',status:'measured cuts pending listening and montage approval',
  order:script.scriptOrder,cuts
},null,2)+'\n');
console.log(`${cuts.length}/${script.scriptOrder.length} measured WAV cuts, pending audition`);
