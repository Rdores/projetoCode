import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { esc } from './art.mjs';
import { firstAct } from './first-act.mjs';
import { secondAct } from './second-act.mjs';
import { thirdAct } from './third-act.mjs';
import { classroom, classroomDuration } from './classroom.mjs';
import { rigSheet } from './rigs.mjs';

const file = (name) => fileURLToPath(new URL(`../${name}`, import.meta.url));
const read = (name) => readFileSync(file(name), 'utf8');
const write = (name, content) => writeFileSync(file(name), `${content.trim()}\n`);
const fps = 30;
const seconds = (value) => Number(value.toFixed(7));
const frames = (value) => seconds(value / fps);
const narration = JSON.parse(read('audio/narracao.words.json'));
const ending = JSON.parse(read('audio/encerramento.words.json'));
const endingFrame = Math.ceil(narration.duration * fps) + 3;
const totalFrame = endingFrame + classroomDuration;
const duration = frames(totalFrame);
const timeline = [...firstAct, ...secondAct, ...thirdAct, { ...classroom, frame: endingFrame }];

const style = `
  @font-face { font-family: "Manrope Episode"; src: url("assets/fonts/manrope.woff2") format("woff2"); font-weight: 400 800; }
  @font-face { font-family: "Space Episode"; src: url("assets/fonts/space-grotesk.woff2") format("woff2"); font-weight: 400 700; }
  *, *::after, *::before { box-sizing: border-box; }
  html, body { margin: 0; width: 720px; height: 1280px; overflow: hidden; background: #172e32; }
  #stage { position: relative; width: 720px; height: 1280px; overflow: hidden; }
  .clip { position: absolute; }
  .episode-scene, .scene-svg { width: 720px; height: 1280px; overflow: hidden; display: block; }
  .scene-svg text { font-family: "Space Episode", sans-serif; font-weight: 700; letter-spacing: -0.028em; font-variant-numeric: tabular-nums; }
  .scene-svg text.body { font-family: "Manrope Episode", sans-serif; font-weight: 800; letter-spacing: -.01em; }
  .scene-svg text.label { letter-spacing: .035em; transform: translate(3px, 22px); }
  .caption-group { left: 80px; top: 782px; width: 440px; max-width: 440px; text-align: center; white-space: nowrap; }
  .caption-copy { display: inline-flex; align-items: center; gap: .30em; min-height: 51px; background: #172e32; color: #fff2d5;
    padding: 5px 14px 7px; border-radius: 8px; font: 800 32px/1.15 "Manrope Episode", sans-serif; }
  .spoken { display: inline-block; }
  audio { display: none; }
`;

function pcm(name) {
  const wav = readFileSync(file(`audio/${name}.wav`));
  let rate;
  for (let offset = 12; offset + 8 < wav.length;) {
    const size = wav.readUInt32LE(offset + 4);
    const id = wav.toString('ascii', offset, offset + 4);
    if (id === 'fmt ') {
      if (wav.readUInt16LE(offset + 8) !== 1 || wav.readUInt16LE(offset + 10) !== 1
        || wav.readUInt16LE(offset + 22) !== 16) throw new Error('Esperado WAV mono PCM16.');
      rate = wav.readUInt32LE(offset + 12);
    }
    if (id === 'data' && rate) return { samples: wav.subarray(offset + 8, offset + 8 + size), rate };
    offset += 8 + size + (size % 2);
  }
  throw new Error(`Sem amostras em ${name}.wav`);
}

// Infer open/closed from the approved WAV, approximate three shapes within each timed word.
function visemes() {
  const { samples, rate } = pcm('encerramento');
  if (Math.abs(samples.length / (2 * rate) - ending.duration) > .001) throw new Error('Duração do encerramento mudou.');
  const cues = [];
  let last = 'rest';
  for (let frame = 0; frame < Math.ceil(ending.duration * fps); frame++) {
    const t = frame / fps;
    const word = ending.words.find(({ start, end }) => start <= t && t < end);
    const from = Math.max(0, Math.floor((t - .013) * rate));
    const to = Math.min(samples.length / 2, Math.ceil((t + .017) * rate));
    let energy = 0;
    for (let i = from; i < to; i++) energy += (samples.readInt16LE(i * 2) / 32768) ** 2;
    const rms = Math.sqrt(energy / Math.max(to - from, 1));
    let next = 'rest';
    if (word && rms > .019) {
      const spelling = word.word.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
      const vowels = spelling.match(/[aeiou]/g) ?? ['a'];
      const vowel = vowels[Math.min(vowels.length - 1, Math.floor(vowels.length * (t - word.start) / (word.end - word.start)))];
      next = 'ou'.includes(vowel) ? 'round' : ('ei'.includes(vowel) ? 'wide' : 'open');
    }
    if (next !== last) {
      cues.push([frames(frame), next]);
      last = next;
    }
  }
  return cues;
}

