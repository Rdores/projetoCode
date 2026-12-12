import { readFileSync } from 'node:fs';
import {
  ink, cream, gold, coral, leaf, mint, blue, g, part, place, path, rect, ellipse, line, text, mark, note,
  seq, middle, centerBody, sky, dots, sun, shadow, skyline, house, tower, token, crate, certificate, tree,
} from './art.mjs';
import { actor, baby, phone } from './rigs.mjs';

const land = JSON.parse(readFileSync(new URL('../assets/land-paths.json', import.meta.url), 'utf8'));
const world = () => `
  <defs><clipPath id="globe"><circle r="208"/></clipPath>
  <radialGradient id="water" cx="32%" cy="25%" r="75%"><stop stop-color="#468a8b"/><stop offset="1" stop-color="#204d58"/></radialGradient></defs>
  ${ellipse(11, 16, 215, 213, '#112d38')}
  ${ellipse(0, 0, 211, 211, 'url(#water)', `stroke="${ink}" stroke-width="6"`)}
  ${g(seq(5, (i) => ellipse(0, 0, 48 + 38 * i, 208, 'none', 'stroke="#9ac7a9" stroke-width="1" opacity=".5"'))
    + seq(7, (i) => line(-210, -168 + i * 56, 210, -168 + i * 56, '#9ac7a9', 1, 'opacity=".42"'))
    + part('land', g(land.map((shape) => path(shape, '#a9c587', '#3c7368', 1)).join(''), 'transform="translate(25 6)"')),
    'clip-path="url(#globe)"')}
  ${path('M-173 -111A204 204 0 0 1 63 -194', 'none', '#f5e8c0', 3, 'opacity=".74"')}
  ${path('M-217 49Q-133 181 126 112Q218 86 235 38', 'none', gold, 3, 'opacity=".84"')}
  ${place(-159, 103, .28, token())}`;

const platform = (x, y, w, color, face) => place(x, y, 1,
  path(`M0 0L68 -32H${w + 65}L${w} 0Z`, color, ink, 3)
  + path(`M0 0H${w}V26H0Z`, face, ink, 3)
  + path(`M${w} 0L${w + 65} -32V-5L${w} 26Z`, '#284e55', ink, 3));

const opening = {
  id: 'a-rua', frame: 0,
  art: sky('#183941', '#102b35') + dots('#f3d29d', 65)
    + place(-37, 700, 1.2, skyline(0, 0, '#2e5059', '#d7aa6e'))
    + path('M0 808L720 710V1280H0Z', '#a06155') + path('M0 843L720 756V1280H0Z', '#30454b')
    + path('M0 914L720 822M0 1021L720 929M213 1280L720 938', 'none', '#8b8170', 3)
    + sun(640, 297, 87, '#ad7e58')
    + place(377, 419, 1, part('penthouse',
      path('M54 105H316V333H54Z', '#754958', ink, 4)
      + path('M207 124L313 81V335L207 353Z', '#51374a', ink, 4)
      + path('M14 115L80 86H314L208 129Z', '#df9b64', ink, 5)
      + rect(18, 122, 190, 213, '#e3ad72', 0, `stroke="${ink}" stroke-width="4"`)
      + rect(35, 150, 63, 93, '#3c6065', 4) + rect(106, 150, 85, 93, '#497277', 4)
      + path('M40 218L83 153M113 225L163 153M153 239L190 189', 'none', '#eccd91', 4, 'opacity=".48"')
      + place(33, -59, .59, actor('vera', { tag: 'vera', pose: { rearUpper: -23, rearFore: -12 } }))
      + rect(17, 203, 191, 37, '#deb171', 2, `stroke="${ink}" stroke-width="4"`)
      + path('M26 238V284M62 238V284M100 238V284M137 238V284M176 238V284M18 282H207', 'none', '#f8cb7b', 4)
      + place(182, 180, .44, tree('#80a17a'))))
    + place(42, 587, .69, actor('rui', { tag: 'rui', pose: { upper: 16, fore: 40 } }))
    + place(173, 598, .64, actor('bia', { tag: 'bia', pose: { rearUpper: -29, rearFore: -24 } }))
    + place(275, 629, .52, actor('sol', { tag: 'sol', pose: { rearUpper: -29, rearFore: -25 } }))
    + seq(9, (i) => place(469 + (i % 3) * 37, 588 - Math.floor(i / 3) * 12, .44, part(`share-${i}`, token())))
    + mark(80, 220, 'UM EXPERIMENTO MENTAL', gold)
    + text(84, 305, 'E se a riqueza', 66, cream)
    + text(84, 377, 'fosse dividida?', 68, cream)
    + line(86, 414, 296, 414, '#e1a75f', 4),
  moves: [
    ['to', 'penthouse', .1, { x: -13, y: 5, duration: 4.4, ease: 'sine.inOut' }],
    ['pose', 'vera/head', .6, 7, .6], ['pose', 'rui/head', 1.7, -11, .48], ['pose', 'bia/head', 2.45, -8, .52],
    ['pose', 'rui/fore', 2.25, 57, .65], ['pose', 'bia/rearFore', 2.45, -41, .66],
    ...Array.from({ length: 9 }, (_, i) => ['to', `share-${i}`, 2.16 + i * .092,
      { x: -790 + i * 67, y: 292 + i * 11, rotation: -190 + i * 28, duration: 1.24, ease: 'power2.inOut' }]),
  ],
};

