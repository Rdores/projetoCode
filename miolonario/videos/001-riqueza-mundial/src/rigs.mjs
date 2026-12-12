import { readFileSync } from 'node:fs';
import { ink, cream, gold, coral, leaf, g, place, path, rect, ellipse, line, part, text, middle, shadow } from './art.mjs';

const profiles = {
  bia: {
    skin: '#b96f4d', shade: '#8c4834', hair: '#292a32', coat: '#447b79', edge: '#2e5c68', pants: '#394254', shirt: '#f2c178',
    skull: 'M54 91Q49 60 66 46Q119 22 141 66L144 107Q140 133 113 145Q80 151 62 127Z',
    hairBack: 'M56 105Q26 98 35 73Q17 51 36 33Q36 12 58 13Q73 -5 96 7Q125 -3 143 18Q171 20 169 48Q181 65 163 86Q168 115 147 125L58 130Z',
    fringe: 'M48 91Q38 54 58 37Q87 12 128 35Q151 43 151 76Q131 66 123 49Q103 75 64 70L62 102Z',
    nose: 'M111 97Q115 106 123 108Q120 115 112 113',
    hairDetail: () => ellipse(63, 119, 5, 7, gold, `stroke="${ink}" stroke-width="2"`)
      + path('M71 36Q88 22 109 27M112 27Q132 28 140 41', 'none', '#625968', 3),
    clothes: (p) => path('M86 170L106 202L125 169M60 238Q74 230 84 234M126 237H146', 'none', p.shirt, 3),
  },
  vera: {
    skin: '#e8b484', shade: '#a55d48', hair: '#e9dfbb', coat: '#733c4e', edge: '#4e2a40', pants: '#472f45', shirt: '#f3ce8a',
    skull: 'M62 63Q76 32 117 43Q145 50 142 93L130 132L102 150Q70 145 58 111Z',
    hairBack: 'M48 114Q36 74 53 39Q69 15 98 21Q133 2 158 28Q175 46 155 68L143 125L131 131L135 77L57 112Z',
    fringe: 'M47 105Q40 62 56 40Q76 15 104 28Q123 7 145 20Q174 35 153 60Q126 53 111 47Q93 71 61 79L61 110Z',
    nose: 'M111 93L122 108L109 112',
    hairDetail: () => ellipse(61, 118, 6, 10, gold, `stroke="${ink}" stroke-width="2"`)
      + path('M64 48Q77 36 98 38M121 36Q137 26 150 39', 'none', '#9c856e', 3),
    clothes: (p) => path('M73 167L98 214L124 169M98 214L108 258', 'none', p.shirt, 4)
      + ellipse(104, 182, 6, 8, gold),
  },
  rui: {
    skin: '#8b503f', shade: '#603338', hair: '#222e37', coat: '#cc784c', edge: '#aa5140', pants: '#324c52', shirt: '#efd0a2',
    skull: 'M50 72Q72 45 117 51Q150 61 149 103L137 133Q124 148 91 143L65 128Q54 113 50 72Z',
    hairBack: '',
    fringe: 'M51 99Q37 72 51 56Q71 36 105 43Q124 34 144 52Q158 68 143 85L132 66Q95 85 63 79L62 104Z',
    nose: 'M108 95Q123 107 118 112L108 113',
    beard: (p) => path('M65 115Q83 129 98 120Q120 114 139 120Q134 147 106 150Q74 147 65 115Z', p.hair),
    clothes: (p) => path('M55 159Q70 141 101 146Q133 143 146 163L129 181L76 183Z', p.edge, ink)
      + path('M79 166L91 211M122 165L110 201M76 235Q99 225 127 235V252H76Z', 'none', p.shirt, 3),
  },
  sol: {
    skin: '#db9b6f', shade: '#a65345', hair: '#502f40', coat: '#dfad4f', edge: '#bc7a4a', pants: '#7e4250', shirt: '#f9dca1',
    skull: 'M52 83Q52 50 87 44Q134 37 146 73L144 112Q139 144 101 149Q57 145 52 112Z',
    hairBack: 'M48 40Q85 5 132 34Q157 48 157 78L158 137Q152 157 127 145L70 145Q42 155 41 132Z',
    fringe: 'M44 99L42 64Q46 29 80 25Q109 12 139 36Q162 48 153 83Q129 79 109 55Q95 79 62 80L59 108Z',
    nose: 'M104 100Q111 109 119 106',
    hairDetail: () => ellipse(64, 122, 5, 5, cream) + ellipse(139, 122, 5, 5, cream),
    clothes: (p) => path('M73 174Q102 198 126 169M78 216H129M81 229H126', 'none', p.shirt, 4),
  },
};

