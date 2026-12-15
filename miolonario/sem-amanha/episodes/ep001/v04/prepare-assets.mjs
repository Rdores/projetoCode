// Run from this directory. Copies versioned series resources into the
// standalone HyperFrames project without requiring network or loose paths.
import {copyFileSync,mkdirSync} from 'node:fs';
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
console.log('V04 project-local runtime, GSAP, and Quaternius rigs prepared');