function sceneFile(scene, length) {
  const mouthCues = scene.id === classroom.id ? `,\n      ${JSON.stringify(visemes())}` : '';
  return `<template>
  <div class="episode-scene" data-composition-id="${scene.id}" data-width="720" data-height="1280" data-duration="${length}">
    <svg class="scene-svg" data-scene-svg="${scene.id}" viewBox="0 0 720 1280" width="720" height="1280" aria-hidden="true">
      ${scene.art}
    </svg>
    <script>
      window.mountMiolonarioScene("${scene.id}", [
        ${scene.moves.map((move) => JSON.stringify(move)).join(',\n        ')}
      ], ${length}${mouthCues});
    </script>
  </div>
</template>`;
}

const timestamp = (str) => str.split(/[:,]/).reduce((value, n, i) => (i === 3 ? value + Number(n) / 1000 : value * 60 + Number(n)), 0);
function captionWords(name, transcript) {
  const srt = read(`audio/${name}.srt`).trim().split(/\r?\n\r?\n/);
  const json = JSON.parse(read(`audio/${name}.json`));
  const wav = pcm(name);
  if (Math.abs(wav.samples.length / (2 * wav.rate) - json.duration) > .001 || json.duration !== transcript.duration) {
    throw new Error(`Tempos inconsistentes em ${name}`);
  }
  return srt.flatMap((block) => {
    const [, range] = block.split(/\r?\n/);
    const [start, end] = range.split(' --> ').map(timestamp);
    const words = transcript.words.filter((word) => word.end > start + .06 && word.start < end - .02)
      .map((word) => ({ ...word, word: word.word.trim() }));
    for (let i = 0; i < words.length; i++) {
      const item = words[i];
      switch (item.word) {
        case 'Banco': item.word = 'banco'; break;
        case 'usar': item.word = 'os'; break;
        case 'tem': if (item.start === 41.42) item.word = 'tenha'; break;
        case '92':
          item.word = '92%';
          item.end = words[i + 1].end;
          words.splice(i + 1, 1);
          break;
        case 'recém':
          item.word = 'recém-nascidos!';
          item.end = words[i + 1].end;
          words.splice(i + 1, 1);
          break;
        case 'distribuiu': {
          const bridge = item.start + (item.end - item.start) * .82;
          words.splice(i, 1, { word: 'distribuir', start: item.start, end: bridge }, { word: 'o', start: bridge, end: item.end });
          break;
        }
        case 'miolonário.': item.word = 'Miolonário!'; break;
      }
    }
    const groups = [];
    let chunk = [];
    for (const word of words) {
      const last = chunk.at(-1);
      if (last && (chunk.length === 3 || last.end + .19 < word.start || /[.!?]$/.test(last.word)
        || [...chunk, word].map((entry) => entry.word).join(' ').length > 26)) {
        groups.push(chunk);
        chunk = [];
      }
      chunk.push(word);
    }
    if (chunk.length) groups.push(chunk);
    if (groups.length > 1 && groups.at(-1).length === 1 && groups.at(-2).length === 3
      && groups.at(-2).at(-1).end + .16 >= groups.at(-1)[0].start) {
      groups.at(-1).unshift(groups.at(-2).pop());
    }
    return groups;
  });
}

function captions() {
  const groups = [
    ...captionWords('narracao', narration),
    ...captionWords('encerramento', ending).map((group) => group.map((word) => ({
      ...word, start: word.start + frames(endingFrame), end: word.end + frames(endingFrame),
    }))),
  ];
  return `<template>
  <div id="legendas" data-composition-id="legendas" data-width="720" data-height="1280" data-duration="${duration}">
    ${groups.map((words, i) => {
      const start = words[0].start;
      const end = words.at(-1).end;
      return `<div id="legenda-${i + 1}" class="caption-group clip" data-start="${seconds(start)}" data-duration="${seconds(end - start)}"><div class="caption-copy">${words.map((word) =>
        `<span class="spoken" data-on="${seconds(word.start)}" data-off="${seconds(word.end)}">${esc(word.word)}</span>`).join('')}</div></div>`;
    }).join('\n    ')}
    <script>window.mountMiolonarioCaptions(${duration});</script>
  </div>
</template>`;
}

