import {
  W, H, PALETTE as P, TAU, clamp, mix, smooth, out, between, hash, phase,
  label, path, rect, disc, ellipse, withAlpha, place, linear, radial, backdrop, grid, frame,
  pill, orbitArt, selection, pointer, trash, smartphone
} from './art.mjs';

export function proof(c, s) {
  const { t, d, cue, media } = s;
  const a = between(t, cue('eu descobri', d * 0.42), cue('um celular fraco', d * 0.68));
  const free = between(t, cue('recursos gratuitos', d * 0.91) - 0.1, d - 0.24);
  backdrop(c, linear(c, 0, 0, W, H, [[0, '#181329'], [0.6, '#282043'], [1, '#3b2a69']]));
  grid(c, 80, 120, 1120, 494, 39, '#9378cc', 0.15);
  frame(c, 'MIOLONÁRIO', '01 / A PROVA', true);
  withAlpha(c, 1 - a, () => {
    label(c, 'CRIAR VÍDEOS', 100, 278 - a * 20, { size: 79, fill: '#f1e4ff', max: 625 });
    label(c, 'COM IA', 97, 381 - a * 20, { size: 121, fill: '#f8c392' });
  });
  withAlpha(c, a, () => {
    label(c, 'SÓ COM UM', 100, 258 + 28 * (1 - a), { size: 66, fill: '#f5eaff' });
    label(c, 'CELULAR', 95, 361, { size: 111, fill: '#f5eaff', max: 622 });
    label(c, 'FRACO.', 96, 468, { size: 110, fill: '#f8c392' });
  });
  withAlpha(c, free, () => pill(c, 'DE GRAÇA', 101, 544, '#d9efa2', '#201732'));
  const [x, y, w, h] = [831, 123, 270, 480];
  rect(c, x - 12, y - 12, w + 24, h + 24, '#2d2351', 12, '#a792df', 2);
  const clips = media.newton;
  if (clips.some((clip) => t >= clip.start && t < clip.end)) c.clearRect(x, y, w, h);
  else if (media.poster.complete && media.poster.naturalWidth) c.drawImage(media.poster, x, y, w, h);
  const lock = between(t, clips[1].end, clips[1].end + 0.35);
  withAlpha(c, lock, () => {
    selection(c, x - 5, y - 5, w + 10, h + 10);
    pill(c, 'QUADRO FIXO', x + 61, y + h - 57, '#201733');
  });
}

export function editorial(c, s) {
  const { t, d, cue } = s;
  const animate = cue('essas animações', d * 0.40);
  const change = cue('essas transições', d * 0.52);
  const camera = cue('os movimentos', d * 0.62);
  const type = cue('a tipografia', d * 0.74);
  const edit = cue('até a edição', d * 0.86);
  const remove = out((t - animate - 0.55) / 0.78);
  const panel = between(t, change, change + 0.65);
  const depth = between(t, camera, camera + 0.90);
  const title = between(t, type - 0.07, type + 0.32);
  const dismissal = between(t, edit - 0.26, edit + 0.23);
  backdrop(c, linear(c, 0, 0, W, H, [[0, '#efe7ff'], [1, '#ffcdb2']]));
  grid(c, 75, 122, 1125, 475);
  frame(c, 'MIOLONÁRIO', '02 / DENTRO DA EDIÇÃO');
  withAlpha(c, 1 - panel, () => {
    const x = 638 + remove * 1000;
    orbitArt(c, x, 361, 0.91, Math.min(t, animate) * 1.25);
    place(c, x, 355, 1, (t - 0.36) * 0.6, () => {
      path(c, [[0, -111], [79, -33], [79, 53], [0, 109], [-74, 52], [-74, -37]],
        '#3b2371', 3, '#673bcb');
      path(c, [[0, -111], [79, -33], [0, 12], [-74, -37]], '#3b2371', 3, '#d1bafa');
      path(c, [[0, 12], [0, 109], [-74, 52], [-74, -37]], '#3b2371', 3, '#a786e5');
    });
    label(c, 'FEITO COM IA', 636, 558, { size: 27, align: 'center', face: 'mono' });
    withAlpha(c, phase(t, animate, change + 0.14), () => {
      selection(c, x - 94, 236, 188, 236);
      pointer(c, x + 73, 440, (t - animate) * 3.5);
    });
  });
  withAlpha(c, panel * (1 - title), () => {
    const scale = mix(1.48, 0.63, depth);
    for (let i = 4; i >= 0; i--) {
      const front = i === 0;
      const x = mix(640, 618 + (i - 1) * 85, depth);
      const y = mix(370, 392 - i * 44, depth);
      const width = (front ? 630 : 598) * scale;
      const height = (front ? 311 : 306) * scale;
      rect(c, x - width / 2, y - height / 2, width, height,
        ['#b7a0ee', '#f3be9b', '#8b6ece', '#cec0f9', '#dababf'][i], 26, '#544071', 2);
      grid(c, x - width / 2 + 16, y - height / 2 + 14, width - 32, height - 28, 30, '#574184', 0.17);
      if (front) {
        ellipse(c, x, y, 155 * scale, 69 * scale, t * 0.4, '#251744', '#7149d0', 2);
        ellipse(c, x, y, 113 * scale, 42 * scale, -t * 0.43, '#ba9dfb');
        disc(c, x, y, 21 * scale, '#ffac7f');
      }
    }
    label(c, depth > 0.8 ? 'PROFUNDIDADE' : 'UMA FORMA, OUTRO ESPAÇO', 639, 569,
      { align: 'center', size: 23, face: 'mono' });
  });
  withAlpha(c, title * (1 - dismissal), () => {
    const w = 802 * (1 - 0.83 * dismissal);
    const x = mix(641, 1037, dismissal);
    const y = mix(357, 451, dismissal);
    const kind = Math.min(16, Math.floor(5 + (t - type) * 5.6));
    materialWord(c, 'TIPOGRAFIA', x, y, w, kind, t, 134 * (1 - 0.83 * dismissal), false);
    if (t > edit - 0.55) selection(c, x - w / 2 - 12, y - 68, w + 24, 135);
  });
  withAlpha(c, phase(t, edit - 0.60, d, 0.17), () => {
    const u = between(t, edit - 0.58, edit - 0.21);
    trash(c, 1011, 448, t > edit - 0.20);
    pointer(c, mix(1160, 1037, u), mix(548, 472, u), (t - edit + 0.21) * 3.8);
    if (dismissal > 0.87) label(c, 'EDIÇÃO', 642, 357, { fill: P.violet, align: 'center', size: 130 });
  });
}

