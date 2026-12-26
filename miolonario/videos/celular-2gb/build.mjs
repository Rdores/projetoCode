import { readFileSync, writeFileSync } from 'node:fs';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const write = (name, content) => writeFileSync(new URL(name, import.meta.url), content);
const { duration: voice, words } = JSON.parse(read('assets/voz.json'));
const lines = read('roteiro.txt').trim().split(/\n\s*\n/);
const duration = +(voice + 0.5).toFixed(6);
const esc = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const norm = text => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]/g, '');

// Use the approved copy for display and the measured transcription for timing.
const approved = lines.flatMap((line, paragraph) => line.split(/\s+/).map(text => ({ text, paragraph })));
const transcript = words.map(w => ({ ...w, token: norm(w.word) }));
// The local Turbo pass resolved the base model's joins at “nem um” and
// “eu tenho”. Keep that measured word timing without changing the audio.
const methodTimings = [
  ['porque', 23.92, 24.12], ['nem', 24.12, 24.56], ['um', 24.56, 24.74],
  ['computador', 24.74, 25.34], ['funcionando', 25.34, 25.82],
  ['eu', 25.82, 25.94], ['tenho.', 25.94, 26.08],
];
const methodIndex = transcript.findIndex(w => w.start === 23.94 && w.token === 'porque');
if (methodIndex !== -1) {
  const next = transcript.findIndex(w => w.start >= 26.4);
  transcript.splice(methodIndex, next - methodIndex, ...methodTimings.map(([word, start, end]) => ({ word, token: norm(word), start, end })));
}
const aliases = { um: ['1', 'nenhum'], nem: ['nenhum'], tô: ['estou'], tenho: ['tempo'], '2': ['dois'], gb: ['gigabytes'] };
const match = (a, b) => norm(a.text) === b.token || (aliases[norm(a.text) === 'to' ? 'tô' : norm(a.text)] ?? []).includes(b.token);
const table = Array.from({ length: approved.length + 1 }, () => new Float64Array(transcript.length + 1));
for (let a = approved.length; a >= 0; a--) {
  for (let b = transcript.length; b >= 0; b--) {
    if (a === approved.length) table[a][b] = transcript.length - b;
    else if (b === transcript.length) table[a][b] = approved.length - a;
    else table[a][b] = Math.min(
      table[a + 1][b + 1] + (match(approved[a], transcript[b]) ? 0 : 1.55),
      table[a + 1][b] + 1, table[a][b + 1] + 1);
  }
}
const differences = [];
for (let a = 0, b = 0; a < approved.length || b < transcript.length;) {
  const w = approved[a];
  const heard = transcript[b];
  if (w && heard && Math.abs(table[a][b] - table[a + 1][b + 1] - (match(w, heard) ? 0 : 1.55)) < 0.001) {
    Object.assign(w, { start: heard.start, end: Math.max(heard.start + 0.055, heard.end) });
    if (!match(w, heard)) differences.push([w.text, heard.word, heard.start]);
    a++; b++;
  } else if (w && (!heard || Math.abs(table[a][b] - table[a + 1][b] - 1) < 0.001)) {
    const start = approved[a - 1]?.end ?? 0;
    Object.assign(w, { start, end: start + 0.075 });
    differences.push([w.text, null, start]);
    a++;
  } else {
    differences.push([null, heard.word, heard.start]);
    b++;
  }
}
console.log('Diferenças da transcrição:', JSON.stringify(differences));
function cue(paragraph, token, fallback = 0) {
  const candidates = approved.filter(w => w.paragraph === paragraph);
  return (token ? candidates.find(w => norm(w.text) === norm(token)) : candidates[0])?.start ?? fallback;
}
const round = t => +t.toFixed(4);
const cuts = {
  hook: 0, reveal: 0.76, gallery: cue(1), gallery2: cue(1) + 1.6,
  hardware: cue(1, 'celular') - 0.18, prompt: cue(2) - 0.05, peel: cue(3) - 0.08,
  method: cue(4) - 0.18, edit: cue(5) - 0.18, compare: cue(5, 'corrigindo') - 0.08,
  payoff: cue(5, 'melhorar') - 0.12, quiet: cue(6) - 0.35, belief: cue(7) - 0.19,
  belief2: cue(7, 'construindo') + 0.43, appeal: cue(8) - 0.3,
  resume: cue(9) - 0.19, end: cue(10) - 0.2,
  follow: cue(8, 'segue'), ram: cue(1, '2'), free: cue(1, 'gastar'), firstPrompt: cue(2, 'Ah'),
};
for (const key of Object.keys(cuts)) cuts[key] = round(cuts[key]);

