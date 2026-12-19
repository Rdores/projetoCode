import {
  W, H, PALETTE as P, TAU, clamp, mix, smooth, out, between, hash, phase,
  label, path, rect, disc, ellipse, withAlpha, place, linear, radial, backdrop, grid, frame,
  pill, orbitArt, selection, pointer, trash, smartphone, cubic, route
} from './art.mjs';
import { materialWord } from './early.mjs';

const BOARD_COLORS = ['#dccef8', '#865fc4', '#5e6b98', '#d39175', '#6c9e90', '#d7b666', '#392d67'];

function layer(c, x, y, w, h, color, surface) {
  const a = [x - w * 0.61, y - h * 0.15];
  const b = [x + w * 0.38, y - h * 0.66];
  const d = [x - w * 0.38, y + h * 0.69];
  const e = [x + w * 0.61, y + h * 0.19];
  path(c, [a, d, [d[0], d[1] + 10], [a[0], a[1] + 10]], '#2d214e', 1.2, '#392954');
  path(c, [d, e, [e[0], e[1] + 10], [d[0], d[1] + 10]], '#2d214e', 1.2, '#51426b');
  path(c, [a, b, e, d], '#312753', 2.2, color);
  if (surface) {
    c.save();
    c.transform(w / 200, -h / 380, w / 910, h / 171, a[0], a[1]);
    surface();
    c.restore();
  }
}

function job(c, name, x, y, w, color, dark = false) {
  rect(c, x, y, w, 47, color, 9, dark ? '#a18acb' : '#5e4889', 1.5);
  disc(c, x + 16, y + 23.5, 4, dark ? '#f3ba94' : P.violet);
  label(c, name, x + 29, y + 24, { size: 16, face: 'mono', fill: dark ? '#f8ebff' : P.ink, max: w - 39 });
}