export function voicePanel(c, s) {
  const { t, d, turn, voice } = s;
  const hi = turn('03b').start;
  const low = turn('03c').start;
  const reset = turn('03d').start;
  const raised = between(t, hi - 0.40, hi - 0.02);
  const lowered = between(t, low - 0.30, low - 0.02);
  const normal = between(t, reset - 0.28, reset + 0.04);
  const knob = mix(mix(mix(0.61, 0.97, raised), 0.13, lowered), 0.61, normal);
  const off = between(t, d - 0.51, d - 0.07);
  backdrop(c, linear(c, 0, 0, W, H, [[0, '#241840'], [1, '#43307a']]));
  frame(c, 'ESTÚDIO / ÁUDIO', '03 / A VOZ TAMBÉM', true);
  const wave = voice(t);
  const active = wave * (0.17 + knob * 1.14);
  for (let j = 0; j < 4; j++) {
    ellipse(c, 431, 323, 89 + j * 33 + active * 39, 89 + j * 33 + active * 39, 0,
      null, ['#bd9de8', '#8869bf', '#654a9a', '#523f77'][j], 1.6);
  }
  for (let i = 0; i < 37; i++) {
    const contour = (Math.sin((i + 1) / 38 * Math.PI)) ** 1.8;
    const size = contour * (14 + (17 + hash(i) * 103) * active *
      (0.4 + Math.abs(Math.sin(i * 1.38 - t * 19)) * 0.67));
    rect(c, 231 + 10.8 * i, 324 - size, 6, size * 2, i % 4 === 0 ? '#ff9f78' : '#dfc7ff', 3);
  }
  const panelX = 751 + off * 457;
  const panelY = 339 + off * 94;
  rect(c, panelX, panelY, 414, 231, '#f6ecff', 20, '#b09adb', 2);
  label(c, 'VOZ / ACHIRD', panelX + 24, panelY + 31, { face: 'mono', size: 17 });
  label(c, 'VOLUME', panelX + 25, panelY + 132, { face: 'mono', size: 16 });
  label(c, Math.round(knob * 100) + '%', panelX + 385, panelY + 134, { align: 'right', size: 26 });
  for (let i = 0; i < 41; i++) {
    const h = 3 + active * Math.abs(Math.sin(i * 1.2 + t * 22)) * (14 + hash(i) * 19);
    rect(c, panelX + 25 + i * 8.9, panelY + 87 - h, 4, h * 2, '#7c50dc', 2);
  }
  rect(c, panelX + 29, panelY + 171, 352, 7, '#c5ade9', 4);
  rect(c, panelX + 29, panelY + 171, 352 * knob, 7, '#603bdb', 4);
  disc(c, panelX + 29 + 352 * knob, panelY + 174, 11, '#683ae2', 'white', 2.4);
  if (t > hi - 0.62) {
    const drag = between(t, hi - 0.62, hi - 0.42);
    if (off > 0 && off < 0.91) selection(c, panelX, panelY, 414, 231);
    pointer(c, panelX + 29 + 352 * knob + (1 - drag) * 67, panelY + 174 + (1 - drag) * 65);
  }
  if (t >= hi && t < low - 0.2) label(c, 'EI!', 426, 531, { size: 57, align: 'center', fill: '#ffc393' });
}

