// Build EP001 exclusively from measured audio cuts. Run from repository root.
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
const root=resolve('miolonario/sem-amanha/episodes/ep001');
if(!existsSync(resolve(root,'production/episode-world.mjs'))) throw Error('Cenografia anterior retirada em 19/12/2026. Implemente o novo mundo 3D antes de gerar a composição; não restaure o mapa antigo.');
const dialogue=JSON.parse(readFileSync(resolve(root,'production/alignment.json'),'utf8'));
const script=JSON.parse(readFileSync(resolve(root,'audio/falas.json'),'utf8'));
const lines=Object.fromEntries(dialogue.lines.map(l=>[l.id,l]));
const beats=[
  {name:'wake',world:'home',lines:['L01'],intro:.78,tail:.95},
  {name:'street',world:'street',lines:['L02','L03'],intro:.55,gap:.85,tail:1.25},
  {name:'title',world:'street',lines:[],intro:1.65},
  {name:'entrance',world:'campus',lines:['D01','L04'],intro:.45,gap:.42,tail:.8},
  {name:'walk',world:'campus',lines:['D02','L05','D03'],intro:.45,gap:.48,tail:.8},
  {name:'classroom',world:'classroom',lines:['D04'],intro:1.85,tail:1.6},
  {name:'attack',world:'classroom',lines:['C01','D05','C02','D06'],intro:.8,gap:.37,tail:.75},
  {name:'escape',world:'corridor',lines:[],intro:3.9},
  {name:'shelter',world:'shelter',lines:['L06'],intro:1.3,tail:1.0},
  {name:'city',world:'shelter',lines:['D07'],intro:1.7,tail:2.0},
  {name:'courtyard',world:'shelter',lines:['L07'],intro:1.2,tail:1.7},
  {name:'phones',world:'shelter',lines:['C03','D08','C04'],intro:.62,gap:.45,tail:.75},
  {name:'alert',world:'shelter',lines:[],intro:2.85},
  {name:'door',world:'shelter',lines:['C05'],intro:1.85,tail:1.3},
  {name:'choice',world:'shelter',lines:[],intro:7.6}
];
let cursor=0;
const shots=beats.map(beat=>{
  const start=cursor;let pos=cursor+beat.intro;
  const dialogue=beat.lines.map((id,i)=>{
    if(i)pos+=beat.gap??.4;
    const line=lines[id];
    if(!line)throw Error(`Unknown measured dialogue ID: ${id}`);
    const out={...line,start:+pos.toFixed(3)};
    pos+=line.measuredCutDuration;
    return out;
  });
  cursor=+(pos+(beat.tail??0)).toFixed(3);
  return {name:beat.name,world:beat.world,start:+start.toFixed(3),end:cursor,dialogue};
});
const end=+(cursor+.6).toFixed(3);
const placements=shots.flatMap(s=>s.dialogue);
if(placements.map(l=>l.id).join(',')!==script.scriptOrder.join(','))throw Error('Shot voice order diverges from authorized screenplay');

