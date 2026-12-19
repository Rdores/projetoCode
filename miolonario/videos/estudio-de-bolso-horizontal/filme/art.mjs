export const W = 1280;
export const H = 720;
export const PALETTE = {
  ink: '#19132d', violet: '#603bdb', lavender: '#ede7ff', peach: '#ffc49e',
  orange: '#ff7144', lime: '#d9ef9e', plum: '#251941', paper: '#fff9f1',
  cream: '#fff4dd', blue: '#242f57', muted: '#62597e'
};
export const TAU = 2 * Math.PI;
export const clamp = (x) => Math.min(1, Math.max(0, x));
export const mix = (a, b, p) => a + (b - a) * p;
export const smooth = (p) => { const x = clamp(p); return x * x * (3 - 2 * x); };
export const out = (p) => 1 - (1 - clamp(p)) ** 3;
export const between = (t, a, b) => smooth((t - a) / Math.max(0.04, b - a));
export const hash = (n) => ((Math.imul(n + 911, 2654435761) >>> 0) % 997) / 997;
export const phase = (t, start, end, fade = 0.24) =>
  between(t, start, start + fade) * (1 - between(t, end - fade, end));

const sans = '"DejaVu Sans",sans-serif';
const serif = '"DejaVu Serif",serif';
const mono = '"DejaVu Sans Mono",monospace';

export function label(c, value, x, y, {
  size = 22, fill = PALETTE.ink, align = 'left', face = 'sans', weight = 700, italic = false,
  max, stroke, strokeWidth = 1
} = {}) {
  c.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${{ sans, serif, mono }[face]}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillStyle = fill;
  if (stroke) {
    c.lineJoin = 'round';
    c.lineWidth = strokeWidth;
    c.strokeStyle = stroke;
    c.strokeText(value, x, y, max ?? W);
  }
  c.fillText(value, x, y, max ?? W);
  return c.measureText(value).width;
}

export function path(c, points, stroke, width = 1, fill = null) {
  c.beginPath();
  points.forEach(([x, y], index) => index ? c.lineTo(x, y) : c.moveTo(x, y));
  if (fill) {
    c.closePath();
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = width;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.stroke();
  }
}

export function rect(c, x, y, w, h, fill, r = 0, stroke = null, lineWidth = 1) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lineWidth; c.stroke(); }
}

export function disc(c, x, y, r, fill, stroke = null, width = 1) {
  c.beginPath();
  c.arc(x, y, Math.max(0, r), 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
}

export function ellipse(c, x, y, rx, ry, angle, fill, stroke = null, width = 1) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, angle, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
}

export function withAlpha(c, amount, draw) {
  if (amount < 0.002) return;
  c.save();
  c.globalAlpha *= clamp(amount);
  draw();
  c.restore();
}

export function place(c, x, y, scale, rotation, draw) {
  c.save();
  c.translate(x, y);
  c.rotate(rotation);
  c.scale(scale, scale);
  draw();
  c.restore();
}

export function linear(c, x, y, x2, y2, stops) {
  const gradient = c.createLinearGradient(x, y, x2, y2);
  stops.forEach(([at, color]) => gradient.addColorStop(at, color));
  return gradient;
}

export function radial(c, x, y, radius, stops) {
  const gradient = c.createRadialGradient(x, y, 0, x, y, radius);
  stops.forEach(([at, color]) => gradient.addColorStop(at, color));
  return gradient;
}

export function backdrop(c, color) {
  c.fillStyle = color;
  c.fillRect(0, 0, W, H);
}

export function grid(c, x, y, w, h, step = 32, fill = '#5b4778', alpha = 0.14) {
  c.save();
  c.globalAlpha *= alpha;
  c.beginPath();
  for (let i = 0; i <= w; i += step) { c.moveTo(x + i, y); c.lineTo(x + i, y + h); }
  for (let i = 0; i <= h; i += step) { c.moveTo(x, y + i); c.lineTo(x + w, y + i); }
  c.strokeStyle = fill;
  c.lineWidth = 1;
  c.stroke();
  c.restore();
}

export function frame(c, section, detail, dark = false) {
  const fg = dark ? '#f3eaff' : '#42335a';
  const rule = dark ? '#5e4b79' : '#b9a7c7';
  path(c, [[77, 104], [1203, 104]], rule);
  path(c, [[77, 617], [1203, 617]], rule);
  label(c, section, 78, 80, { size: 18, face: 'mono', fill: fg });
  label(c, detail, 1202, 80, { size: 18, face: 'mono', fill: fg, align: 'right' });
  for (const x of [80, 1200]) {
    for (const y of [123, 598]) {
      path(c, [[x, y + (y > 350 ? -12 : 12)], [x, y], [x + (x > 600 ? -12 : 12), y]], rule);
    }
  }
}

export function pill(c, value, x, y, fill = PALETTE.ink, ink = 'white', width = 0) {
  c.font = `700 17px ${mono}`;
  const w = width || c.measureText(value).width + 34;
  rect(c, x, y, w, 37, fill, 18);
  label(c, value, x + w / 2, y + 19, { size: 17, face: 'mono', fill: ink, align: 'center' });
}

