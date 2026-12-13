// Run from any directory. Shared media is copied into the standalone render folder.
import {mkdirSync, readFileSync, writeFileSync, cpSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {shots} from './shots.mjs';
import {expression} from '../../engine/body-motion.mjs';

const here=fileURLToPath(new URL('.',import.meta.url));
const original=join(here,'../001-riqueza-mundial'), opening=join(here,'../001-abertura-v2');
const dest=join(here,'project');
mkdirSync(join(dest,'compositions'),{recursive:true});
const read=(dir,name)=>readFileSync(join(dir,name),'utf8');
const save=(name,content)=>writeFileSync(join(dest,name),content);
const copy=(dir,name,target=name)=>cpSync(join(dir,name),join(dest,target),{recursive:true});
copy(original,'assets'); copy(original,'audio');
copy(opening,'assets/pergunta.wav','assets/sfx/pergunta.wav');
copy(original,'compositions/legendas.html'); copy(original,'compositions/encerramento-miolonario.html');
const old=read(original,'index.html'), v2=read(opening,'index.html');
const closing=Number(old.match(/id="voz-encerramento"[^>]+data-start="([^"]+)/)[1]);
const duration=Number(old.match(/<main[^>]+data-duration="([^"]+)/)[1]);
const hosts=[];
const mount=(id,start,end,track=0)=>hosts.push(`<div class="clip" id="host-${id}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${start}" data-duration="${+(end-start).toFixed(7)}" data-track-index="${track}" data-track-kind="graphics" style="inset:0;z-index:${track}"></div>`);
for(const [id,start,end,track] of [['rua',0,4.66,0],['carteira',4.66,7.06,0],['virada',4.44,5.01,1],['casa',7.06,10.5,0]]){
  save(`compositions/${id}.html`,read(opening,`compositions/${id}.html`).replaceAll('2.94','3.44'));
  mount(id,start,end,track);
}
// Replace only the experimental crossing. The feet keep the approved contact pose.
const surprise=expression('surprise',.46);
const acting=`turn('walker','head',0,${surprise.brow/2},7.76,.42);
    look('walker',[0,0],[2,-1],7.72,.32);
    turn('walker','fore',0,-34,8.10,.52);
    reaction('walker',8.64,4,true); blink('walker',9.48);
    turn('walker','fore',-34,-12,9.72,.48);`;
save('opening.js',read(opening,'motion.js').replace(/const walker = node[\s\S]*?turn\('walker', 'head'.*?;/,acting));
for(const [i,shot] of shots.entries()){
  const {id,start,art,moves}=shot;
  const end=shots[i+1]?.start??closing, len=+(end-start).toFixed(7);
  save(`compositions/${id}.html`,`<template><div data-composition-id="${id}" data-width="720" data-height="1280" data-duration="${len}"><svg class="scene-svg" data-scene-svg="${id}" width="720" height="1280" viewBox="0 0 720 1280">${art}</svg><script>window.mountMiolonarioScene("${id}",${JSON.stringify(moves)},${len});</script></div></template>`);
  mount(id,start,end);
}
mount('encerramento-miolonario',closing,duration);
const openingSounds=[...v2.matchAll(/<audio[^>]+><\/audio>/g)].map(x=>x[0]).filter(x=>!x.includes('narracao')&&!x.includes('passo')).map(x=>x.replace('src="assets/','src="assets/sfx/'));
const sounds=[...old.matchAll(/<audio[^>]+><\/audio>/g)].map(x=>x[0]).filter(x=>!x.includes('id="sfx-')||+x.match(/data-start="([^"]+)/)[1]>=10.5);
const style=v2.match(/<style>([\s\S]*?)<\/style>/)[1].replace('assets/space','assets/fonts/space');
save('index.html',old.replace(/    <div id="plano-[\s\S]*?(?=    <div id="faixa-legendas")/,hosts.join('\n')+'\n')
  .replace(/    <audio[\s\S]*?(?=    <script>window.__timelines)/,[...openingSounds,...sounds].join('\n')+'\n')
  .replace('</head>',`${v2.match(/<script id="shot-geometry"[\s\S]*?<\/script>/)[0]}<script src="opening.js"></script><style>${style}
  .caption-group{inset:auto;left:72px;top:1058px;width:576px;max-width:576px}.caption-copy{font-size:30px}
  </style></head>`));