// Single deterministic PCM ambient/foley track: no external licensing and no intelligible speech.
const rate=24000,N=Math.ceil(end*rate),pcm=new Float32Array(N);
let seed=991044;
const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296*2-1};
function tone(start,duration,freq,gain,kind='sine'){
  const lo=Math.max(0,Math.floor(start*rate)),hi=Math.min(N,Math.floor((start+duration)*rate));
  for(let i=lo;i<hi;i++){
    const u=(i-lo)/rate,k=u/duration,env=Math.min(1,u/.04,(duration-u)/.1);
    const phase=2*Math.PI*freq*u;
    const source=kind==='noise'?noise():(kind==='warble'?Math.sin(phase+Math.sin(u*5)*8):Math.sin(phase));
    pcm[i]+=source*gain*Math.max(0,env)*(kind==='noise'?Math.exp(-u*2):1);
  }
}
function thud(t,g=.42){
  for(let i=0;i<.4*rate;i++){
    const j=Math.floor(t*rate)+i;if(j>=N)break;
    const u=i/rate;
    pcm[j]+=(Math.sin(u*2*Math.PI*(70-32*u))+noise()*.4)*g*Math.exp(-u*19);
  }
}
for(let i=0;i<N;i++){
  const sec=i/rate;
  const shot=shots.find(s=>sec>=s.start&&sec<s.end);
  if(!shot)continue;
  const mood=['classroom','attack','escape','shelter','city','courtyard','phones','alert','door','choice'].includes(shot.name);
  const breath=Math.sin(2*Math.PI*(mood?57:65)*sec)+.35*Math.sin(2*Math.PI*103*sec);
  pcm[i]+=(mood?.012:.005)*breath;
  if(shot.name==='street'||shot.name==='city'||shot.name==='courtyard')
    pcm[i]+=(noise()*.006+Math.sin(sec*1.3)*.003)*(shot.name==='street'?.7:1);
}
for(const s of shots){
  switch(s.name){
    case 'wake':for(let i=0;i<3;i++)tone(s.start+.08+i*.48,.3,840,.09);break;
    case 'street':tone(s.start+Math.min(3,s.end-s.start-2),2.1,475,.048,'warble');break;
    case 'classroom':tone(s.start+.2,1.5,490,.027,'warble');tone(s.start+1.7,.18,1320,.065);break;
    case 'attack':tone(s.start+.12,.34,126,.14,'noise');thud(s.start+2.25,.34);break;
    case 'escape':for(let i=0;i<8;i++)thud(s.start+.18+i*.37,.12);break;
    case 'shelter':tone(s.start+.15,1.1,62,.015);break;
    case 'city':tone(s.start+.6,2,420,.024,'warble');break;
    case 'courtyard':tone(s.start+.3,2.1,68,.027);break;
    case 'alert':tone(s.start+.12,.19,1150,.09);tone(s.start+.37,.19,920,.09);break;
    case 'door':thud(s.start+.14,.7);thud(s.start+1.16,.74);break;
    case 'choice':thud(s.start+.3,.23);thud(s.start+2.3,.18);break;
  }
}
thud(cursor,.9);
const outdir=resolve(root,'audio');mkdirSync(outdir,{recursive:true});
const buffer=Buffer.alloc(44+pcm.length*2),bytes=pcm.length*2;
buffer.write('RIFF',0);buffer.writeUInt32LE(bytes+36,4);buffer.write('WAVEfmt ',8);
buffer.writeUInt32LE(16,16);buffer.writeUInt16LE(1,20);buffer.writeUInt16LE(1,22);
buffer.writeUInt32LE(rate,24);buffer.writeUInt32LE(rate*2,28);
buffer.writeUInt16LE(2,32);buffer.writeUInt16LE(16,34);buffer.write('data',36);
buffer.writeUInt32LE(bytes,40);
for(let i=0;i<pcm.length;i++)buffer.writeInt16LE(Math.round(Math.max(-1,Math.min(1,pcm[i]))*32767),44+i*2);
writeFileSync(resolve(outdir,'foley.wav'),buffer);
const inputs=['-i',resolve(outdir,'foley.wav')];
const filters=['[0:a]volume=0.35[foley]'];
const voices=[];
for(let i=0;i<placements.length;i++){
  const l=placements[i];
  const path=resolve(outdir,'cuts',`${l.id}.wav`);
  if(!existsSync(path))throw Error(`Missing audio cut ${l.id}`);
  inputs.push('-i',path);
  const ms=Math.round(l.start*1000);
  const gain=l.mode==='thought'?.91:1.28;
  filters.push(`[${i+1}:a]volume=${gain},adelay=${ms}|${ms}[v${i}]`);
  voices.push(`[v${i}]`);
}
filters.push(`${voices.join('')}[foley]amix=inputs=${voices.length+1}:normalize=0:dropout_transition=0,alimiter=limit=0.91:level=0[mix]`);
const mix=resolve(outdir,'mix.wav');
const ff=spawnSync('ffmpeg',['-nostdin','-y','-hide_banner','-loglevel','error',
  ...inputs,'-filter_complex',filters.join(';'),'-map','[mix]','-t',String(end),
  '-ac','1','-ar','24000','-c:a','pcm_s16le',mix],{stdio:'inherit'});
if(ff.status!==0)throw Error(`Failed to mix actual voice cuts (${ff.status})`);
const manifest={schema:1,project:'Sem Amanhã EP001',width:720,height:1280,fps:30,duration:end,
  shots,source:'audio/original/{lucas,dante,clara}.wav',mixedAudio:'audio/mix.wav'};
writeFileSync(resolve(root,'production/timing.json'),JSON.stringify(manifest,null,2)+'\n');