const planet = {
  id: 'o-planeta', frame: 148,
  art: sky('#163942', '#244e56') + dots(cream, 100)
    + path('M0 1040Q202 905 469 955T720 937V1280H0Z', '#183c49')
    + mark(82, 217, 'DIVIDIR POR TODO MUNDO', gold)
    + part('question-1', text(80, 292, 'Quanto eu', 67, cream) + text(80, 359, 'receberia?', 67, cream))
    + part('question-2', text(80, 292, 'A pobreza', 67, cream) + text(80, 359, 'acabaria?', 67, cream))
    + place(354, 603, 1, part('globe', world()))
    + path('M85 750Q40 696 82 620M566 793Q648 721 636 627', 'none', '#6a9990', 2, 'stroke-dasharray="4 9"'),
  moves: [
    ['from', 'globe', 0, { scale: .68, svgOrigin: '354 603', rotation: -12, duration: .92, ease: 'power3.out' }],
    ['to', 'land', 0, { x: -30, duration: 5.1, ease: 'none' }],
    ['out', 'question-1', 2.02, .17], ['in', 'question-2', 2.15, .28, 10],
  ],
};

const wealth = {
  id: 'o-inventario', frame: 306,
  art: sky('#efd3a3', '#c38161') + dots('#925848')
    + path('M0 482L720 332V1280H0Z', '#cd946e')
    + path('M0 526L720 373M0 774L720 621M0 1006L720 853', 'none', '#a36759', 2)
    + sun(576, 589, 150, '#eec18a')
    + mark(82, 205, 'PATRIMÔNIO PESSOAL')
    + part('intro-copy', text(79, 286, 'O que entra', 64) + text(79, 352, 'na conta?', 68))
    + part('markets', text(79, 287, '56 mercados', 67) + note(84, 328, 'Analisados pelo UBS'))
    + part('figure', text(84, 335, 'US$ 517', 99) + text(86, 389, 'TRILHÕES', 45)
      + note(85, 425, 'Nesta amostra'))
    + part('coverage', text(84, 335, '>92%', 105) + text(85, 385, 'da riqueza mundial', 45))
    + place(73, 683, 1, platform(0, 0, 466, '#e6ba83', '#a86350'))
    + place(87, 495, 1.02, part('mini-house', house()))
    + place(287, 422, 1.17, part('mini-tower', tower()))
    + place(474, 500, .79, part('mini-portfolio', certificate()))
    + place(485, 574, .67, part('mini-crate', crate()))
    + part('meter', rect(84, 721, 507, 15, '#976b5a', 7)
      + rect(84, 721, 466.44, 15, leaf, 7)
      + path('M550 720L582 728L550 736Z', leaf))
    + note(85, 765, 'UBS · edição 2026, dados de 2025'),
  moves: [
    ['from', 'mini-house', 0, { y: -92, duration: .68, ease: 'bounce.out' }],
    ['from', 'mini-tower', .67, { y: -126, duration: .72, ease: 'bounce.out' }],
    ['from', 'mini-portfolio', 1.42, { y: -85, duration: .7, ease: 'bounce.out' }],
    ['from', 'mini-crate', 2.13, { y: -89, duration: .71, ease: 'bounce.out' }],
    ['out', 'intro-copy', 4.28, .16], ['in', 'markets', 4.37, .26, 11],
    ['out', 'markets', 6.33, .16], ['in', 'figure', 6.45, .32, 12],
    ['out', 'figure', 10.93, .16], ['in', 'coverage', 10.99, .28, 10],
    ['reveal', 'meter', 11.12, .67],
  ],
};

