import { flatKit } from '../../engine/flat-kit.mjs';
import { scene2d } from '../../engine/scene2d.mjs';
import { actor } from '../001-riqueza-mundial/src/rigs.mjs';
import { ellipse, g, line, path, rect, text } from '../001-riqueza-mundial/src/art.mjs';

const ink = '#293B40';
const gold = '#E8B94E';
const sky = '#C6DFE5';
const cream = '#FFEFCE';
const kit = flatKit({ ink, wall: '#E8C49A', roof: '#AA6557', glass: '#A9C7C5', door: '#65877D' });
const outline = `stroke="${ink}" stroke-width="3"`;
const center = 'text-anchor="middle"';
const part = (name, svg) => g(svg, `data-detail="${name}"`);
const at = (x, y, svg) => g(svg, `transform="translate(${x} ${y})"`);

function cloud(x, y, size) {
  return g(path('M0 22Q2 10 18 10Q28-7 45 3Q57-3 69 10Q91 7 97 22Q68 30 0 22Z', '#E5EEF0'),
    `transform="translate(${x} ${y}) scale(${size})"`);
}

function heading(lines, light = false) {
  return at(86, 196, line(0, 12, 26, 12, light ? gold : '#936443', 4)
    + text(42, 20, 'MIOLONÁRIO  /  001', 22, light ? '#F0D9AC' : '#435D5D', 'class="eyebrow"')
    + lines.map(([value, y, size], i) => text(0, y, value, size,
      light ? (i ? gold : cream) : '#20383A', 'class="headline"')).join(''));
}

export function coin(size = 1) {
  return g(ellipse(0, 3, 26, 26, '#AF743B', outline)
    + ellipse(0, 0, 25, 25, gold, outline)
    + ellipse(0, 0, 18.4, 18.4, '#F4CF74', 'stroke="#B77F39" stroke-width="1.5"')
    + path('M6-7C3-11-7-9-7-4C-7 1 7-1 7 5C7 10-3 11-8 7M0-12V12', 'none', '#764B2C', 2.3),
    `transform="scale(${size})"`);
}

function gleam(x, y, size = 1, fill = cream) {
  return g(path('M0-10Q2-2 10 0Q2 2 0 10Q-2 2-10 0Q-2-2 0-10Z', fill),
    `transform="translate(${x} ${y}) scale(${size})"`);
}

function tree(scene, id, x, h, w, color, ground) {
  const shape = kit.tree({ h, w, color });
  const [trunk, crown] = shape.svg.split(/(?=<path)/);
  const foliage = crown
    + path(`M${-w * .32} ${-h * .64}q${w * .07} -15 ${w * .16} -19M${w * .12} ${-h * .49}q${w * .12} -1 ${w * .18} -9`,
      'none', '#A4BB8B', 4);
  scene.add({ id, x, on: ground, foot: shape.foot, solid: shape.solid, layer: 2,
    svg: trunk + path(`M0 -6V${-h * .44}`, 'none', '#A77553', 2)
      + at(0, -h * .44, part('crown', at(0, h * .44, foliage))) });
}

function house(scene, id, x, w, h, r, colors = {}, layer = 1) {
  const shape = flatKit({ ink, wall: '#E8C49A', roof: '#AA6557', glass: '#A9C7C5', door: '#65877D', ...colors })
    .house({ w, h, r });
  const details = path(`M0-12H${w}M${w * .12} ${-h * .62}h${w * .27}m${w * .22} 0h${w * .27}
    M${w * .255} ${-h * .77}v${h * .3}m${w * .49} 0v${-h * .3}`, 'none', '#617877', 2)
    + path(`M${w * .39 + 9} -12v${-h * .55 + 24}h${w * .22 - 18}v${h * .55 - 24}`, 'none', '#B5C4A4', 2)
    + ellipse(w * .56, -h * .27, 4, 4, gold, 'stroke="#5A5544" stroke-width="1.5"')
    + rect(w * .365, -8, w * .27, 8, '#A98C72', 2, outline)
    + path(`M15 ${-h - 5}L${w / 2} ${-h - r + 10}L${w - 15} ${-h - 5}`, 'none', '#E1A084', 2.5);
  scene.add({ id, x, on: 'lots', layer, foot: shape.anchors.base, svg: shape.svg + details,
    solid: { halfWidth: w / 2, halfDepth: 0.22 } });
}

