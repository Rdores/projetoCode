import {
  W, H, PALETTE as P, TAU, clamp, mix, smooth, out, between, hash, phase,
  label, path, rect, disc, ellipse, withAlpha, place, linear, radial, backdrop, grid, frame,
  pill, orbitArt, selection, pointer, trash, smartphone, diamond, route
} from './art.mjs';
import { materialWord, planet } from './early.mjs';

export function magic(c, s) {
  const { t, d, cue, actor } = s;
  const no = cue('definitivamente não', d * 0.43);
  const action = no - 0.91;
  const repair = cue('tentativa erro', d * 0.59);
  const direction = cue('dá direção', d * 0.86);
  const broken = between(t, action, action + 0.38);
  const fix = between(t, repair - 0.17, direction + 0.54);
  backdrop(c, '#f5e8dc');
  grid(c, 82, 120, 1110, 493, 41, '#ab778f', 0.21);
  frame(c, 'EDIÇÃO / ITERAÇÃO', '10 / O BOTÃO MÁGICO');
  withAlpha(c, 1 - broken, () => {
    rect(c, 241, 267, 801, 176, '#55328e', 35, '#331b57', 4);
    rect(c, 249, 272, 785, 152, '#6c44b4', 30, '#af90dd', 1.5);
    label(c, 'CRIAR ALGO INCRÍVEL', 641, 348, { size: 47, align: 'center', fill: '#fff3fb' });
    const approach = between(t, action - 0.61, action);
    withAlpha(c, approach, () => pointer(c, mix(1139, 867, approach), mix(583, 383, approach), (t - action) * 4));
  });
  withAlpha(c, broken, () => {
    const chaos = Math.max(0, 1 - fix * 1.39);
    if (chaos > 0.015) {
      // Deliberate, bounded bad layout within the editor viewport.
      for (let i = 0; i < 6; i++) {
        const x = 302 + i * 125 + Math.sin(i * 12.6) * 100 * chaos;
        const y = 373 + (hash(i + 14) - 0.47) * 204 * chaos;
        place(c, x, y, 1, (hash(i) - 0.5) * chaos * 1.12, () => {
          rect(c, -75, -59, 151, 121, ['#df819e', '#a99ae6', '#eab37e'][i % 3], 7, '#6a3b8e', 1.6);
          label(c, ['CRI', 'A', ' IN', 'CRÍ', 'VE', 'L'][i], 0, 0, { size: 71, align: 'center' });
        });
      }
      actor(c, 941, 552, 0.70, t, { fall: 0.75 * chaos, worry: 1, hands: 0.99 });
      const x = mix(1078, 898, between(t, no + 0.13, repair + 0.29));
      const y = mix(501, 425, between(t, no + 0.13, repair + 0.29));
      if (t > no - 0.04) {
        pointer(c, x, y);
        if (t > repair - 0.14) selection(c, 825, 262, 197, 294, true);
      }
    }
    withAlpha(c, fix * fix, () => {
      const x = mix(675, 640, fix);
      rect(c, x - 435, 190, 870, 354, '#2f214c', 24, '#9679c8', 1.6);
      orbitArt(c, x, 375, 0.90, t * 0.7, true);
      label(c, 'TENTATIVA', x, 288, { size: 28, align: 'center', fill: '#e6c7f5', face: 'mono' });
      label(c, 'DIREÇÃO.', x, 390, { size: 117, align: 'center', fill: '#fff4eb' });
      withAlpha(c, between(t, direction - 0.14, direction + 0.36), () =>
        pill(c, 'IDEIA EM MOVIMENTO', x - 121, 478, '#f0b995', '#221831'));
    });
  });
}