export function overloaded(c, s) {
  const { t, d, cue, actor } = s;
  const ramAt = cue('quatro gigabytes', d * 0.28);
  const gigAt = cue('dois gigahertz', d * 0.44);
  const slow = cue('meu celular é lento', d * 0.58);
  const stackAt = cue('a maioria', d * 0.67);
  const build = out((t - 0.15) / 1.34);
  const trouble = between(t, slow - 0.40, slow + 0.61);
  backdrop(c, linear(c, 0, 0, W, H, [[0, '#ede6ff'], [1, '#d6d8f0']]));
  frame(c, 'HARDWARE', '07 / O CELULAR FRACO');
  grid(c, 79, 126, 1121, 467, 38);
  withAlpha(c, 1 - trouble, () => {
    const view = 640 + Math.sin(t * 0.28) * 34;
    for (let i = 6; i >= 0; i--) {
      const y = 374 + (i - 3) * (12 + 47 * build);
      layer(c, view - (i - 3) * 7, y, 402, 145, BOARD_COLORS[i], () => {
        if (i === 0) {
          rect(c, 12, 9, 173, 111, '#211e43', 8);
          for (let n = 0; n < 3; n++) rect(c, 23, 29 + n * 23, 126 - 14 * n, 7, '#b18ee9', 4);
        } else if (i === 2 || i === 3) {
          rect(c, 22, 18, 140, 88, i === 2 ? '#8e9ec4' : '#4a372e', 4);
          rect(c, 103, 29, 32, 29, '#d8d2e4', 3);
          for (let n = 0; n < 7; n++) rect(c, 26 + n * 19, 76, 10, 15, '#c6b3e0', 2);
        } else if (i === 4 || i === 5) {
          for (let n = 0; n < 9; n++) path(c,
            [[n * 20 + 13, 5], [n * 20 + 13, 64], [n * 20 + 21, 78], [n * 20 + 21, 120]], '#d5cde5', 1);
        }
      });
      const lx = i % 2 ? 300 : 955;
      const anchor = i % 2 ? view - 228 : view + 220;
      withAlpha(c, between(build, 0.38 + i * 0.06, 0.52 + i * 0.06), () => {
        path(c, [[anchor, y], [mix(anchor, lx, 0.62), y], [lx, y - 14]], '#665483', 1.4);
        disc(c, anchor, y, 3.3, P.violet);
        label(c, ['TELA', 'CARCAÇA', 'BATERIA', 'PLACA', 'PROCESSADOR', 'MEMÓRIA', 'ARMAZENAMENTO'][i],
          lx + (i % 2 ? -10 : 10), y - 17, { size: 16, align: i % 2 ? 'right' : 'left', face: 'mono' });
      });
    }
    withAlpha(c, between(t, ramAt, ramAt + 0.38), () => {
      label(c, '4 GB', 110, 215, { size: 75, fill: '#4e3387' });
      label(c, 'MEMÓRIA RAM', 114, 268, { size: 17, face: 'mono' });
    });
    withAlpha(c, between(t, gigAt, gigAt + 0.37), () => {
      label(c, '≈ 2 GHz', 1165, 446, { size: 62, align: 'right', fill: '#4e3387' });
      label(c, 'PROCESSADOR', 1162, 492, { size: 17, align: 'right', face: 'mono' });
    });
  });
  withAlpha(c, trouble, () => {
    const crash = between(t, stackAt + 0.42, stackAt + 1.09);
    smartphone(c, 971, 420, 0.87, -0.07 + 0.05 * Math.sin(Math.floor(t * 6)));
    rect(c, 895, 228, 175, 45, '#f6ab98', 7);
    label(c, 'SOBRECARGA', 982, 251, { size: 16, align: 'center', face: 'mono' });
    const actorX = 657 - crash * 32;
    place(c, actorX, 527, 1, -0.21 * crash, () => {
      rect(c, -46, -96, 92, 73, '#9079cd', 10, '#322558', 3);
      for (let n = 0; n < 5; n++) {
        rect(c, -60, -87 + n * 13, 14, 5, '#635183', 2);
        rect(c, 46, -87 + n * 13, 14, 5, '#635183', 2);
      }
      path(c, [[-22, -23], [-27, -8], [-39, 0]], '#322558', 7);
      path(c, [[21, -23], [27, -8], [40, 0]], '#322558', 7);
      path(c, [[-44, -62], [-70, -80], [-48, -116]], '#322558', 7);
      path(c, [[44, -63], [68, -81], [48, -117]], '#322558', 7);
      ellipse(c, -14, -68, 5.6, 8, 0, '#fff5d9'); ellipse(c, 13, -68, 5.6, 8, 0, '#fff5d9');
      disc(c, -14, -68, 2.6, '#291b46'); disc(c, 13, -68, 2.6, '#291b46');
      ellipse(c, 0, -46, 10, 6, 0, '#362451');
    });
    const labels = ['RENDERIZAÇÃO', 'ANIMAÇÕES', 'COMPOSIÇÃO', 'ÁUDIO', 'EFEITOS'];
    for (let i = 0; i < labels.length; i++) {
      const land = between(t, slow - 0.92 + i * 0.21, slow - 0.39 + i * 0.27);
      const spread = crash * (i + 1) / 5;
      const x = mix(138 + 15 * i, 520 + (i % 2) * 20, land) - spread * (196 + i * 31);
      const y = mix(512 - i * 54, 363 - i * 43, land) + spread * (117 + 43 * i);
      place(c, x, Math.min(534 + i * 7, y), 1, spread * (i % 2 ? -0.38 : 0.41),
        () => job(c, labels[i], 0, 0, 208, BOARD_COLORS[i]));
    }
  });
}

function server(c, x, y, size, t) {
  place(c, x, y, size, 0, () => {
    for (let i = 0; i < 4; i++) {
      const h = -70 + 40 * i;
      path(c, [[-94, h], [-63, h - 14], [114, h - 14], [94, h]], '#695098', 1.2, '#ae91eb');
      path(c, [[94, h], [114, h - 14], [114, h + 18], [94, h + 31]], '#695098', 1.2, '#8863c1');
      rect(c, -94, h, 188, 31, '#443165', 4, '#a286cd', 1.6);
      for (let j = 0; j < 4; j++) disc(c, -78 + j * 13, h + 15, 3.8,
        Math.sin(t * 6 + i + j) > 0 ? '#e5f099' : '#966abb');
      for (let j = 0; j < 3; j++) rect(c, 23 + j * 20, h + 13, 13, 4, '#cdb7f8', 2);
    }
  });
}