function neighborhood(curb, lot, park) {
  const scene = scene2d();
  const street = kit.floor({ y: curb, color: '#718887', background: sky });
  const sidewalk = kit.floor({ y: lot, color: '#E7D1AE', background: sky });
  const verge = kit.floor({ y: park });
  scene.support('sidewalk', { line: kit.floor({ y: curb - 12 }).line, depth: 3 });
  scene.support('lots', { line: sidewalk.line, depth: 1 });
  scene.support('verge', { line: verge.line, depth: 1.5 });
  const paving = [45, 203, 359, 515, 673].map(x => line(x, lot, x, curb - 1, '#B9A386', 1.4)).join('');
  scene.add({ id: 'street', x: 0, y: 0, depth: 0, svg: sidewalk.svg
    + cloud(40, 430, 1.38) + cloud(531, 405, 1.2) + cloud(320, 508, .76)
    + path(`M0 ${lot - 35}Q68 ${lot - 62} 151 ${lot - 41}T355 ${lot - 42}T550 ${lot - 48}T720 ${lot - 39}V${lot}H0Z`, '#9ABB9F')
    + street.svg.replace(`<rect width="720" height="1280" fill="${sky}"/>`, '') + paving
    + rect(0, curb + 1, 720, 18, '#CEB696')
    + line(0, curb, 720, curb, '#756D5D', 3)
    + line(0, curb + 20, 720, curb + 20, '#465D60', 2.5)
    + path('M-5 1175H105M190 1175H307M394 1175H511M597 1175H724', 'none', '#DAD7B7', 5) });
  return scene;
}

function purse() {
  return g(path('M8 46V33C8 0 50 0 50 33V46', 'none', '#512C42', 6)
    + path('M5 36Q29 30 53 36L61 71Q49 82 4 76L-2 65Z', '#663F54', ink, 3)
    + path('M4 39Q29 50 54 39L50 55Q31 64 9 54Z', '#A16365', ink, 2)
    + rect(24, 52, 13, 9, gold, 2, outline),
    'transform="translate(9 23)"');
}