export const pivot = {
  torso: [101, 264], head: [101, 148], rearUpper: [146, 166], rearFore: [160, 224],
  upper: [58, 164], fore: [44, 221], thighL: [80, 261], shinL: [78, 323],
  thighR: [121, 261], shinR: [122, 323],
};

const outlined = `stroke="${ink}" stroke-width="3.4"`;
export function actor(name, options = {}) {
  const p = profiles[name];
  const { prop = '', pose = {}, tag = 'figure', expression = 'warm' } = options;
  const joint = (key, content) => {
    const [x, y] = pivot[key];
    return part(key, content, `data-pivot="${x} ${y}"${pose[key] ? ` transform="rotate(${pose[key]} ${x} ${y})"` : ''}`);
  };
  const eye = (x, y, gaze) => g(
    ellipse(x, y, 10, 7.6, cream, `stroke="${ink}" stroke-width="2"`)
    + ellipse(x + gaze, y, 3.4, 4.6, ink)
    + ellipse(x + gaze + 1, y - 1.5, 1, 1, cream), 'data-eye=""');
  const mouth = expression === 'worried' ? 'M94 128Q107 117 121 125' : 'M92 123Q106 137 122 120';
  const head = joint('head', path(p.hairBack || 'M54 72H144V117H54Z', p.hair, ink)
    + ellipse(56, 101, 10, 14, p.shade, outlined) + path(p.skull, p.skin, ink, 4)
    + path(p.fringe, p.hair, ink, 4) + (p.hairDetail?.() ?? '') + (p.beard?.(p) ?? '')
    + path(expression === 'worried' ? 'M72 84L90 77M117 80L136 86' : 'M72 84Q82 77 91 82M116 82Q126 76 136 83',
      'none', p.hair, 3.5)
    + eye(83, 96, 2) + eye(125, 95, 1)
    + path('M75 96Q83 100 91 96M117 95Q125 99 133 95', 'none', p.shade, 3.8, 'data-lid="" opacity="0"')
    + path(p.nose, 'none', p.shade, 3.4)
    + path(mouth, 'none', name === 'rui' ? cream : '#703a3b', 3.8)
    + ellipse(72, 113, 8, 3.5, '#ad5d53', 'opacity=".55"'));
  const rearArm = joint('rearUpper', path('M137 152Q155 147 164 167L175 219Q166 236 147 228L129 180Z', p.edge, ink, 4)
    + joint('rearFore', path('M147 211Q162 204 174 217L184 269L158 275Z', p.edge, ink, 4)
      + path('M158 269L181 263Q191 276 187 290Q179 300 168 292L161 286Z', p.skin, ink, 3)));
  const hand = path('M31 267L55 269Q60 280 54 292Q46 302 34 294L25 283Q21 275 31 267Z', p.skin, ink, 3);
  const frontArm = joint('upper', path('M54 150Q35 149 29 173L26 219Q39 235 57 227L74 176Q79 158 54 150Z', p.coat, ink, 4)
    + joint('fore', path('M29 208Q42 202 58 215L55 273H29Z', p.coat, ink, 4)
      + (prop ? place(5, 231, 1, prop) : '') + hand + line(30, 265, 55, 265, p.shirt, 2.5)));
  const legs = joint('thighL', path('M64 249Q80 241 98 253L92 329H62Z', p.pants, ink, 4)
    + joint('shinL', path('M62 314Q77 309 91 318L87 383H60Z', p.pants, ink, 4)
      + path('M61 371L87 374L88 392H39Q36 382 50 377Z', ink, ink, 3)
      + line(44, 392, 84, 392, cream, 3)))
    + joint('thighR', path('M104 253Q120 242 136 251L145 330H111Z', p.pants, ink, 4)
      + joint('shinR', path('M110 317Q125 310 144 317L144 382H115Z', p.pants, ink, 4)
        + path('M114 373H143L157 383Q164 391 157 393H113Z', ink, ink, 3)
        + line(117, 393, 154, 393, cream, 3)));
  const torso = joint('torso', rearArm
    + path('M63 151L82 140H124L145 152Q156 164 149 194L140 254Q105 274 58 252L51 185Q49 160 63 151Z', p.coat, ink, 4)
    + path('M84 130H122L120 156Q105 177 87 155Z', p.shade, ink, 3.5)
    + p.clothes(p) + frontArm + head);
  return part(tag, shadow(98, 396, 72, 9) + legs + torso);
}

export function phone(screen = '#ebf2ce') {
  return g(rect(5, 4, 37, 62, ink, 6)
    + rect(8, 10, 31, 48, screen, 3)
    + rect(17, 6, 13, 2, '#7b9a98', 1)
    + path('M13 27H34M15 31H32M15 37H30', 'none', leaf, 1.4)
    + ellipse(23, 62, 2, 2, cream), 'transform="rotate(-14 24 30)"');
}