const svg = (path, cls = '') => `<svg class="${cls}" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="${path}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const play = svg('M11 6l15 10-15 10z');
const symbol = {
  phone: 'M10 2h12a2 2 0 0 1 2 2v24a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm4 23h4',
  cloud: 'M8 24a5 5 0 1 1 1-10 7 7 0 0 1 13-2 6 6 0 1 1 2 12H8z',
  code: 'm11 8-8 8 8 8m10-16 8 8-8 8m-3-19-4 22',
  layers: 'm3 11 13-7 13 7-13 7zM3 17l13 7 13-7M3 23l13 7 13-7',
  render: 'M3 5h26v22H3zm10 6 8 5-8 5z',
};
const board = '<div class="fill board"></div><div class="grid"></div>';
const props = `<div class="desk-props"><div class="mat"></div><div class="memo"></div>
<svg class="cable" viewBox="0 0 720 1280" fill="none" aria-hidden="true">
<path d="M389 800C399 938 568 985 650 897s29-166 81-219" stroke="#090e10" stroke-width="18"/>
<path d="M389 798C399 936 568 983 650 895s29-166 81-219" stroke="#454e47" stroke-width="10"/>
<path d="M392 812C416 942 564 979 649 892" stroke="#87816a" stroke-width="2"/>
</svg></div>`;
const desk = `<div class="fill desk"></div>${props}<div class="phone-shadow"></div>`;
const tag = (text, variant = '') => `<div class="tag ${variant}">${esc(text)}</div>`;
function video(id, file, t0, t1, offset = 0) {
  return `<video id="${id}" class="clip portrait" src="assets/${file}.mp4" data-start="${t0}" data-duration="${round(t1 - t0)}" data-media-start="${offset}" data-track-index="2" muted playsinline preload="auto"></video>`;
}
const phone = (content, label = '') => `<div class="camera"><div class="phone-rig">
<div class="phone-back"></div><div class="phone-ring"></div><div class="phone-ring"></div>
<div class="phone-ring"></div><div class="phone-ring"></div><div class="phone-side"></div>
<div class="phone-face"><div class="glass"><div class="screen-content">${content}</div><div class="lens"></div>
${label ? `<div class="screen-label"><span><i></i>${label}</span></div>` : ''}
</div></div></div></div>`;
const device = () => `<div class="device-ui" aria-hidden="true"><span class="playmark">${play}</span><span class="device-track"></span></div>`;
const projection = (id, file, start, end, name, offset = 0, hero = false) =>
  `<div class="projection${hero ? ' hero' : ''}">${video(id, file, start, end, offset)}${name ? `<div class="film-title">${name}</div>` : ''}</div>`;

const c = cuts;
// Media stays on the root clock. Its spatial parents are staged by GSAP so
// the frame extractor does not interpret their time as another offset.
const shot = (id, start, end, content) => `<section id="${id}" class="shot" data-shot-in="${start}" data-shot-out="${end}" data-layout-allow-overlap data-layout-allow-overflow>${content}</section>`;
const shown = (id, file, t0, t1, label, offset = 0) => desk + phone(video(id, file, t0, t1, offset), label) + tag('Bastidores · reconstituição', 'warm');
const snippets = [
  [2, "import {makeWorld} from './world.mjs';"],
  ['', '⋮'],
  [17, 'const clock={time:0};'],
  [18, 'function paint(){'],
  [19, '  const t=clock.time;'],
  ['', '  ⋮'],
];
const code = `<div class="editor"><div class="editor-head"><i class="dot"></i> ciencia-do-skincare / shot.mjs</div><div class="editor-body">${snippets.map(([number, line]) => `<div class="code-line"><em>${number}</em>${number === 19 ? `<mark>${esc(line)}</mark><i class="caret"></i>` : `<span>${esc(line)}</span>`}</div>`).join('')}</div></div>`;
const nodes = [
  ['phone', 'Celular'], ['cloud', 'Ambiente remoto'], ['code', 'Código'],
  ['layers', 'Composição'], ['render', 'Render'],
];
const flow = `<div class="flow"><div class="flow-line"></div>${nodes.map(([icon, label]) => `<div class="node">${svg(symbol[icon])}${label}</div>`).join('')}</div>`;
const papers = `<div class="paper"><span class="tape"></span><small>A OBJEÇÃO</small><b>UM<br>PROMPT?</b></div>`;
const layers = `<div class="exploded">
<div class="layer mask"><span class="index">Montagem</span><b>Ritmo<br>e cortes</b>${svg(symbol.code, 'layer-icons')}</div>
<div class="layer"><span class="index">Movimento</span><b>Câmera<br>e luz</b>${svg(symbol.layers, 'layer-icons')}</div>
<div class="layer final"><span class="index">Composição</span><b>Arte<br>e código</b>${svg(symbol.render, 'layer-icons')}</div>
</div>`;
const shots = [
  shot('abertura', 0, c.reveal, board + projection('take-orbita-a', 'orbita', 0, c.reveal, '', .22, true)),
  shot('bancada', c.reveal, c.gallery, shown('take-orbita-b', 'orbita-detalhe', c.reveal, c.gallery, 'ISAAC NEWTON', .22 + c.reveal)),
  shot('galeria-1', c.gallery, c.gallery2, shown('take-riqueza-a', 'riqueza', c.gallery, c.gallery2, 'RIQUEZA MUNDIAL', .9)),
  shot('galeria-2', c.gallery2, c.hardware, shown('take-skin-a', 'skincare', c.gallery2, c.hardware, 'CIÊNCIA DO SKINCARE', .15)),
  shot('hardware', c.hardware, c.prompt, desk + phone(device()) +
    tag('Bastidores · reconstituição', 'warm') + `<div class="hardware-copy"><b>2 GB</b><div class="small">de RAM</div><span class="rule"></span><div class="small custo">Ferramentas<br>gratuitas</div></div>`),
  shot('objecao', c.prompt, c.peel, desk + phone(device()) + tag('A objeção', 'warm') + papers),
  shot('camadas', c.peel, c.method, board + layers + tag('Por dentro da composição')),
  shot('metodo', c.method, c.edit, board + phone(device()) + flow + tag('O fluxo de trabalho')),
  shot('edicao', c.edit, c.compare, board + code + tag('Trecho real · código')),
  shot('comparacao', c.compare, c.payoff, board + tag('Duas versões do mesmo plano') + `<div class="splice">
    <img src="assets/micela-a.jpg" alt="Plano do render V01"><img src="assets/micela-b.jpg" class="after" alt="Mesmo plano do render V02">
    <div class="split-line"><b>↔</b></div><span class="v1 version">V01</span><span class="v2 version">V02</span></div>`),
  shot('payoff', c.payoff, c.quiet, board + projection('take-skin-b', 'micela', c.payoff, c.quiet, 'Render · Skincare V02', .2)),
  shot('respiro', c.quiet, c.belief, `<div class="quiet-field"><svg viewBox="0 0 720 1280" fill="none" aria-hidden="true"><circle cx="335" cy="522" r="288" stroke="#9ed1c74a"/><circle cx="335" cy="522" r="237" stroke="#9ed1c73f" stroke-dasharray="3 10"/></svg></div>` + desk +
    phone(device()) + `<div class="flicker-cover"></div>`),
  shot('volta-1', c.belief, c.belief2, board + projection('take-riqueza-b', 'riqueza', c.belief, c.belief2, '', 0)),
  shot('volta-2', c.belief2, c.appeal, board + projection('take-orbita-c', 'orbita', c.belief2, c.appeal, 'Render · Isaac Newton', 2)),
  shot('pedido', c.appeal, c.resume, `<div class="fill cta-back"></div><div class="halo"></div>` + phone(device()) +
    `<div class="cta"><div class="sign">${svg(symbol.render)}MIOLONÁRIO</div>
    <h1><span>Me segue</span><span>aí.</span></h1><div class="underline"></div></div>`),
  shot('retomada', c.resume, c.end, board + projection('take-pomar', 'pomar', c.resume, c.end, '', .1, true)),
  shot('comeco', c.end, duration, board + `<div class="halo"></div><div class="end-frame">
    ${video('take-orbita-d', 'orbita-detalhe', c.end, duration, 2.4)}<div class="guides" data-layout-allow-on-face></div></div>` + tag('Composição em andamento')),
].join('\n');

const groups = [];
for (let i = 0; i < approved.length;) {
  const group = [approved[i++]];
  while (i < approved.length && group.length < 3 && group[0].paragraph === approved[i].paragraph &&
    approved[i].start - group.at(-1).end < 0.55 &&
    (group.map(w => w.text).join(' ') + ' ' + approved[i].text).length < 26) group.push(approved[i++]);
  const start = group[0].start;
  const next = approved[i]?.start ?? duration;
  const end = Math.max(start + 0.06, Math.min(next, group.at(-1).end));
  groups.push(`<div id="cap-${groups.length + 1}" class="caption" data-caption-start="${start}" data-caption-end="${round(end)}" data-layout-allow-overlap><div>${group.map(w =>
    `<span data-in="${w.start}" data-out="${w.end}">${esc(w.text)}</span>`).join(' ')}</div></div>`);
}
let page = read('composition.html.in');
for (const [key, value] of Object.entries({ DURATION: duration, VOICE: voice, SHOTS: shots, CAPTIONS: groups.join('\n') })) {
  page = page.replaceAll(`%%${key}%%`, () => value);
}
page = page.replace('<script src="motion.js">', `<script>window.cues=${JSON.stringify(cuts)};</script>\n<script src="motion.js">`);
write('index.html', page);
write('cues.json', JSON.stringify({ duration, ...cuts }, null, 2) + '\n');
console.log(JSON.stringify({ duration, groups: groups.length, cuts }));