export function orbitArt(c, x, y, scale, time, dark = false) {
  const wire = dark ? '#9b80ec' : '#795b9f';
  place(c, x, y, scale, 0, () => {
    const a = 0.15 * Math.sin(time * 0.9);
    ellipse(c, 0, 0, 380, 122, a - 0.21, null, wire, 1.4);
    c.save();
    c.setLineDash([2, 7]);
    ellipse(c, 0, 0, 371, 112, 0.28 + a, null, wire, 1.5);
    c.restore();
    for (let i = 0; i < 3; i++) {
      const th = time * (0.62 + i * 0.1) + 2.05 * i;
      place(c, 0, 0, 1, a - 0.21, () =>
        disc(c, 380 * Math.cos(th), 122 * Math.sin(th), 7 + i * 3,
          [PALETTE.orange, PALETTE.violet, dark ? '#cfe39a' : '#59336d'][i]));
    }
  });
}

export function selection(c, x, y, w, h, guides = false) {
  c.save();
  if (guides) {
    c.setLineDash([4, 5]);
    const mid = y + h / 2;
    path(c, [[80, mid], [x, mid]], '#8170b7');
    path(c, [[x + w, mid], [1200, mid]], '#8170b7');
    c.setLineDash([]);
  }
  rect(c, x, y, w, h, null, 2, '#603bdb', 2);
  for (const [u, v] of [[0, 0], [0.5, 0], [1, 0], [1, 0.5], [1, 1], [0.5, 1], [0, 1], [0, 0.5]]) {
    rect(c, x + w * u - 4, y + h * v - 4, 8, 8, '#fff', 1, '#603bdb', 1.7);
  }
  c.restore();
}

export function pointer(c, x, y, click = 0, color = PALETTE.ink) {
  if (click > 0 && click < 1) withAlpha(c, 1 - click, () =>
    disc(c, x, y, 9 + 19 * click, null, '#8059fa', 2));
  path(c, [[x, y], [x + 10, y + 33], [x + 16, y + 22], [x + 28, y + 20]],
    'white', 2.3, color);
}

export function trash(c, x, y, pressed = false) {
  rect(c, x, y, 55, 46, pressed ? '#cdb9ff' : '#fff', 11, '#603bdb', 1.5);
  const ink = '#382080';
  path(c, [[x + 18, y + 17], [x + 37, y + 17]], ink, 1.8);
  path(c, [[x + 21, y + 18], [x + 23, y + 33], [x + 33, y + 33], [x + 35, y + 18]], ink, 1.8);
  path(c, [[x + 24, y + 16], [x + 24, y + 12], [x + 31, y + 12], [x + 31, y + 16]], ink, 1.8);
}

export function smartphone(c, x, y, scale = 1, angle = 0, screen = null) {
  place(c, x, y, scale, angle, () => {
    rect(c, -71, -125, 154, 262, '#20223d', 25);
    rect(c, -77, -137, 154, 265, '#141424', 25, '#817aa8', 3);
    rect(c, -66, -125, 132, 240, typeof screen === 'string' ? screen : '#e7defb', 18);
    if (typeof screen === 'function') {
      c.save();
      c.beginPath(); c.roundRect(-66, -125, 132, 240, 18); c.clip();
      screen();
      c.restore();
    }
    rect(c, -19, -118, 38, 7, '#303147', 4);
    rect(c, -28, 105, 56, 4, '#77658c', 3);
  });
}

export function diamond(c, x, y, s, energy = 0.5) {
  const verts = [[-s, -s * 0.19], [-s * 0.55, -s * 0.69], [s * 0.54, -s * 0.69],
    [s, -s * 0.19], [0, s * 0.92]];
  place(c, x, y, 1, 0, () => {
    const facets = [
      [[0, 1, 4], '#6b46b9'], [[1, 2, 4], '#a388ef'], [[2, 3, 4], '#4a258b'],
      [[0, 1, 2, 3], '#e6d7ff']
    ];
    for (const [indices, fill] of facets) path(c, indices.map((i) => verts[i]), '#462783', 1.7, fill);
    path(c, [[-s * 0.55, -s * 0.69], [0, -s * 0.19], [s * 0.54, -s * 0.69],
      [s, -s * 0.19], [0, -s * 0.19], [0, s * 0.92]], '#f0e8ff', 1.7);
    withAlpha(c, energy, () => {
      disc(c, -s * 0.37, -s * 0.42, 3, 'white');
      path(c, [[-s * 0.37 - 11, -s * 0.42], [-s * 0.37 + 11, -s * 0.42]], '#fff', 1.5);
      path(c, [[-s * 0.37, -s * 0.42 - 11], [-s * 0.37, -s * 0.42 + 11]], '#fff', 1.5);
    });
  });
}

export function cubic(points, p) {
  const a = 1 - p;
  return [0, 1].map((axis) =>
    a ** 3 * points[0][axis] + 3 * a ** 2 * p * points[1][axis] +
    3 * a * p ** 2 * points[2][axis] + p ** 3 * points[3][axis]);
}

export function route(c, points, t, active, color = '#704ae2') {
  c.beginPath();
  c.moveTo(...points[0]);
  c.bezierCurveTo(...points[1], ...points[2], ...points[3]);
  c.strokeStyle = color;
  c.lineWidth = 2.4;
  c.stroke();
  if (!active) return;
  const p = ((t % 1) + 1) % 1;
  const [x, y] = cubic(points, p);
  disc(c, x, y, 8, radial(c, x, y, 8, [[0, 'white'], [0.25, '#ecd9ff'], [1, '#9f74ff00']]));
  disc(c, x, y, 3.4, 'white', color, 1.2);
}