export function oldPhone(c, s) {
  const { t, d, cue, world } = s;
  const joke = cue('talvez esse', d * 0.71);
  const dismiss = cue('mas você entendeu', d * 0.86);
  const replace = between(t, dismiss - 0.35, dismiss + 0.60);
  const dolly = between(t, 0.46, 3.65);
  const flicker = phase(t, joke - 1.12, joke + 0.11, 0.10);
  if (t > 0.45 && replace < 0.997) {
    world({
      x: mix(-4.3, 1.77, dolly), y: mix(2.6, 0.97, dolly),
      z: mix(114, 11.45, out(dolly)), aim: mix(0, -0.18, dolly),
      turn: mix(-0.51, -0.31, dolly) + 0.049 * flicker * Math.sin(t * 54),
      time: 3 + Math.max(0, t - 1.52)
    });
  } else {
    backdrop(c, 'white');
  }
  withAlpha(c, 1 - between(t, 0.83, 1.36), () => {
    if (t >= 0.22) disc(c, 640, 360, out((t - 0.22) / 0.2) * 4, P.violet);
  });
  withAlpha(c, flicker, () => {
    c.beginPath(); c.arc(637, 233, 91 + (t * 39) % 23, -1.18, -0.68);
    c.strokeStyle = '#714ce4'; c.lineWidth = 4; c.stroke();
    c.beginPath(); c.arc(637, 233, 120 + (t * 39) % 23, -1.18, -0.68);
    c.lineWidth = 2; c.stroke();
  });
  withAlpha(c, replace, () => {
    backdrop(c, 'white');
    ellipse(c, 644, 575, 182, 13, 0, '#e4dcec');
    smartphone(c, 640, 354, 1.31 * (0.82 + replace * 0.18), mix(0.18, -0.12, replace), () => {
      rect(c, -66, -125, 132, 240, '#221b3b', 18);
      orbitArt(c, 0, -6, 0.14, t);
      disc(c, 0, -6, 20, '#cbb2f8');
    });
  });
}

const materials = [
  { name: 'NEON', bg: '#281942', color: '#fccfff', rim: '#b83dde' },
  { name: 'CROMO', bg: '#cbb8e9', colors: ['#2e234d', '#ada1cf', '#fffbff', '#51426e', '#8375a5'], face: 'mono' },
  { name: 'CLÁSSICA', bg: '#f7dfb0', color: '#633539', face: 'serif' },
  { name: 'MANUSCRITA', bg: '#e8c5ff', color: '#50337d', face: 'serif', italic: true },
  { name: 'FUTURISTA', bg: '#213556', color: '#c1eff3', rim: '#51bae1', face: 'mono' },
  { name: 'PARTÍCULAS', bg: '#352254', color: '#ffdeaa' },
  { name: 'MADEIRA', bg: '#f0ba89', colors: ['#4b281e', '#8c462e', '#d38c50', '#804b34', '#42251f'] },
  { name: 'PEDRA', bg: '#dde3d8', colors: ['#2c343b', '#68756a', '#a0ab98', '#617168', '#454e49'], face: 'serif' },
  { name: 'VIDRO', bg: '#a9dedc', colors: ['#245779', '#91eee7', '#e0fbff', '#4b94a7', '#286b93'] },
  { name: 'OURO', bg: '#392c46', colors: ['#6b412a', '#dba341', '#fff7b1', '#c58430', '#8a5525'] },
  { name: 'GELO', bg: '#a6bde2', colors: ['#163854', '#70b8cf', '#e5fdff', '#4593b5', '#214b7a'], rim: '#245282' },
  { name: 'FOGO', bg: '#38283f', colors: ['#ffdd6d', '#ffe5a8', '#fb9b43', '#b53b33', '#621d36'] },
  { name: 'PIXELS', bg: '#d0dfa0', color: '#33472d', face: 'mono' },
  { name: 'TINTA', bg: '#ffc096', color: '#762a26', face: 'serif', italic: true },
  { name: 'PAPEL', bg: '#eddac5', color: '#7a3e50', face: 'serif' },
  { name: 'VOLUME', bg: '#a994db', colors: ['#492b8d', '#b796ef', '#f2ceff', '#c88edd', '#734c9c'] },
  { name: 'EDITORIAL', bg: '#ede7ff', color: '#1e1634' }
];

