import { access,copyFile,mkdir,readFile,writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createScore } from './score.mjs';
const P=new URL('./',import.meta.url);
const source=new URL('../isaac-newton/',P);
const dest=new URL('assets/runtime/',P);
await mkdir(dest,{recursive:true});
for(const file of ['three.module.js','three.core.js','gsap.min.js','LICENSE']){
  await copyFile(new URL('assets/runtime/'+file,source),new URL(file,dest));
}
await copyFile(new URL('svg-billboard.mjs',source),new URL('svg-billboard.mjs',P));
const scenes=JSON.parse(await readFile(new URL('assets/cenas.json',P)));
const audio=JSON.parse(await readFile(new URL('assets/voz.json',P)));
const svg=await readFile(new URL('personagem.svg',P),'utf8');
await writeFile(new URL('project-data.mjs',dest),
  `export const svg=${JSON.stringify(svg)};\nexport const timing=${JSON.stringify(scenes)};\nexport const words=${JSON.stringify(audio.words)};\n`);
const template=await readFile(new URL('composition.html.in',P),'utf8');
await writeFile(new URL('index.html',P),template.replaceAll('{{duration}}',String(scenes.duration))
  .replaceAll('{{voice-duration}}',String(audio.duration)));
await writeFile(new URL('assets/trilha.wav',P),createScore(scenes.duration,scenes));
console.log(`Skincare pronto: ${scenes.duration.toFixed(2)}s ${scenes.scenes.length} cenas`);