function rig(name, tag, options = {}) {
  let svg = actor(name, { ...options, tag });
  const skin = { vera: '#E8B484', rui: '#8B503F', bia: '#B96F4D', sol: '#DB9B6F' }[name];
  // Keep the approved paths; expose the small features the opening needs to pose.
  svg = svg.replace(/<path d="M72 84Q82 77 91 82M116 82Q126 76 136 83"([^>]+)\/>/,
    '<path data-brow="left" d="M72 84Q82 77 91 82"$1/><path data-brow="right" d="M116 82Q126 76 136 83"$1/>');
  svg = svg.replace(/(<ellipse cx="(?:83|125)" cy="(?:96|95)" rx="10"[^>]+\/>)(<ellipse[^>]+\/><ellipse[^>]+\/>)/g,
    (_, white, pupils) => {
      const [, x, y] = white.match(/cx="(\d+)" cy="(\d+)"/).map(Number);
      return white + part('pupil', pupils) + g(ellipse(x, y, 9.2, 6.9, skin)
        + path(`M${x - 8} ${y}q8 5 16 0`, 'none', ink, 2), 'data-detail="lid" opacity="0"');
    });
  svg = svg.replace(/(<path d="M92 123Q106 137 122 120"[^>]+)\/>/,
    '$1 data-detail="smile"/>' + ellipse(107, 125, 5.8, 4.6, '#64383B', 'data-detail="surprise" opacity="0"'));
  svg = svg.replace(/<path d="M75 96Q83 100 91 96[^>]+\/>/, '');
  svg = svg.replace(/<ellipse cx="98" cy="396"[^>]+\/>/, '');
  if (options.walk) {
    svg = svg.replace(/(<path d="M(?:61 371|114 373)[^>]+\/><path d="M(?:44 392|117 393)[^>]+\/>)/g,
      (_, shoe) => part('shoe', shoe));
  }
  return svg;
}

function cast(scene, name, tag, x, scale, options = {}) {
  const shadows = ellipse(0, -2, 58, 7, '#A88F73', 'opacity=".58"');
  scene.add({ id: `${tag}-contact`, x, on: 'sidewalk', scale,
    svg: part(`${tag}-contact`, shadows), layer: 3 });
  scene.add({ id: tag, x, on: 'sidewalk', scale, foot: [100, 395],
    svg: rig(name, tag, options), layer: 4, solid: { halfWidth: 39 * scale, halfDepth: .15 } });
}

export const shareFrom = [
  [110, 529], [162, 519], [214, 525], [263, 546], [133, 578], [188, 574],
  [240, 588], [108, 628], [162, 626], [219, 632], [413, 584], [568, 607],
];
export const shareTo = [
  [120, 547], [178, 547], [120, 603], [178, 603], [385, 547], [443, 547],
  [385, 603], [540, 547], [598, 547], [540, 603], [443, 603], [598, 603],
];

function sharing() {
  const scene = neighborhood(1030, 951, 970);
  house(scene, 'left', 107, 240, 233, 75, { wall: '#EBC9A2', roof: '#B97865' });
  house(scene, 'middle', 375, 222, 184, 58, { wall: '#E4BD93', roof: '#B88964' });
  house(scene, 'right', 650, 247, 256, 76, { wall: '#E9CB9F', roof: '#8D9F86' });
  tree(scene, 'oak-left', 0, 328, 206, '#709B72', 'verge');
  tree(scene, 'oak-middle', 297, 266, 149, '#709B72', 'verge');
  tree(scene, 'oak-right', 720, 300, 147, '#7BA37B', 'verge');
  cast(scene, 'vera', 'vera', 149, .86, { prop: purse(), pose: { fore: -7 } });
  cast(scene, 'rui', 'rui', 414, .87);
  cast(scene, 'bia', 'bia', 569, .82);
  return part('camera', scene.render()
    + part('shares', shareFrom.map(([x, y], i) => at(x, y, part(`coin-${i}`, coin(.82)))).join(''))
    + part('equal-glints', gleam(87, 517) + gleam(357, 516) + gleam(623, 522)))
    + heading([['E se tudo fosse', 103, 62], ['dividido', 173, 72], ['igualmente?', 245, 72]]);
}

function wallet() {
  return part('wallet', path('M58 207Q78 198 103 205Q127 197 148 207L146 247Q124 240 103 247Q83 240 60 247Z',
    '#593B45', ink, 3)
    + part('wallet-flap', path('M59 210L67 194Q85 186 103 197Q125 188 142 194L147 210Q123 216 103 210Q80 216 59 210Z',
      '#B88769', ink, 3)
      + path('M69 205Q86 197 103 204Q122 198 138 203Q128 211 103 207Q84 211 69 205Z', '#524047', ink, 1.3))
    + path('M64 232Q86 226 103 235Q121 227 141 233M103 213V245', 'none', '#C0916A', 1.6));
}

function closeup() {
  const arms = path('M49 174Q42 178 36 202Q31 223 46 237L65 241L75 222L58 214L62 182Z', '#CC784C', ink, 4)
    + path('M149 171Q162 178 166 202Q176 220 161 237L141 241L130 222L147 213L137 181Z', '#AA5140', ink, 4);
  const hands = path('M57 224Q67 215 74 222L73 239Q66 245 57 240Q50 234 57 224Z', '#8B503F', ink, 3)
    + path('M151 224Q141 215 134 222L136 239Q143 245 152 240Q159 234 151 224Z', '#8B503F', ink, 3);
  return rect(0, 0, 720, 1280, '#254D51')
    + ellipse(360, 822, 260, 260, '#2C5658')
    + ellipse(360, 822, 260, 260, 'none', 'stroke="#48706E" stroke-width="2"')
    + heading([['QUANTO VOCÊ', 111, 67], ['RECEBERIA?', 203, 88]], true)
    + g(rig('rui', 'close-rui') + arms + wallet() + hands,
      'transform="translate(93 600) scale(2.67)" class="close-rig" data-layout-allow-overflow')
    + at(481, 571, part('symbols', ellipse(0, 0, 89, 60, '#E8B94E', outline)
      + path('M-20 51L-37 77L13 51', gold, ink, 3)
      + text(0, 24, '$?', 70, '#293B40', `${center} class="headline"`)
      + gleam(-99, -33) + gleam(96, 28, .8)));
}

export const crossing = { x: 94, end: 226, scale: .69 };
function poverty() {
  const scene = neighborhood(1025, 956, 989);
  const { x, end, scale } = crossing;
  house(scene, 'home', 485, 325, 269, 112);
  tree(scene, 'oak', 166, 391, 250, '#709B72', 'verge');
  cast(scene, 'sol', 'walker', x, scale, { walk: true });
  cast(scene, 'rui', 'family-rui', 388, .74);
  cast(scene, 'bia', 'family-bia', 568, .71);
  const hits = scene.blockers('walker', end, { halfWidth: 39 * scale, halfDepth: .15 });
  if (hits.length) throw new Error(`Caminhada bloqueada por: ${hits.join(', ')}`);
  return g(scene.render()
    + at(482, 781, part('home-coin', coin(1.1) + gleam(32, -26, .67)))
    + at(474, 516, part('home-question', ellipse(0, 0, 48, 49, '#F5D487', outline)
      + text(0, 26, '?', 81, ink, `${center} class="headline"`)
      + gleam(63, -27, .9) + gleam(-59, 23, .7))), 'data-detail="home-camera" data-layout-allow-overflow')
    + heading([['A POBREZA', 113, 78], ['ACABARIA?', 205, 89]]);
}

export const scenes = [
  { id: 'rua', start: 0, duration: 4.66, svg: sharing },
  { id: 'carteira', start: 4.66, duration: 2.4, svg: closeup },
  { id: 'casa', start: 7.06, duration: 2.94, svg: poverty },
];
