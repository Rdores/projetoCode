export const ink = '#172e32';
export const cream = '#fff2d5';
export const gold = '#f8c760';
export const coral = '#c45142';
export const leaf = '#2c795e';
export const mint = '#9bd4ac';
export const blue = '#32636b';

export const esc = (value) => String(value).replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export const seq = (length, draw) => Array.from({ length }, (_, i) => draw(i)).join('\n');
export const g = (content, attrs = '') => `<g ${attrs}>${content}</g>`;
export const place = (x, y, scale, content, attrs = '') =>
  g(g(content, attrs), `transform="translate(${x} ${y}) scale(${scale})"`);
export const part = (name, content, attrs = '') => g(content, `data-part="${name}" ${attrs}`);
export const path = (d, fill, stroke = 'none', width = 3, attrs = '') =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`;
export const rect = (x, y, w, h, fill, r = 0, attrs = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${attrs}/>`;
export const ellipse = (x, y, rx, ry, fill, attrs = '') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${attrs}/>`;
export const line = (x, y, xx, yy, color = ink, w = 3, attrs = '') =>
  path(`M${x} ${y}L${xx} ${yy}`, 'none', color, w, attrs);
export function text(x, y, value, size, fill = ink, options = '') {
  return `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" ${options}>${esc(value)}</text>`;
}
export const middle = 'text-anchor="middle"';
export const body = 'class="body"';
export const centerBody = `${middle} ${body}`;
export const note = (x, y, value, fill = ink) => text(x, y, value, 23, fill, body);
export const mark = (x, y, value, fill = ink) =>
  text(x, y, value, 26, fill, 'class="label"');
export const sky = (top, bottom) => `<defs><linearGradient id="sky" x2="0%" y2="100%"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>${rect(0, 0, 720, 1280, 'url(#sky)')}`;
export const dots = (color, count = 90) => seq(count, (i) =>
  ellipse((i * 137.57) % 720, (i * 241.71) % 1280, i % 5 === 0 ? 1.8 : 0.9, 1.2, color, 'opacity=".28"'));
export const sun = (x, y, r, color) =>
  ellipse(x, y, r * 1.25, r * 1.25, color, 'opacity=".15"') + ellipse(x, y, r, r, color);
export const shadow = (x, y, w, h = 12) => ellipse(x, y, w, h, ink, 'opacity=".2"');

export function skyline(x, y, color, lit, count = 12) {
  return g(seq(count, (i) => {
    const h = 53 + (i * 41) % 149;
    const w = i % 3 === 0 ? 55 : 39;
    return rect(i * 56, -h, w, h + 2, color) + seq(Math.floor(h / 28), (j) =>
      rect(i * 56 + 9 + (j % 2) * 8, -h + 15 + 22 * j, 6, 9, lit, 1, 'opacity=".42"'));
  }), `transform="translate(${x} ${y})"`);
}

export function house(wall = '#e79b71', roof = '#813e47', side = '#a65444') {
  return shadow(121, 166, 119, 12)
    + path('M147 62L223 27V132L147 168Z', side, ink)
    + path('M14 64L82 17L153 63V167H14Z', wall, ink)
    + path('M2 65L77 8L150 0L231 24L154 76L83 27L10 77Z', roof, ink, 4)
    + path('M83 27L154 76L231 24M111 22L177 54M143 13L199 40', 'none', '#fff2d5', 2, 'opacity=".38"')
    + rect(30, 91, 39, 39, '#fed6a1', 2, `stroke="${ink}" stroke-width="3"`)
    + line(49, 93, 49, 128) + line(31, 110, 68, 110)
    + rect(89, 87, 40, 80, ink, 4) + rect(96, 96, 27, 71, '#487676', 3)
    + ellipse(117, 133, 3.7, 3.7, gold)
    + path('M164 99L204 78V113L164 134Z', '#f9db9e', ink)
    + line(184, 89, 184, 123) + line(164, 117, 204, 96)
    + path('M11 163H154V168H11Z', cream);
}