export function materialWord(c, value, x, y, width, id, t, size = 104, full = true) {
  const index = Math.max(0, id % materials.length);
  const material = materials[index];
  if (full) {
    label(c, material.name, 640, 565, { size: 16, face: 'mono', align: 'center',
      fill: [0, 4, 5, 9, 11].includes(index) ? '#f5eaff' : '#38284d' });
  }
  const fill = material.colors ? linear(c, 0, y - size * 0.5, 0, y + size * 0.54,
    material.colors.map((color, i) => [[0, 0.35, 0.51, 0.55, 1][i], color])) : material.color;
  const options = { align: 'center', size, max: width, face: material.face,
    italic: material.italic, fill, stroke: material.rim, strokeWidth: 2.4 };
  if ([0, 8, 9, 15].includes(index)) {
    const count = index === 15 ? 13 : 4;
    for (let n = count; n >= 1; n--) label(c, value, x + n * 0.8, y + n * 0.9,
      { ...options, fill: index === 15 ? '#603c9b' : '#573c79', stroke: null });
  }
  label(c, value, x, y, options);
  if ([5, 6, 7, 12, 13, 14].includes(index)) {
    c.save();
    c.globalCompositeOperation = 'source-atop';
    withAlpha(c, index === 5 ? 0.75 : 0.25, () => {
      for (let i = 0; i < (index === 5 ? 265 : 140); i++) {
        const px = x - width * 0.48 + width * 0.96 * hash(i * 42);
        const py = y - size * 0.41 + size * 0.92 * hash(i * 16 + 1);
        if (index === 6) path(c, [[px, py], [px + 7 + hash(i) * 31, py + 2]], '#702a2b', 0.8);
        else rect(c, px, py, index === 12 ? 6 : 1 + hash(i) * 2.5,
          index === 12 ? 6 : 1 + hash(i + 1) * 2.5,
          index === 5 ? (Math.sin(i + t * 24) > 0 ? '#fff5b9' : '#764bb7') : '#f7e7dc');
      }
    });
    c.restore();
  }
}

export function possibilities(c, s) {
  const { t, d, cue, actor } = s;
  const word = cue('as possibilidades', d * 0.17);
  const cityAt = cue('uma cidade', d * 0.43);
  const planetAt = cue('mundos inteiros', d * 0.60);
  const actorAt = cue('a personagens', d * 0.70);
  const storyAt = cue('contar histórias', d * 0.82);
  const clock = clamp((t - word) / Math.max(1.8, cityAt - word - 0.31)) * 16.999;
  const index = Math.floor(clock);
  const city = between(t, cityAt - 0.43, cityAt + 0.48);
  const world = between(t, planetAt - 0.28, planetAt + 0.64);
  const person = between(t, actorAt - 0.21, actorAt + 0.59);
  const story = between(t, storyAt - 0.06, storyAt + 0.45);
  const previous = materials[Math.max(0, index - 1)].bg;
  backdrop(c, previous);
  withAlpha(c, smooth((clock % 1) * 4), () => backdrop(c, materials[index].bg));
  withAlpha(c, city, () => backdrop(c, linear(c, 0, 0, 0, H,
    [[0, '#fde1ad'], [0.59, '#eab7c9'], [1, '#7d64ae']])));
  withAlpha(c, world, () => backdrop(c, radial(c, 650, 359, 750,
    [[0, '#52347e'], [1, '#1b1534']])));
  withAlpha(c, person, () => backdrop(c, '#fff0db'));
  withAlpha(c, 1 - city, () => {
    orbitArt(c, 640, 351, 1.05, t * 1.52, [0, 4, 5, 9, 11].includes(index));
    materialWord(c, 'POSSIBILIDADES', 640, 349 + 58 * city, 1000, index, t);
    frame(c, 'OFICINA DE MATÉRIA', '05 / POSSIBILIDADES', [0, 4, 5, 9, 11].includes(index));
  });
  withAlpha(c, city * (1 - world), () => cityscape(c, t, city, world));
  withAlpha(c, world * (1 - person), () => planet(c, 640, 350, 158 + 55 * world - 86 * person, t));
  withAlpha(c, person * (1 - story), () => {
    orbitArt(c, 640, 350, 0.81, t);
    actor(c, 641, 588, 1.38, t, { look: 0.3, hands: person });
  });
  withAlpha(c, story, () => {
    const panel = clamp((t - storyAt) / Math.max(0.1, d - storyAt));
    const x = 640 + 290 * Math.sin(panel * TAU);
    orbitArt(c, 640, 350, 1, t);
    for (const [i, text] of ['HISTÓRIAS', 'IDEIAS', 'INVENTAR'].entries()) {
      const y = 220 + i * 139;
      const width = 375 + 420 * (1 - Math.abs((x - 352) / 580));
      rect(c, 640 - width / 2 + (i - 1) * 112, y - 48, width, 96,
        ['#502878', '#f6a980', '#d6e5a9'][i], 48);
      label(c, text, 640 + (i - 1) * 112, y, {
        align: 'center', size: 57, fill: i === 0 ? 'white' : P.ink, max: width - 40
      });
    }
  });
}