function desk(c, t, reach, bright, bad) {
  const light = linear(c, 0, 60, 1280, 720,
    [[0, '#101725'], [0.48, '#263048'], [1, '#4b3848']]);
  backdrop(c, light);
  const glowX = 340 + 99 * reach;
  disc(c, glowX, 403, 595, radial(c, glowX, 400, 595, [[0, '#f4ae795c'], [0.49, '#c8805c24'], [1, '#e79c6e00']]));
  path(c, [[0, 531], [1280, 531], [1280, 720], [0, 720]], null, 0, '#292334');
  path(c, [[0, 536], [1280, 536]], '#826270', 1.6);
  for (let i = 0; i < 16; i++) {
    const sx = i * 108 - 44;
    path(c, [[sx, 543], [sx + (sx - 640) * 0.60, 720]], '#664d603b', 1);
  }
  const stand = 932 - reach * 31;
  rect(c, stand - 147, 269, 287, 163, '#231e34', 11, '#817084', 2.4);
  rect(c, stand - 137, 279, 267, 142, bright > 0.15 ? '#65537f' : '#393445', 7);
  withAlpha(c, bright * 0.74, () => {
    grid(c, stand - 133, 282, 255, 137, 22, '#bca2dc', 0.39);
    orbitArt(c, stand, 350, 0.29, t * 0.55, true);
  });
  path(c, [[stand, 433], [stand, 494], [stand - 59, 500], [stand + 53, 500]], '#6a576f', 9);
  ellipse(c, 384, 589, 226, 24, -0.04, '#140f2188');
  smartphone(c, 367 + reach * 32, 476, 1.01 + reach * 0.11, -0.28 + 0.08 * reach, () => {
    rect(c, -68, -127, 138, 241, '#312849', 19);
    orbitArt(c, 0, 1, 0.148, t * 1.44, true);
    ellipse(c, 4, -33, 30, 20, t * 0.26, '#ae82bb', '#f9c08d', 1.5);
    rect(c, -41, 74, Math.max(7, 52 * bright), 4, '#efaf87', 2);
  });
  if (bad > 0) {
    const y = 481;
    const p = (t * 0.36) % 1;
    route(c, [[444, y], [580, 404 - 125 * bad], [526, 190 + 91 * bad], [638, 390]], p, true, '#b889ad');
    route(c, [[638, 390], [752, 470], [482, 567], [586, 445]], p + 0.32, true, '#edb18d');
    route(c, [[586, 445], [708, 133], [887, 484], [803, 416]], p + 0.59, true, '#d8b2c9');
  }
}

export function candid(c, s) {
  const { t, d, cue } = s;
  const computer = cue('um computador novo', d * 0.55);
  const doubt = cue('ideias bem duvidosas', d * 0.65);
  const tried = cue('continuei testando', d * 0.83);
  const reach = between(t, cue('eu queria entender', d * 0.27), computer + 0.13);
  const knot = between(t, doubt - 0.34, doubt + 0.44) * (1 - between(t, tried, tried + 0.64));
  const opened = between(t, tried + 0.17, tried + 1.2);
  desk(c, t, reach, opened, knot);
  withAlpha(c, phase(t, 0.28, cue('eu queria entender', d * 0.27) - 0.33, 1.4), () => {
    label(c, 'SENDO SINCERO', 102, 151, { size: 27, face: 'mono', fill: '#f7caac' });
    path(c, [[103, 179], [381, 179]], '#ad8496');
  });
  withAlpha(c, opened, () => {
    for (let j = 0; j < 3; j++)
      route(c, [[444, 454], [577, 389 - 42 * j], [667, 316 - 27 * j], [820, 340 + j * 18]],
        t * 0.48 + j / 3, true, ['#e8ad8f', '#9b83c1', '#bb90b4'][j]);
    label(c, 'CONTINUAR TESTANDO', 960, 555, { size: 20, align: 'center', face: 'mono', fill: '#efcabe' });
  });
}