export function tower(color = '#557e83', light = '#f4cf8d') {
  return shadow(79, 176, 76) + path('M97 17L152 1V143L97 177Z', '#28505a', ink, 3)
    + path('M8 10L97 17V177L8 160Z', color, ink, 3)
    + path('M8 10L65 0L152 1L97 17Z', '#a7b6a4', ink, 3)
    + seq(4, (i) => seq(3, (j) => path(`M${20 + j * 24} ${34 + i * 31 + j * 2}l15 2v16l-15 -2Z`, light)));
}

export function token(fill = gold) {
  return ellipse(0, 6, 26, 25, '#946339', `stroke="${ink}" stroke-width="3"`)
    + ellipse(0, 0, 26, 25, fill, `stroke="${ink}" stroke-width="3"`)
    + ellipse(0, 0, 19, 18, 'none', `stroke="${ink}" stroke-width="1.3" opacity=".55"`)
    + path('M0 -13L10 -3L0 12L-10 -3Z', cream, ink, 1.8);
}

export function crate(color = leaf) {
  return shadow(80, 107, 83) + path('M96 43L158 17V86L96 110Z', '#285650', ink, 3)
    + path('M4 25L61 1L158 17L96 43Z', '#93bb8c', ink, 3)
    + path('M4 25L96 43V110L4 90Z', color, ink, 3)
    + path('M17 42L82 57V80L17 66Z', cream)
    + path('M25 52L56 59M25 59L48 64', 'none', ink, 2);
}

export function certificate() {
  return rect(0, 6, 138, 100, '#773f44', 5, `stroke="${ink}" stroke-width="3"`)
    + rect(0, 0, 138, 100, cream, 5, `stroke="${ink}" stroke-width="3"`)
    + rect(10, 10, 118, 80, 'none', 2, `stroke="${leaf}" stroke-width="2.5"`)
    + path('M20 69L46 50L68 60L108 26M91 27L108 26L108 43', 'none', leaf, 5)
    + line(20, 25, 58, 25, '#b98b68', 3);
}

export function tree(color = leaf) {
  return shadow(0, 123, 45, 7) + path('M-3 124L-1 56L7 57L8 124Z', '#744b3d', ink, 2)
    + path('M-49 75Q-65 51 -44 33Q-40 2 -12 4Q15 -8 31 16Q55 24 49 53Q64 81 38 91Q-11 111 -49 75Z', color, ink, 3)
    + path('M-27 80Q-5 87 9 74M-30 50Q-26 35 -12 31', 'none', cream, 2, 'opacity=".38"');
}

export function stairs(color = '#d88257', edge = '#995c48') {
  return path('M0 140H174V111H319V80H478V49H720V240H0Z', color)
    + path('M174 111H319V131H174ZM319 80H478V100H319ZM478 49H720V69H478Z', edge)
    + path('M0 140H174V111H319V80H478V49H720', 'none', ink, 4);
}

export function bread() {
  return ellipse(80, 100, 82, 20, '#fff2d5', `stroke="${ink}" stroke-width="3"`)
    + path('M21 89Q7 67 35 40Q84 3 124 30Q155 44 142 80Q96 106 21 89Z', '#d38749', ink, 4)
    + path('M49 34L66 59M73 25L91 51M99 26L116 47', 'none', cream, 7);
}

export function bag(color = '#dfa557') {
  return path('M17 49Q13 11 37 11Q58 13 55 49M62 49Q59 11 81 11Q102 15 100 49', 'none', ink, 4)
    + path('M9 43H106L117 140H1Z', color, ink, 4)
    + path('M80 43H106L117 140H88Z', '#a36541', ink, 3)
    + path('M36 91L52 73L69 91L52 111Z', cream);
}

export function book() {
  return path('M2 22Q40 3 79 22Q116 2 158 22L155 121Q112 110 79 128Q43 108 4 121Z', cream, ink, 4)
    + line(79, 22, 79, 124, coral, 3)
    + path('M19 48Q44 40 63 48M19 66Q44 58 63 66M19 84Q44 76 63 84M94 48Q116 40 140 48M94 66Q116 58 140 66M94 84Q116 76 140 84', 'none', '#837d65', 3);
}

export function plus(size, color) {
  return path(`M${size / 3} 0h${size / 3}v${size / 3}h${size / 3}v${size / 3}h-${size / 3}v${size / 3}h-${size / 3}v-${size / 3}h-${size / 3}v-${size / 3}h${size / 3}Z`, color);
}
