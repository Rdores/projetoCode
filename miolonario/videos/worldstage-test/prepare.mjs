import { copyFile, mkdir, readFile, writeFile, access } from 'node:fs/promises';

const runtime = new URL('./assets/runtime/', import.meta.url);
await mkdir(runtime, { recursive: true });

const svg = await readFile(new URL('../../personagens/miolonario/miolonario-rig.svg', import.meta.url), 'utf8');
await writeFile(new URL('character.mjs', runtime), `export default ${JSON.stringify(svg)};\n`);
await copyFile(new URL('../../../node_modules/gsap/dist/gsap.min.js', import.meta.url), new URL('gsap.min.js', runtime));

// Same Three.js release as the repository's orbiting-cards component.
for (const name of ['build/three.module.js', 'build/three.core.js', 'LICENSE']) {
  const destination = new URL(name.split('/').at(-1), runtime);
  if (await access(destination).then(() => true, () => false)) continue;
  const response = await fetch(`https://cdn.jsdelivr.net/npm/three@0.184.0/${name}`);
  if (!response.ok) throw new Error(`Three.js: ${name} (${response.status})`);
  await writeFile(destination, new Uint8Array(await response.arrayBuffer()));
}