// Measured per-word captions. The screenplay supplies spelling; the audio words supply time.
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');
function captionsFor(l){
  const original=JSON.parse(readFileSync(resolve(outdir,'original',`${l.character}.json`),'utf8'));
  const heard=original.words.filter(w=>w.end>=l.startInOriginal&&w.start<=l.endInOriginal);
  const official=l.text.split(/\s+/),chosen=official.map(normalize);
  const actual=heard.map(w=>normalize(w.word));
  // Find monotonically ordered exact anchors; use nearby measured words for ASR variants.
  const map=new Array(official.length).fill(null);let last=-1;
  for(let i=0;i<chosen.length;i++){
    const target=chosen[i],j=actual.findIndex((a,k)=>k>last&&a===target);
    if(j>=0){map[i]=j;last=j}
  }
  for(let i=0;i<map.length;i++){
    if(map[i]!==null)continue;
    const a=map.slice(0,i).reverse().find(x=>x!==null);
    const b=map.slice(i+1).find(x=>x!==null);
    map[i]=a===undefined?(b??0):Math.min(actual.length-1,a+(b===undefined?0:1));
  }
  const segments=[];
  for(let i=0;i<official.length;i+=3){
    const j=Math.min(official.length,i+3),indices=map.slice(i,j);
    // A misrecognized *first* word must not delay the opening caption:
    // anchor the initial group to the first measured word, not its first exact
    // lexical match (e.g. "Engraçado" transcribed as "Engraçada").
    const first=heard[i===0?0:Math.min(...indices)],last=heard[Math.max(...indices)];
    if(!first||!last)continue;
    const start=Math.max(l.start,l.start+first.start-l.startInOriginal);
    const finish=Math.min(l.start+l.measuredCutDuration,
      l.start+last.end-l.startInOriginal);
    if(finish-start<.09)continue;
    segments.push({start:+start.toFixed(3),duration:+(finish-start).toFixed(3),
      text:official.slice(i,j).join(' ')});
  }
  return segments;
}
const chunks=placements.flatMap(captionsFor);
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const variables=[
  {id:'alert',type:'string',label:'Texto do alerta',default:'Permaneçam abrigados. Não se aproximem de pessoas infectadas. Aguardem instruções.'},
  {id:'question',type:'string',label:'Pergunta final',default:'Você é Lucas. O que vai fazer?'},
  ...chunks.map((c,i)=>({id:`caption-${i+1}`,type:'string',label:`Legenda ${i+1}`,default:c.text}))
];
const title=shots.find(s=>s.name==='title'),alert=shots.find(s=>s.name==='alert'),
  choice=shots.find(s=>s.name==='choice');