const people = {
  id: 'as-pessoas', frame: 710,
  art: sky('#c3d5a4', '#719f84') + dots('#224f4a')
    + path('M0 950Q193 545 720 428V1280H0Z', '#79ab8f')
    + path('M-60 940Q360 613 762 636M-30 1048Q365 719 811 773M15 1192Q432 860 780 913', 'none', '#cae3ac', 3, 'opacity=".6"')
    + mark(82, 216, 'O DENOMINADOR')
    + part('count-setup', text(79, 301, 'Quantas pessoas?', 58))
    + part('population', text(78, 344, '8,2 bilhões', 93) + text(85, 398, 'de habitantes', 43))
    + seq(102, (i) => {
      const row = Math.floor(i / 17);
      const col = i % 17;
      const s = .46 + row * .095;
      const x = 38 + col * 38 + (row % 2) * 14;
      const y = 451 + row * row * 7 + row * 12 - Math.sin(col / 16 * Math.PI) * 35;
      const clothes = ['#305b63', '#a44b51', '#315c4b', '#ebaa60', '#f7d693'][i % 5];
      const skin = ['#e6b079', '#bc775c', '#724439'][i % 3];
      return place(x, y, s, part('person',
        shadow(0, 51, 22, 4) + path('M-11 23L-13 49H-3L0 29L6 49H16L13 24Z', ink)
        + path('M-16 23Q-25 15 -20 7L-14 -5Q0 -10 13 -5L22 13L16 26L10 17L11 31H-11L-10 15Z', clothes, ink, 2.5)
        + ellipse(0, -17, 12, 14, skin, `stroke="${ink}" stroke-width="2"`)
        + path('M-12 -17Q-17 -33 0 -33Q15 -31 11 -15L7 -24Q-3 -20 -12 -17Z', ink)));
    })
    + note(84, 765, 'ONU / UNFPA · meados de 2025'),
  moves: [
    ['in', 'person', .40, .34, 17, .039],
    ['out', 'count-setup', 3.22, .15], ['in', 'population', 3.29, .32, 12],
  ],
};

const calculation = {
  id: 'a-divisao', frame: 912,
  art: sky('#214952', '#142f39') + dots('#f2d092', 74)
    + path('M0 660L720 554V1280H0Z', '#203f47')
    + mark(82, 218, 'DIVIDINDO A AMOSTRA', gold)
    + part('formula-top', text(82, 300, 'US$ 517 trilhões', 55, cream)
      + line(84, 333, 589, 333, '#8cb6a0', 3))
    + part('formula-bottom', text(82, 404, '÷   8,2 bilhões', 49, '#b6d9b0'))
    + part('result', text(82, 488, '≈ US$', 45, gold)
      + text(77, 621, '63 mil', 144, gold, 'data-count="" data-suffix=" mil"')
      + text(88, 685, 'por pessoa', 44, cream))
    + seq(9, (i) => place(113 + i * 53, 707 + Math.abs(i - 4) * 5, .62,
      part(`chip-${i}`, token(i % 3 === 0 ? '#a7d2a2' : gold))))
    + note(85, 765, 'UBS + ONU · divisão hipotética', cream),
  moves: [
    ['in', 'formula-top', .06, .32, 10], ['reveal', 'formula-bottom', .71, .62],
    ...Array.from({ length: 9 }, (_, i) =>
      ['from', `chip-${i}`, 1.04 + i * .075, { x: (4 - i) * 68, y: -58 + i * 2, scale: .54, duration: .53, ease: 'back.out(1.5)' }]),
    ['in', 'result', 2.67, .28, 10], ['count', 'result', 2.67, 63, 1.07],
  ],
};