function cityscape(c, t, build, morph) {
  ellipse(c, 811, 270, 118, 118, 0, '#ffd6a2');
  const colors = ['#291f52', '#503677', '#7058a2', '#9c78ba', '#c27a9d'];
  const floor = 525 - morph * 92;
  for (let i = 0; i < 14; i++) {
    const x = 83 + i * 85;
    const w = 41 + 36 * hash(i + 33);
    const h = (74 + 210 * hash(i + 9)) * out(build * 1.36 - i % 3 * 0.16);
    const y = floor - h;
    rect(c, x, y, w, h + 12, colors[i % colors.length], 3);
    path(c, [[x, y], [x + 18, y - 13], [x + w + 18, y - 13], [x + w, y]], null, 0, '#dca7a4');
    path(c, [[x + w, y], [x + w + 18, y - 13], [x + w + 18, floor], [x + w, floor + 12]],
      null, 0, '#43366b');
    for (let row = 0; row < Math.floor(h / 21); row++) {
      for (let col = 0; col < 2; col++) {
        if (hash(i * 100 + row * 2 + col) > 0.24)
          rect(c, x + 8 + col * (w / 2), y + 12 + row * 21, 8, 9,
            Math.sin(t * 0.9 + i + row) > 0.1 ? '#ffd0a0' : '#c9b6ed', 1);
      }
    }
  }
  path(c, [[0, floor + 12], [W, floor + 12], [W, H], [0, H]], null, 0, '#271d45');
  path(c, [[93, floor + 43], [1190, floor + 43]], '#8f73c4', 2);
  for (let i = 0; i < 6; i++) {
    const x = 100 + (t * 178 + i * 201) % 1100;
    rect(c, x, floor + 42, 45 + i * 4, 3, '#ffc197', 2);
  }
}

export function planet(c, x, y, r, time) {
  for (let i = 0; i < 58; i++) {
    disc(c, 90 + hash(i * 18) * 1100, 103 + hash(i * 17 + 7) * 505,
      0.7 + hash(i) * 1.25, i % 7 === 0 ? '#fbc5a3' : '#9f86d1');
  }
  ellipse(c, x, y, r * 1.73, r * 0.39, -0.20, null, '#ac85d6', 2.9);
  disc(c, x, y, r, radial(c, x - 0.27 * r, y - 0.32 * r, r * 1.5,
    [[0, '#c9e8bd'], [0.39, '#68aeb8'], [0.67, '#6261b0'], [1, '#282151']]));
  c.save();
  c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
  for (let i = 0; i < 10; i++) {
    const a = time * 0.32 + i * 1.43;
    const px = x + Math.sin(a) * r * 0.95;
    const py = y + (hash(i) - 0.5) * r * 1.6;
    if (Math.cos(a) > 0) {
      ellipse(c, px, py, (0.13 + hash(i + 2) * 0.32) * r,
        (0.051 + hash(i + 5) * 0.13) * r, -0.23, i % 2 ? '#c7d397' : '#80bba3');
    }
  }
  c.restore();
  c.beginPath();
  c.ellipse(x, y, r * 1.73, r * 0.39, -0.20, 0.07, Math.PI * 0.96);
  c.lineWidth = 3.4; c.strokeStyle = '#e5bfe8'; c.stroke();
}
