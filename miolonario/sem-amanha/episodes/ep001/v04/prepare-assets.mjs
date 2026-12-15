// Run from this directory. Copies versioned series resources into the
// standalone HyperFrames project without requiring network or loose paths.
import {copyFileSync,existsSync,mkdirSync,readFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url));
const series=resolve(here,'../../..');
const episode=resolve(here,'..');
const out=resolve(here,'assets');mkdirSync(out,{recursive:true});
for(const [source,target] of [
  ['library/pov-chase-rig/runtime.mjs','runtime.mjs'],
  ['library/characters/clara/rig-v1/model.glb','clara.glb'],
  ['library/characters/lucas/rig-v1/model.glb','lucas.glb']
])copyFileSync(resolve(series,source),resolve(out,target));
copyFileSync(resolve(episode,'assets/runtime/gsap.min.js'),resolve(out,'gsap.min.js'));
const voices=resolve(out,'voice');mkdirSync(voices,{recursive:true});
const cuts=JSON.parse(readFileSync(resolve(episode,'production/v04-measured-cuts.json'),'utf8'));
for(const cut of cuts.cuts){
  const source=resolve(episode,cut.path),target=resolve(voices,`${cut.id}.wav`);
  if(existsSync(source))copyFileSync(source,target);
  else if(!existsSync(target))throw new Error(`Missing measured voice cut: ${cut.id}`);
}
const effects=resolve(out,'sfx');mkdirSync(effects,{recursive:true});
for(const id of ['impacto-transicao','sinal-escolar','vibracao-celular',
  'porta-fechar','pancada-porta','toque-tela','alarme-celular']){
  copyFileSync(resolve(series,`library/audio/wav/${id}.wav`),resolve(effects,`${id}.wav`));
}
console.log('V04 runtime, rigs, and 20 private measured voice cuts prepared (not audition-approved)');
