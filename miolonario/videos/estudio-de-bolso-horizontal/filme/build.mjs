import { access, cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { execFile } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { mixTracks } from './mix.mjs';

const exec = promisify(execFile);
const partial = process.argv.includes('--partial');
const directory = pathToFileURL(resolve(process.argv[2]) + '/');
const project = new URL(partial ? './amostra/' : './projeto/', directory);
const assets = new URL('./assets/', project);
const data = JSON.parse(await readFile(new URL(partial ? './amostra.json' : './montagem.json', directory)));
if (data.partial !== partial || (!partial && data.scenes.length !== 13)) {
  throw new Error('A montagem final precisa das 13 cenas narradas.');
}
await mkdir(assets, { recursive: true });
const source = new URL('../../../../out/isaac-newton-com-encerramento.mp4', import.meta.url);
const proof = data.scenes[0];
const clips = [
  { id: 'newton-pomar', start: 0, end: 74 / 30, from: 67.5 },
  { id: 'newton-orbita', start: 74 / 30, end: Math.min(162 / 30, proof.duration), from: 84 }
];
data.newton = clips;

async function encode(file, args) {
  await exec('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args, file.pathname]);
}

for (const clip of clips) {
  const destination = new URL(`${clip.id}.mp4`, assets);
  if (!(await access(destination).then(() => true, () => false))) {
    await encode(destination, ['-ss', String(clip.from), '-i', source.pathname, '-t',
      String(clip.end - clip.start), '-an', '-vf', 'scale=360:640', '-r', '30',
      '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']);
  }
}
await encode(new URL('newton-congelado.jpg', assets), ['-ss',
  String(clips[1].from + clips[1].end - clips[1].start - 1 / 30), '-i',
  source.pathname, '-vf', 'scale=360:640', '-frames:v', '1', '-q:v', '2']);

const runtime = new URL('../assets/runtime/vendor/', import.meta.url);
await cp(runtime, new URL('./assets/runtime/vendor/', project), { recursive: true });
await cp(new URL('../world.mjs', import.meta.url), new URL('world.mjs', project));
for (const module of await readdir(new URL('.', import.meta.url))) {
  if (['build.mjs', 'mix.mjs', 'voz.mjs'].includes(module) || !module.endsWith('.mjs')) continue;
  await cp(new URL(module, import.meta.url), new URL(module, project));
}
await mixTracks(data, assets);

const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <title>Criei vídeos com IA usando um celular fraco. (DE GRAÇA)</title>
  <script src="assets/runtime/vendor/gsap.min.js"></script>
  <style>
    body { margin: 0; background: #fff; }
    main { position: relative; width: 1280px; height: 720px; overflow: hidden; background: #fff; }
    canvas, video { position: absolute; display: block; }
    canvas { inset: 0; }
    video { left: 831px; top: 123px; width: 270px; height: 480px; object-fit: contain; }
    #nokia-3d { z-index: 1; }
    #visual { z-index: 2; }
  </style>
</head>
<body>
<main data-composition-id="estudio-de-bolso-filme" data-start="0" data-duration="${data.duration}"
      data-fps="30" data-width="1280" data-height="720">
${clips.map((clip) => `  <video id="${clip.id}" class="clip" muted src="assets/${clip.id}.mp4"
         data-start="${clip.start}" data-duration="${clip.end - clip.start}" data-track-kind="video" data-track-index="1"></video>`).join('\n')}
  <canvas id="nokia-3d" class="clip" width="1280" height="720" data-start="0" data-duration="${data.duration}"
      data-track-index="2" data-track-kind="graphics" aria-label="Cenário tridimensional do Nokia"></canvas>
  <canvas id="visual" class="clip" width="1280" height="720" data-start="0" data-duration="${data.duration}"
      data-track-index="3" data-track-kind="graphics" aria-label="Motion design de Estúdio de Bolso"></canvas>
  <img id="newton-congelado" src="assets/newton-congelado.jpg" hidden alt="">
${['locucao', 'trilha', 'efeitos'].map((track, i) =>
    `  <audio id="${track}" src="assets/${track}.wav" data-start="0" data-duration="${data.duration}" data-track-index="${i + 4}"></audio>`).join('\n')}
</main>
<script id="montagem" type="application/json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>
<script type="module" src="filme.mjs"></script>
</body>
</html>
`;
await writeFile(new URL('index.html', project), html);
await writeFile(new URL('hyperframes.json', project), JSON.stringify({ name: 'Estúdio de Bolso', entry: 'index.html' }) + '\n');
console.log(project.pathname);
console.table(data.scenes.map(({ id, start, duration }) => ({ id, start, duration })));