export function offload(c, s) {
  const { t, d, cue } = s;
  const lift = cue('tirar esse peso', d * 0.12);
  const remote = cue('pela internet', d * 0.56);
  const free = cue('isso significa', d * 0.68);
  const expanded = between(t, remote - 0.55, remote + 0.65);
  backdrop(c, linear(c, 0, 0, W, H, [[0, '#f8e9f6'], [1, '#e2d8ff']]));
  grid(c, 82, 122, 1120, 478, 41);
  frame(c, 'FLUXO DE TRABALHO', '08 / TIRANDO O PESO');
  const left = 268;
  const right = 996;
  ellipse(c, left, 553, 129, 17, 0, '#a289cd41');
  smartphone(c, left, 375, 0.93, -0.13, '#e6dcff');
  server(c, right, 370, 1.04, t);
  label(c, 'NO APARELHO', left, 566, { size: 18, align: 'center', face: 'mono' });
  label(c, 'PROCESSAMENTO EXTERNO', right + 2, 561, { size: 17, align: 'center', face: 'mono' });
  for (let j = 0; j < 4; j++) {
    const y = 305 + j * 46;
    const points = [[left + 76, 377], [490, y - 159], [770, y + 70], [right - 100, y]];
    const back = [[right - 88, y + 1], [754, 488 + j * 12], [498, 493 + j * 12], [left + 54, 431]];
    const p = ((t - lift - 0.26 * j) / (2.7 - expanded * 0.55));
    const u = p - Math.floor(p);
    withAlpha(c, between(t, lift + j * 0.24, lift + j * 0.24 + 0.54), () => {
      route(c, points, u, p >= 0, '#7951cf');
      if (expanded > 0.01) withAlpha(c, expanded, () => route(c, back, u, p >= 0, '#aa70a0'));
      const [x, posY] = cubic(points, u);
      const [bx, by] = cubic(back, (u + 0.39) % 1);
      withAlpha(c, phase(u, 0.075, 0.99, 0.14), () =>
        place(c, x, posY, 0.78, 0, () =>
          job(c, ['TAREFA', 'ÁUDIO', 'MOVIMENTO', 'EDIÇÃO'][j], -63, -22, 126, '#eadfff')));
      if (expanded > 0.5) {
        disc(c, bx, by, 11, '#e3efb7', '#66856b', 1.5);
        path(c, [[bx - 4, by], [bx - 1, by + 3], [bx + 5, by - 4]], '#344835', 1.5);
      }
    });
  }
  withAlpha(c, between(t, free, free + 0.56), () =>
    pill(c, 'O PESO FICA EM OUTRO LUGAR', 455, 159, '#523494', '#fff'));
}

const projects = ['APLICATIVO', 'SITE', 'ARQUIVOS', 'MOTION', 'PERSONAGEM', 'TAREFAS'];

function previewTile(c, x, y, w, h, index, progress, t, actor) {
  rect(c, x, y, w, h, '#eee6ff', 14, '#9d80d5', 1.6);
  rect(c, x + 9, y + 8, w - 18, h - 43, '#352353', 7);
  const bx = x + w / 2;
  const by = y + (h - 38) / 2;
  c.save();
  c.beginPath();
  c.roundRect(x + 9, y + 8, w - 18, h - 43, 7);
  c.clip();
  if (index === 0) {
    smartphone(c, bx, by + 8, 0.26 * progress, -0.15, '#c9b4f4');
    for (let i = 0; i < 6; i++) rect(c, bx - 13 + i % 2 * 14, by - 15 + Math.floor(i / 2) * 13,
      9 * progress, 9 * progress, i % 2 ? '#fbad8c' : '#684baa', 2);
  } else if (index === 1 || index === 2 || index === 5) {
    for (let i = 0; i < 4; i++) {
      const grow = clamp(progress * 1.6 - i * 0.14);
      rect(c, x + w * 0.22, y + 20 + i * 13, w * (0.28 + hash(i) * 0.33) * grow, 6,
        i % 3 ? '#a98dd2' : '#f4b498', 3);
      if (index === 2) rect(c, x + w * 0.13, y + 18 + i * 13, 13 * grow, 10, '#f3d0a3', 2);
    }
  } else if (index === 3) {
    orbitArt(c, bx, by + 8, 0.17 * progress, t, true);
  } else {
    actor(c, bx, y + h - 23, 0.27 * progress, t, { hands: 0.5 + 0.3 * Math.sin(t * 2) });
  }
  c.restore();
  label(c, projects[index], bx, y + h - 17, { size: 14, align: 'center', face: 'mono' });
}

