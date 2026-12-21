// Freeze the runtime, meshes and scene sources needed by the next production.
import {readFileSync, readdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const sum=file=>createHash('sha256').update(readFileSync(file)).digest('hex');
const list=['index.html','production/prepare.mjs','production/last-scene.mjs','production/last-state.json','production/last-frame.png','../../library/pov-chase-rig/runtime.mjs','../../library/pov-chase-rig/LICENSE-THREE.txt','../../library/characters/clara/rig-v1/model.glb','../../library/characters/lucas/rig-v1/model.glb','../../../../node_modules/gsap/dist/gsap.min.js','audio/mix.wav',...['scenes','scenes/v04'].flatMap(dir=>readdirSync(dir).filter(f=>f.endsWith('.mjs')).sort().map(f=>dir+'/'+f))];
const hashes=Object.fromEntries(list.map(f=>[f,sum(f)])),path='production/dependencies.json';
if(process.argv.includes('--write'))writeFileSync(path,JSON.stringify(hashes,null,2));
else{const manifest=JSON.parse(readFileSync(path));for(const [file,h] of Object.entries(manifest))if(hashes[file]!==h)throw Error('Changed dependency: '+file);console.log(list.length+' dependencies verified')}