const sfx = [
  ['passagem-das-fichas', 'whoosh', 2.13, .55, .15], ['fichas-chegam', 'cash', 3.65, .65, .11],
  ['orbita', 'whoosh', 4.80, .55, .11], ['maquete-entra', 'impact', 10.41, .70, .12],
  ['torre-assenta', 'pop', 11.48, .16, .12], ['inventario', 'click', 12.07, .09, .16],
  ['amostra', 'pop', 21.37, .16, .13], ['multidao', 'whoosh', 24.40, .55, .12],
  ['fracionar', 'click', 31.81, .09, .18], ['resultado', 'cash', 33.06, .65, .14],
  ['bebe', 'pop', 35.96, .16, .20], ['bloqueio', 'impact', 37.96, .70, .21],
  ['casa-valor', 'click', 42.60, .09, .15], ['celular', 'whoosh', 43.65, .55, .12],
  ['saldo', 'pop', 44.56, .16, .14], ['liquidez', 'click', 50.26, .09, .10],
  ['imovel', 'click', 57.19, .09, .12], ['empresa', 'click', 58.07, .09, .12],
  ['aplicacoes', 'click', 59.05, .09, .12], ['placa-1', 'pop', 66.21, .16, .11],
  ['placa-2', 'pop', 66.67, .16, .11], ['placa-3', 'pop', 67.14, .16, .12],
  ['pressao-nos-precos', 'impact', 69.12, .70, .15], ['transferencia', 'whoosh', 73.71, .55, .13],
  ['abrir-porta', 'whoosh', 76.84, .55, .13], ['cesta', 'pop', 78.94, .16, .12],
  ['livro', 'click', 81.80, .09, .13], ['caminhos', 'whoosh', 85.90, .55, .12],
  ['loja', 'pop', 90.70, .16, .14], ['ganho', 'cash', 97.52, .65, .10],
  ['perda', 'impact', 99.92, .70, .11], ['recibos', 'click', 108.44, .09, .14],
  ['ponte-pilar-1', 'impact', 116.94, .70, .12], ['ponte-pilar-2', 'pop', 117.22, .16, .14],
  ['ponte-pilar-3', 'pop', 117.50, .16, .14], ['ultimo-disco', 'cash', 121.20, .65, .10],
  ['aproximacao', 'whoosh', frames(endingFrame) + 3.80, .55, .13],
  ['escrita-1', 'giz', frames(endingFrame) + 4.56, 1.1, .09],
  ['escrita-2', 'giz', frames(endingFrame) + 5.62, 1.1, .09],
];

const audio = (id, src, start, length, gain, lane) =>
  `<audio id="${id}" src="${src}" data-start="${seconds(start)}" data-duration="${length}" data-volume="${gain}" data-track-index="${lane}" preload="metadata"></audio>`;
const laneEnds = [];
const soundTracks = sfx.map(([id, effect, start, length, gain]) => {
  const freeLane = laneEnds.findIndex((end) => end <= start);
  const lane = freeLane === -1 ? laneEnds.length : freeLane;
  laneEnds[lane] = start + length;
  return audio(`sfx-${id}`, `assets/sfx/${effect}.wav`, start, length, gain, 4 + lane);
});

mkdirSync(file('compositions'), { recursive: true });
mkdirSync(file('.hyperframes/artifacts'), { recursive: true });
write('.hyperframes/artifacts/model-sheet.html', `<!doctype html>
  <style>html,body{margin:0;overflow:hidden} svg{display:block} text{font:700 27px sans-serif}</style>
  <svg width="1400" height="890" xmlns="http://www.w3.org/2000/svg">${rigSheet()}</svg>`);
const mounts = timeline.map((scene, i) => {
  const length = frames((timeline[i + 1]?.frame ?? totalFrame) - scene.frame);
  write(`compositions/${scene.id}.html`, sceneFile(scene, length));
  return `    <div id="plano-${scene.id}" class="clip" data-composition-id="${scene.id}" data-composition-src="compositions/${scene.id}.html" data-start="${frames(scene.frame)}" data-duration="${length}" data-track-index="0" data-track-kind="graphics" style="inset:0"></div>`;
});
write('compositions/legendas.html', captions());
write('index.html', `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=720, initial-scale=1">
  <title>Miolonário 001 · E se toda a riqueza do mundo fosse dividida igualmente?</title>
  <script src="assets/vendor/gsap.min.js"></script>
  <script src="assets/motion.js"></script>
  <style>${style}</style>
</head>
<body>
  <main id="stage" data-composition-id="riqueza-mundial" data-start="0" data-width="720" data-height="1280" data-fps="30" data-duration="${duration}">
${mounts.join('\n')}
    <div id="faixa-legendas" class="clip" data-composition-id="legendas" data-composition-src="compositions/legendas.html" data-start="0" data-duration="${duration}" data-track-index="1" data-track-kind="captions" style="inset:0;z-index:2"></div>
    ${audio('narracao', 'audio/narracao.wav', 0, narration.duration, 1, 2)}
    ${audio('voz-encerramento', 'audio/encerramento.wav', frames(endingFrame), ending.duration, .82, 2)}
    ${audio('trilha-autoral', 'assets/score.mp3', 0, 133, 1, 3)}
    ${soundTracks.join('\n    ')}
    <script>window.__timelines["riqueza-mundial"] = gsap.timeline({paused:true});</script>
  </main>
</body>
</html>`);