const newborn = {
  id: 'a-primeira-parte', frame: 1068,
  art: sky('#cb7959', '#915255') + dots('#f2cb98')
    + sun(364, 548, 220, '#e6a373')
    + path('M0 882Q365 790 720 848V1280H0Z', '#75464b')
    + place(105, 663, 1.28, part('basket', shadow(180, 152, 195)
      + path('M5 39Q172 7 357 39L317 148Q178 176 43 149Z', '#e2ab70', ink, 5)
      + path('M25 64Q170 85 339 61M33 96Q170 116 330 94M39 124Q166 151 321 122', 'none', '#a6604f', 4)))
    + place(178, 364, 1.78, baby())
    + place(510, 578, 2.36, part('windfall', token()))
    + path('M544 446L568 421M577 484L613 475M462 448L444 419', 'none', cream, 4)
    + mark(84, 226, 'DESDE O PRIMEIRO DIA', cream)
    + text(81, 305, 'Até quem', 63, cream) + text(82, 369, 'acabou de chegar', 57, cream),
  moves: [
    ['from', 'windfall', 0, { x: 32, y: -151, rotation: 36, opacity: 0, duration: .6, ease: 'bounce.out' }],
    ['from', 'baby', .21, { y: 22, scaleY: .88, duration: .57, ease: 'back.out(2.2)' }],
    ['to', 'baby', 1.22, { rotation: -4, duration: .49, ease: 'sine.inOut' }],
  ],
};

const jam = {
  id: 'a-falha', frame: 1124,
  art: sky('#532f43', '#301e34') + dots('#f2b27d', 75)
    + path('M0 691L720 443V1280H0Z', '#45283a')
    + path('M0 781L720 585M0 854L720 655', 'none', '#86535b', 3)
    + mark(85, 228, 'SÓ QUE…', '#fcbf83')
    + part('jam-copy', text(82, 327, 'O valor não', 74, cream) + text(82, 402, 'cabe na fenda.', 68, cream))
    + place(180, 609, 1, part('slot',
      path('M4 75L130 10L337 32L269 99L5 101Z', '#e29a64', ink, 5)
      + path('M4 75L269 99L268 171L3 152Z', '#794350', ink, 5)
      + path('M269 99L337 32V114L268 171Z', '#593346', ink, 5)
      + path('M92 69L139 31L236 38L197 79Z', '#2c202f', ink, 5)))
    + place(330, 583, 2.05, part('jam-coin', token()))
    + part('crack', path('M439 604L464 574M464 633L497 622M232 612L202 590', 'none', '#ffc98e', 5)),
  moves: [
    ['from', 'jam-coin', 0, { y: -58, scaleX: .6, rotation: -27, duration: .49, ease: 'power2.in' }],
    ['to', 'jam-coin', .49, { y: -9, rotation: 9, duration: .32, ease: 'back.out(3)' }],
    ['in', 'crack', .48, .16, 0], ['out', 'crack', .85, .26],
    ['from', 'jam-copy', .21, { x: -26, clipPath: 'inset(0 100% 0 0)', duration: .46, ease: 'power2.out' }],
  ],
};

export const firstAct = [opening, planet, wealth, people, calculation, newborn, jam];