export function pocket(c, s) {
  const { t, d, cue } = s;
  const brand = cue('estúdio de bolso', d * 0.15);
  const subs = cue('cem reais', d * 0.44);
  const price = cue('quarenta e sete reais', d * 0.57);
  const possibilities = cue('muitas possibilidades', d * 0.78);
  const close = cue('o que você vai construir', d * 0.90);
  const assembled = between(t, brand - 0.80, brand + 0.46);
  const compare = between(t, subs - 0.44, subs + 0.83);
  const value = between(t, price - 0.38, price + 0.46);
  const word = phase(t, possibilities - 0.28, close - 0.1, 0.51);
  const end = between(t, close, close + 0.65);
  backdrop(c, linear(c, 0, 0, W, H, [[0, '#f7e9ff'], [1, '#eadacb']]));
  frame(c, 'ESTÚDIO DE BOLSO', '12 / O QUE VOCÊ CONSTRÓI');
  withAlpha(c, (1 - compare) * (1 - assembled), () =>
    smartphone(c, 639, 370, 0.86 - assembled * 0.20, -0.11, '#321e51'));
  withAlpha(c, (1 - assembled) * (1 - compare), () => {
    for (let i = 0; i < 19; i++) {
      const th = t * (0.23 + i * 0.016) + i * 2.4;
      const spread = (0.6 + hash(i) * 0.4) * (1 - assembled);
      const x = 640 + spread * 493 * Math.cos(th);
      const y = 347 + spread * 205 * Math.sin(th);
      place(c, x, y, 1 - assembled * 0.7, th, () => {
        if (i % 3) rect(c, -10, -8, 19, 17, i % 2 ? '#b482d4' : '#e4a386', 4);
        else disc(c, 0, 0, 9, P.violet);
      });
    }
  });
  withAlpha(c, assembled * (1 - compare), () => {
    orbitArt(c, 641, 305, 1.02, t * 0.34);
    diamond(c, 642, 277, 104, 0.5 + Math.sin(t * 1.53) * 0.49);
    label(c, 'ESTÚDIO DE BOLSO', 640, 446, { size: 68, align: 'center', fill: '#40265c' });
    label(c, 'UM PROJETO PRA QUEM QUER CRIAR', 640, 502, { size: 16, align: 'center', face: 'mono' });
  });
  withAlpha(c, compare * (1 - value), () => {
    for (let i = 0; i < 5; i++) {
      const moment = mix(subs - 0.40, Math.max(subs + 1, price - 0.94), i / 5);
      const u = between(t, moment, moment + 0.58);
      const x = 276 + i * 173;
      const bar = (43 + 37 * i) * u;
      withAlpha(c, u, () => {
        rect(c, x - 49, 475 - bar, 98, bar, i === 4 ? '#9a7ac9' : '#c3a5df', 11);
        label(c, `MÊS ${i + 1}`, x, 508, { align: 'center', size: 15, face: 'mono' });
        label(c, `R$${100 * (i + 1)}`, x, 456 - bar, { align: 'center', size: 17, face: 'mono' });
      });
    }
    label(c, 'R$100 OU MAIS / MÊS', 640, 190, { size: 46, align: 'center' });
  });
  withAlpha(c, value * (1 - word) * (1 - end), () => {
    const u = between(t, price - 0.43, price + 0.42);
    diamond(c, 416 - 29 * u, 363, 112, 0.64 + Math.sin(t * 1.4) * 0.36);
    label(c, 'R$47', 814, 363, { size: 165, align: 'center', fill: '#382056' });
    label(c, 'ESTÚDIO DE BOLSO', 813, 469, { size: 23, align: 'center', face: 'mono', fill: '#512e68' });
  });
  withAlpha(c, word * (1 - end), () => {
    orbitArt(c, 643, 353, 1.12, t * 1.3);
    materialWord(c, 'POSSIBILIDADES', 640, 351, 1000,
      [13, 1, 6, 11, 10, 16][Math.floor((t - possibilities + 2) * 6.5) % 6], t, 106, false);
  });
  withAlpha(c, end, () => {
    diamond(c, 640, 277, 93, 0.71);
    label(c, 'O QUE VOCÊ VAI CONSTRUIR?', 641, 427, { size: 44, align: 'center' });
    pill(c, 'LINK NA DESCRIÇÃO', 529, 501, '#59388a', '#fff', 223);
  });
}