export function agents(c, s) {
  const { t, d, cue, actor } = s;
  const more = cue('mas vai muito', d * 0.34);
  const ai = cue('agentes de inteligência', d * 0.44);
  const apps = cue('desenvolver aplicativos', d * 0.66);
  const word = cue('uma das possibilidades', d * 0.91);
  const enter = between(t, more - 0.04, more + 0.73);
  const show = between(t, apps - 0.28, apps + 0.53);
  const last = between(t, word - 0.33, word + 0.45);
  backdrop(c, radial(c, 632, 330, 745, [[0, '#432f67'], [1, '#19142c']]));
  grid(c, 80, 120, 1120, 480, 35, '#a481d0', 0.23);
  frame(c, 'DO PEDIDO AO PROJETO', '09 / AGENTES DE IA', true);
  withAlpha(c, 1 - enter, () => {
    const width = 670 + 310 * enter;
    rect(c, 640 - width / 2, 182 - 44 * enter, width, 341 + 100 * enter, '#e8dafa', 24, '#a17fd1', 2);
    label(c, 'UM GERADOR DE VÍDEOS?', 640, 244, { size: 35, align: 'center' });
    rect(c, 444 - 123 * enter, 331, 392 + 246 * enter, 93, '#613dc0', 21);
    label(c, 'GERAR VÍDEO', 640, 378, { size: 36, align: 'center', fill: '#fff' });
    const move = between(t, 0.48, Math.max(1.05, more - 0.05));
    const scan = between(t, 0.88, Math.max(1.40, more - 0.32));
    rect(c, 445, 430, 391, 3, '#c8b6e2', 2);
    rect(c, 445, 430, Math.max(0.01, 391 * scan), 3, '#8b64ce', 2);
    pointer(c, mix(951, 705, move), mix(515, 386, move), (t - more + 0.03) * 3.0);
  });
  withAlpha(c, enter * (1 - show), () => {
    const titles = ['OBJETIVO', 'ARQUIVOS', 'CÓDIGO', 'TESTE', 'CORREÇÃO'];
    for (let i = 0; i < 5; i++) {
      const x = 211 + 213 * i;
      const y = 397 - 54 * Math.sin(Math.PI * i / 4);
      const arrive = between(t, ai - 0.45 + i * 0.23, ai + 0.05 + i * 0.23);
      withAlpha(c, arrive, () => {
        disc(c, x, y, 45, i % 2 ? '#c4aded' : '#f6bb9b', '#f1e4ff', 2);
        label(c, String(i + 1).padStart(2, '0'), x, y, { size: 27, align: 'center', face: 'mono' });
        label(c, titles[i], x, y + 68, { fill: '#f9e9ff', size: 16, align: 'center', face: 'mono' });
        if (i < 4) route(c, [[x + 48, y], [x + 99, y - 22],
          [x + 122, y + 9], [x + 163, 397 - 54 * Math.sin(Math.PI * (i + 1) / 4)]], t * 0.98 - i * 0.26, true, '#b990ee');
      });
    }
    label(c, 'RESPONDER  →  EXECUTAR', 640, 200, { size: 36, fill: '#f3dfff', align: 'center' });
  });
  withAlpha(c, show * (1 - last), () => {
    for (let i = 0; i < 6; i++) {
      const p = between(t, apps - 0.28 + i * 0.36, apps + 0.46 + i * 0.36);
      withAlpha(c, p, () =>
        previewTile(c, 229 + (i % 3) * 278, 180 + Math.floor(i / 3) * 185 + (1 - p) * 24,
          258, 161, i, p, t, actor));
    }
  });
  withAlpha(c, last, () => {
    orbitArt(c, 640, 354, 1.18, t * 1.8, true);
    materialWord(c, 'POSSIBILIDADES', 640, 354, 997,
      [8, 0, 5, 9, 15, 1][Math.floor(Math.max(0, t - word + 0.35) * 5.7) % 6], t, 105, false);
  });
}