export function baby() {
  return part('baby', shadow(112, 199, 98)
    + path('M59 99Q38 72 53 43Q70 15 112 23Q162 29 166 64Q170 91 147 112Z', '#e4a76e', ink, 5)
    + ellipse(54, 70, 10, 13, '#cb855b', outlined)
    + path('M86 31Q83 13 104 11Q120 10 117 22Q114 29 107 24', 'none', '#543a35', 4)
    + path('M70 63Q79 55 89 63M125 61Q136 53 147 61', 'none', ink, 3)
    + ellipse(82, 72, 5, 7, ink) + ellipse(136, 70, 6, 8, ink)
    + path('M105 72Q109 82 117 79', 'none', '#9a5142', 3)
    + ellipse(111, 95, 10, 7, '#723a43') + ellipse(77, 87, 11, 4, '#d58372')
    + path('M57 100Q101 112 151 99Q192 120 180 163Q163 196 100 199Q33 197 34 150Q34 120 57 100Z', '#659d85', ink, 5)
    + path('M46 113Q113 113 171 166Q144 196 103 195Q81 144 46 113Z', mintColor, ink, 3)
    + path('M166 114Q111 125 77 180L102 194Q131 148 175 133Z', '#8aba9a', ink, 3)
    + path('M49 125Q27 127 29 110Q32 99 41 104L44 94Q48 90 52 95L56 116Z', '#e4a76e', ink, 3));
}
const mintColor = '#b8d9a6';

const original = readFileSync(new URL('../../../personagens/miolonario/miolonario-rig.svg', import.meta.url), 'utf8').trim();

export function professor() {
  const inner = original.slice(original.indexOf('<g id="root"'), original.lastIndexOf('</svg>'))
    .replace(/id="([^"]+)"/g, 'data-part="$1"')
    .replace('<g fill="none" stroke-width="7"><path data-part="brows"',
      `<g data-part="prof-lids" opacity="0">
        <rect x="176" y="200" width="67" height="50" rx="19" fill="#e6aa76" stroke="none"/>
        <rect x="269" y="200" width="67" height="50" rx="19" fill="#e6aa76" stroke="none"/>
        ${path('M182 228Q210 238 237 228M277 228Q304 237 330 228', 'none', '#733f34', 3)}
      </g><g fill="none" stroke-width="7"><path data-part="brows"`)
    .replace('<path data-part="mouth"', '<g data-part="shapes"><path data-part="mouth"')
    .replace(/<\/g><\/g><\/g>$/, `</g>
      ${part('rest', path('M221 286Q251 308 290 281', 'none', '#713d35', 6))}
      ${g(path('M229 282Q255 273 281 281Q289 299 270 316Q245 321 230 306Z', '#713d35', ink, 5)
        + path('M234 284Q254 277 276 284L272 291Q252 295 237 291Z', cream), 'data-part="open" opacity="0"')}
      ${g(ellipse(255, 293, 17, 19, '#713d35', `stroke="${ink}" stroke-width="4"`), 'data-part="round" opacity="0"')}
      ${g(path('M224 285Q257 278 288 285L281 298Q257 310 233 300Z', '#713d35', ink, 4)
        + path('M230 285Q254 280 282 286L278 292Q254 299 235 293Z', cream), 'data-part="wide" opacity="0"')}
    </g></g></g>`);
  return inner.replace('<g data-part="shapes">', '<g data-part="shapes" opacity="0">');
}

export function rigSheet() {
  return rect(0, 0, 1400, 890, '#e5c69f')
    + text(64, 74, 'ELENCO · SILHUETAS E LIMITES', 43)
    + ['bia', 'vera', 'rui', 'sol'].map((name, i) =>
      place(62 + 208 * i, 112, .91, actor(name, { prop: name === 'bia' ? phone() : '' }))
      + text(151 + 208 * i, 510, name.toUpperCase(), 24, ink, middle)).join('')
    + place(924, 210, 1.05, baby()) + text(1038, 510, 'BEBÊ', 24, ink, middle)
    + place(1132, 116, .42, professor()) + text(1240, 510, 'MIOLONÁRIO', 24, ink, middle)
    + line(64, 548, 1335, 548, '#a97456', 2)
    + place(112, 590, .62, actor('bia', { prop: phone(), expression: 'worried', pose: { head: -11, upper: -13, fore: -83 } }))
    + place(323, 590, .62, actor('vera', { pose: { head: 8, upper: 23, fore: 31, rearUpper: -34, rearFore: -28 } }))
    + place(534, 590, .62, actor('rui', { pose: { head: -8, upper: 19, fore: 43, thighL: 10, shinL: -12 } }))
    + place(745, 590, .62, actor('sol', { pose: { head: 6, upper: 29, fore: 43, rearUpper: -24, rearFore: -36 } }))
    + place(1015, 560, .88, professor()) ;
}
