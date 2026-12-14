import { access, copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createScore } from './score.mjs';

const project = new URL('./', import.meta.url);
const runtime = new URL('assets/runtime/', project);
const timing = JSON.parse(await readFile(new URL('assets/cenas.json', project)));
const duration = (timing.durationFrames / timing.fps).toFixed(6);
const audio = JSON.parse(await readFile(new URL('assets/voz.json', project)));
await mkdir(runtime, { recursive: true });
if (!await access(new URL('../worldstage-test/assets/runtime/three.module.js', project)).then(()=>true,()=>false)) {
  execFileSync(process.execPath,[fileURLToPath(new URL('../worldstage-test/prepare.mjs', project))],{stdio:'inherit'});
}
for (const file of ['gsap.min.js', 'three.module.js', 'three.core.js', 'LICENSE']) {
  await copyFile(new URL(`../worldstage-test/assets/runtime/${file}`, project), new URL(file, runtime));
}
await copyFile(new URL('../worldstage-test/svg-billboard.mjs', project), new URL('svg-billboard.mjs', project));
const svg = await readFile(new URL('newton.svg', project), 'utf8');
await writeFile(new URL('project-data.mjs', runtime), `export const svg = ${JSON.stringify(svg)};
export const timing = ${JSON.stringify(timing)};
export const words = ${JSON.stringify(audio.words)};
`);

const template = await readFile(new URL('composition.html.in', project), 'utf8');
await writeFile(new URL('index.html', project), template
  .replaceAll('{{duration}}', duration)
  .replaceAll('{{voice-duration}}', audio.duration));
await writeFile(new URL('assets/trilha.wav', project), createScore(Number(duration), timing, audio.words));