const cards=`<div id="official-title" class="clip card" data-start="${title.start}" data-duration="${(title.end-title.start).toFixed(3)}" data-track-index="3">
<svg viewBox="0 0 340 175" aria-label="Sem Amanhã, minissérie interativa, episódio 01" role="img">
<g fill="none" stroke="#6e8b78" opacity=".18"><circle cx="170" cy="77" r="65" stroke-width="2"/><circle cx="170" cy="77" r="57" stroke-dasharray="2 8" stroke-width="3"/><path d="M170 30 V77 L210 104" stroke-width="3"/></g>
<text x="170" y="22" class="small" letter-spacing="5">MIOLONÁRIO APRESENTA</text>
<text x="170" y="69" class="sem" letter-spacing="9">SEM</text>
<text x="170" y="112" class="amanha">AMANHÃ</text>
<text x="170" y="126" class="small">(minissérie interativa)</text>
<path d="M55 136 H285" stroke="#a25246" stroke-width="2"/>
<text x="170" y="160" class="small" letter-spacing="4">EPISÓDIO 01</text></svg></div>
<div id="emergency" class="clip message" data-start="${alert.start}" data-duration="${(alert.end-alert.start).toFixed(3)}" data-track-index="3">
<div class="phone-alert"><strong>ALERTA DE EMERGÊNCIA</strong><p data-var-text="alert">Permaneçam abrigados. Não se aproximem de pessoas infectadas. Aguardem instruções.</p></div></div>
<div id="choice" class="clip choice" data-start="${choice.start}" data-duration="${(choice.end-choice.start).toFixed(3)}" data-track-index="3" data-hold>
<div class="choice-inner"><h1 data-var-text="question">Você é Lucas.<br>O que vai fazer?</h1>
<p><b>A</b> Permanecer na universidade e aguardar o resgate.</p>
<p><b>B</b> Tentar escapar antes que os infectados invadam a sala.</p>
<small>Comente A ou B. O destino dos três está nas suas mãos.</small></div></div>
<div id="cut-black" class="clip black" data-start="${cursor}" data-duration=".6" data-track-index="4"></div>`;
const captions=`<div id="captions" class="clip captions" data-start="0" data-duration="${end}" data-track-kind="captions" data-track-index="5">
${chunks.map((c,i)=>`<div id="cap-${String(i+1).padStart(3,'0')}" class="clip caption" data-start="${c.start}" data-duration="${c.duration}"><span data-var-text="caption-${i+1}">${safe(c.text)}</span></div>`).join('\n')}
</div>`;
const html=`<!doctype html>
<html lang="pt-BR" data-composition-variables='${JSON.stringify(variables).replaceAll("'","&#39;")}'><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sem Amanhã · Episódio 01</title>
<style>
*{box-sizing:border-box}html,body{margin:0;background:#1a2423;width:100%;height:100%;font-family:Inter,Arial,sans-serif}
#root{position:relative;width:720px;height:1280px;overflow:hidden;background:#17221f;color:#eef0e9}
#world{position:absolute;inset:0;width:720px;height:1280px;display:block}
.clip{position:absolute}.card,.choice,.message,.black{inset:0}
.card{background:#111816;display:grid;place-items:center;z-index:3}
.card svg{width:630px;height:auto;max-width:85%;display:block;text-anchor:middle;fill:#aab3a9}
.card .sem{font-size:29px;fill:#d9dfd6;font-weight:900}
.card .amanha{font-size:47px;fill:#e5eadf;font-weight:900}
.card .small{font-size:11px}
.message{z-index:3;display:grid;align-items:center;justify-items:center;background:#17221f89}
.phone-alert{width:420px;padding:26px 24px;background:#e7e9e0;color:#1e2523;border-left:8px solid #a25246;box-shadow:0 12px 40px #09120e8c}
.phone-alert strong{display:block;font-size:20px;letter-spacing:.07em}.phone-alert p{max-width:325px;font-size:22px;line-height:1.34;margin:18px 0 0}
.choice{z-index:3;background:linear-gradient(0deg,#111a17f5 14%,#131e1dcc 57%,#18221e40);display:grid;align-items:end}
.choice-inner{padding:0 170px 550px}.choice h1{font-size:34px;line-height:1.1;margin:0 0 24px}
.choice p{font-size:20px;line-height:1.25;background:#273630;border:1px solid #71857a;margin:12px 0;padding:14px}
.choice p b{color:#fff;padding-right:12px}.choice small{display:block;font-size:20px;line-height:1.3;margin-top:18px}
.black{z-index:6;background:#0b1110}.captions{z-index:5;inset:0;pointer-events:none}
.caption{left:175px;right:175px;bottom:570px;text-align:center;color:#fff;font-weight:800;font-size:29px;line-height:1.25;text-shadow:0 3px 9px #08120e,0 0 3px #08120e}
.caption span{background:#121c19bc;padding:4px 12px;box-decoration-break:clone}
</style></head>
<body><div id="root" data-composition-id="ep001" data-start="0" data-duration="${end}" data-width="720" data-height="1280" data-fps="30">
<canvas id="world" class="clip" data-start="0" data-duration="${end}" width="720" height="1280" data-layout-allow-overflow></canvas>
${cards}
${captions}
<audio id="ep001-mix" class="clip" src="audio/mix.wav" data-start="0" data-duration="${end}" data-track-index="0" data-volume="1"></audio>
</div>
<script>window.__EP001_SHOTS=${JSON.stringify(shots.map(({name,world,start,end,dialogue})=>({name,world,start,end,dialogue:dialogue.map(({character,start,measuredCutDuration})=>({character,start,end:start+measuredCutDuration}))})))};
window.__timelines=window.__timelines||{};</script>
<script src="assets/runtime/gsap.min.js"></script>
<script>const epTl=gsap.timeline({paused:true});window.__timelines.ep001=epTl;</script>
<script type="module" src="production/episode-world.mjs"></script>
</body></html>`;
writeFileSync(resolve(root,'index.html'),html);
console.log(JSON.stringify({duration:end,shots:shots.map(s=>[s.name,s.start,s.end]),
  words:chunks.length,audio:mix,html:resolve(root,'index.html')},null,2));
