import {copyFile,mkdir,readFile,writeFile} from 'node:fs/promises';
import {createScore} from './score.mjs';
const project=new URL('./',import.meta.url), runtime=new URL('assets/runtime/',project);
const audio=JSON.parse(await readFile(new URL('voz.json',project)));
const script=await readFile(new URL('roteiro.txt',project),'utf8');
const lines=script.trim().split('\n');
const clean=s=>s.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const heard=audio.words;
let cursor=0;
const cues=lines.map((line,lineIndex)=>{
  const target=clean(line).split(' ');
  const first=target.slice(0,Math.min(3,target.length));
  let i=heard.findIndex((word,n)=>n>=cursor && first.every((token,j)=>clean(heard[n+j]?.word||'')===token));
  if(i<0) {
    const candidates=heard.map((word,n)=>n).filter(n=>n>=cursor&&n<cursor+22);
    const score=n=>target.slice(0,5).reduce((sum,token,j)=>{
      const got=clean(heard[n+j]?.word||'');
      return sum+(token===got?3:token.slice(0,4)===got.slice(0,4)?1.5:0);
    },0)-(n-cursor)*.065;
    i=candidates.sort((a,b)=>score(b)-score(a))[0];
    if(score(i)<2 && lineIndex!==0) throw new Error(`Não alinhou: ${line}`);
  }
  if(i<0) throw new Error(`Não alinhou: ${line}`);
  cursor=i+Math.max(1,Math.min(target.length-1,3));
  return {line,start:heard[i].start};
});
const duration=Math.ceil((audio.duration+.53)*30)/30;
const data={fps:30,width:720,height:1280,duration,cues,words:heard};
await mkdir(runtime,{recursive:true});
const base=new URL('../isaac-newton/',project);
for(const file of ['gsap.min.js','three.module.js','three.core.js','LICENSE'])
  await copyFile(new URL(`assets/runtime/${file}`,base),new URL(file,runtime));
await copyFile(new URL('svg-billboard.mjs',base),new URL('svg-billboard.mjs',project));
const svg=await readFile(new URL('corredor.svg',project),'utf8');
await writeFile(new URL('project-data.mjs',runtime),`export const svg=${JSON.stringify(svg)};\nexport const timing=${JSON.stringify(data)};\n`);
const template=await readFile(new URL('composition.html.in',project),'utf8');
await writeFile(new URL('index.html',project),template.replaceAll('{{duration}}',String(duration)).replaceAll('{{voice-duration}}',String(audio.duration)));
await writeFile(new URL('trilha.wav',project),createScore(duration,cues));
await writeFile(new URL('cues.json',project),JSON.stringify(data,null,2)+'\n');
console.log(`Episódio ${duration}s (${cues.length} falas).`);