export function closing(c, s) {
  const { t, d, cue, actor } = s;
  const idea = cue('uma boa ideia', d * 0.48);
  const head = cue('ela nasce', d * 0.65);
  const finish = cue('e você ainda', d * 0.76);
  const pull = between(t, idea, head + 0.37);
  const name = between(t, head + 0.08, finish + 0.51);
  const blackout = between(t, d - 0.82, d - 0.14);
  backdrop(c, radial(c, 641, 386, 709, [[0, '#fff'], [0.65, '#fcf7ff'], [1, '#f0e9ff']]));
  withAlpha(c, 1 - name, () => {
    const phoneScale = mix(0.93, 0.44, pull);
    smartphone(c, 639, mix(467, 545, pull), phoneScale, -0.13, '#eadcf8');
    const light = between(t, 0.25, 1.04);
    const glowY = mix(430, 197, light);
    withAlpha(c, light, () => {
      disc(c, 640, glowY, 19, radial(c, 640, glowY, 19,
        [[0, '#7951e7'], [0.40, '#b59af2'], [1, '#ad87ff00']]));
      const u = between(t, 0.43, 3.91);
      orbitArt(c, 641, 322, u * mix(0.93, 1.37, pull), t * 0.67);
      const radius = u * (290 + pull * 220);
      for (let i = 0; i < 36; i++) {
        const a = i * 2.39996 + t * 0.10;
        const x = 641 + Math.cos(a) * radius * (0.23 + hash(i) * 0.77);
        const y = 319 + Math.sin(a) * radius * 0.48;
        if (i % 6 === 0) {
          path(c, [[x - 6, y], [x + 6, y]], '#ab78bb', 1.7);
          path(c, [[x, y - 6], [x, y + 6]], '#ab78bb', 1.7);
        } else disc(c, x, y, 1 + hash(i) * 2.7, i % 4 === 0 ? '#e0a589' : '#936ed2');
      }
      withAlpha(c, u, () => {
        c.save(); c.beginPath(); c.rect(752, 137, 244, 235); c.clip();
        planet(c, 873, 244, 63 + pull * 8, t);
        c.restore();
        actor(c, 378 - 86 * pull, 474, 0.63 + pull * 0.06, t, { hands: 0.42, look: 0.3 });
        buildingSilhouette(c, 504 - pull * 31, 299, 0.83, t);
        diamond(c, 903 + 92 * pull, 445, 58, 0.8);
      });
    });
  });
  withAlpha(c, name, () => {
    const q = between(t, head + 0.07, head + 1.41);
    orbitArt(c, 640, 358, 1.25 - q * 0.21, t * 0.27);
    label(c, 'MIOLONÁRIO', 640, 355 + 15 * (1 - q), { fill: '#30214f', size: 116,
      align: 'center', max: 990 });
    label(c, 'ENRIQUEÇA SUA MENTE', 640, 436, { fill: '#5a4680', size: 20,
      align: 'center', face: 'mono' });
  });
  withAlpha(c, blackout, () => backdrop(c, '#000'));
}

function buildingSilhouette(c, x, y, scale, t) {
  place(c, x, y, scale, -0.08, () => {
    for (let j = 0; j < 5; j++) {
      const h = 37 + 58 * hash(j + 4);
      rect(c, -69 + 29 * j, -h, 24, h, ['#9a72cf', '#bb91df', '#7c55b0'][j % 3], 3);
      for (let n = 0; n < Math.floor((h - 6) / 12); n++)
        rect(c, -63 + 29 * j, -h + 6 + n * 12, 4, 5, Math.sin(t + n + j) > 0 ? '#ffe0a1' : '#ead9f7', 1);
    }
  });
}
