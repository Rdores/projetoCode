import {
  ink, cream, gold, coral, leaf, mint, sky, dots, sun, shadow, skyline, g, part, place, path, rect, ellipse,
  line, text, mark, note, seq, middle, centerBody, house, tower, token, tree, crate, certificate, bag, bread, plus, book,
} from './art.mjs';
import { actor, phone } from './rigs.mjs';

const tag = (margin, label, value, color) =>
  path('M2 0H257L293 36L257 72H2Z', color, ink, 3)
  + ellipse(267, 36, 5, 5, ink)
  + text(margin, 46, value, 42, ink)
  + text(margin, 108, label, 26, ink, 'class="body"');

function veranda() {
  return sun(536, 428, 116, '#f8d494') + skyline(26, 635, '#99aaa1', '#f4cc8f')
    + path('M0 633Q355 560 720 661V1280H0Z', '#84a284')
    + path('M269 752L473 659L737 700L663 859L193 900Z', '#dda87e')
    + path('M338 785L539 699M443 844L628 752', 'none', '#b68365', 3)
    + place(626, 579, 1.25, tree('#658778')) + place(28, 591, .82, tree('#5f8e77'));
}

const biaHouse = {
  id: 'a-casa-de-bia', frame: 1213,
  art: sky('#e8c292', '#88a28c') + veranda()
    + place(260, 446, 1.48, house())
    + place(92, 492, .84, actor('bia', { tag: 'bia', expression: 'worried', prop: phone() }))
    + part('house-brow', mark(84, 214, 'UM EXEMPLO DE PATRIMÔNIO'))
    + part('house-copy', text(81, 301, 'A casa da Bia', 64) + text(84, 361, 'é dela.', 64))
    + place(306, 368, .90, part('house-tag', tag(18, '', 'R$ 1 milhão', gold)))
    + part('screen-shot', rect(0, 0, 720, 1280, '#28474f')
      + path('M0 856L720 478V1280H0Z', '#2c5857', ink, 5)
      + g(path('M120 1017Q133 915 183 827L468 700Q573 714 554 828L455 1039L353 1137Z', '#b96f4d', ink, 6)
        + rect(204, 280, 297, 515, ink, 33, 'stroke="#f6c58d" stroke-width="6"')
        + rect(219, 297, 267, 481, '#e4e9cc', 22)
        + rect(304, 312, 96, 9, '#356063', 4)
        + ellipse(260, 367, 16, 16, leaf)
        + path('M254 367L259 372L267 361', 'none', cream, 2)
        + text(285, 377, 'Minha conta', 24, ink, 'class="body"')
        + line(245, 405, 458, 405, '#a1af8e', 2)
        + text(244, 467, 'Saldo disponível', 25, ink, 'class="body"')
        + part('balance-number', text(243, 545, 'R$ 100', 60))
        + rect(245, 598, 209, 47, '#c3cba9', 8)
        + line(264, 620, 350, 620, '#758a73', 3)
        + rect(245, 655, 209, 47, '#c3cba9', 8)
        + line(264, 677, 332, 677, '#758a73', 3)
        + path('M465 741Q434 735 440 707Q448 690 466 689Q499 663 516 691Q548 720 536 768Q517 805 486 829Z', '#b96f4d', ink, 5))
      + text(84, 235, 'O saldo é outra história', 42, cream)),
  moves: [
    ['pose', 'bia/upper', 2.56, -13, .75], ['pose', 'bia/fore', 2.65, -83, .77],
    ['pose', 'bia/head', 2.77, -11, .51], ['blink', 'bia', 2.96],
    ['out', 'house-copy', 1.92, .20], ['in', 'house-tag', 2.06, .31, 11],
    ['out', 'house-brow', 3.30, .15], ['out', 'house-tag', 3.30, .15],
    ['in', 'screen-shot', 3.35, .27, 28], ['in', 'balance-number', 4.10, .24, 7],
  ],
};

const liquidity = {
  id: 'ter-e-gastar', frame: 1412,
  art: sky('#ecce99', '#c29470') + dots('#976957')
    + mark(83, 215, 'DUAS MEDIDAS DIFERENTES')
    + text(83, 292, 'Ter ≠ poder gastar', 54)
    + path('M0 639L720 526V1280H0Z', '#d9aa79')
    + path('M0 702L720 589M33 1280L432 641M494 1280L596 615', 'none', '#bc8866', 3)
    + place(73, 384, 1.2, part('asset-value', house()))
    + place(403, 476, 1.28, part('cash-value',
      path('M-9 9L90 -22L147 19L47 56Z', '#8cc18e', ink, 4)
      + path('M-9 9V21L47 67L147 31V19L47 56Z', '#5c9a73', ink, 3)
      + ellipse(68, 18, 24, 14, '#cee0a3', `stroke="${ink}" stroke-width="2"`)
      + path('M45 20L75 7L91 18L62 31Z', '#6da67b')))
    + part('asset-word', text(83, 657, 'Patrimônio', 44) + note(85, 700, 'Valor do bem'))
    + part('cash-word', text(385, 657, 'Saldo', 44) + note(386, 700, 'Em conta'))
    + line(84, 720, 598, 720, '#885b52', 3)
    + part('liquidity-note', text(84, 763, 'Liquidez', 33) + text(237, 761, 'Facilidade de virar dinheiro', 21, ink, 'class="body"')),
  moves: [
    ['from', 'asset-value', .04, { y: -36, duration: .72, ease: 'bounce.out' }],
    ['in', 'asset-word', .89, .28, 11],
    ['in', 'cash-value', 2.37, .30, -20], ['in', 'cash-word', 2.58, .29, 10],
    ['reveal', 'liquidity-note', 3.18, .54],
  ],
};

const pieces = {
  id: 'a-maquete', frame: 1568,
  art: sky('#c6d1a6', '#80a790') + dots(ink)
    + mark(84, 218, 'O QUE COMPÕE A RIQUEZA')
    + text(84, 295, 'Uma cidade inteira', 55) + text(84, 352, 'em bens', 58)
    + path('M-52 652L382 388L771 563L332 864Z', '#dfbd8d', ink, 4)
    + path('M-52 652L332 864L771 563V620L332 921L-52 705Z', '#537c75', ink, 4)
    + path('M100 745L534 470M333 921V864M170 516L605 697', 'none', '#ac866e', 4)
    + place(64, 480, .91, part('asset-a', house()))
    + place(280, 406, .94, part('asset-b', tower()))
    + place(459, 548, .93, part('asset-c', certificate()))
    + place(217, 659, .89, part('asset-d', crate()))
    + part('label-a', rect(81, 620, 125, 36, cream, 5) + text(93, 647, 'Imóveis', 24, ink, 'class="body"'))
    + part('label-b', rect(290, 555, 126, 36, cream, 5) + text(302, 582, 'Empresas', 24, ink, 'class="body"'))
    + part('label-c', rect(435, 650, 132, 36, cream, 5) + text(444, 676, 'Aplicações', 22, ink, 'class="body"'))
    + part('label-d', rect(208, 755, 156, 36, cream, 5) + text(219, 782, 'Outros bens', 24, ink, 'class="body"')),
  moves: [
    ...['a', 'b', 'c', 'd'].flatMap((letter, i) => [
      ['from', `asset-${letter}`, [.24, 1.08, 1.86, 2.63][i],
        { y: -72 - 13 * i, duration: .66, opacity: 0, ease: 'back.out(1.12)' }],
      ['in', `label-${letter}`, [4.2, 5.08, 6.06, 7.04][i], .30, 8],
    ]),
  ],
};

function saleSign() {
  return path('M0 81L0 12M46 81L46 12', 'none', ink, 4)
    + rect(-13, 0, 74, 39, cream, 3, `stroke="${ink}" stroke-width="3"`)
    + text(24, 26, 'VENDE', 16, '#833e3c', middle);
}

const sale = {
  id: 'a-rua-a-venda', frame: 1821,
  art: sky('#d8ad85', '#aa685c') + dots('#a65d55')
    + sun(390, 455, 95, '#edbe83') + skyline(23, 642, '#a77970', '#e1a36d')
    + path('M0 650L245 613L336 548L437 548L720 645V1280H0Z', '#9a806e')
    + path('M339 559H408L669 1280H-22Z', '#4b6267')
    + path('M361 623L360 652M354 681L349 735M341 775L330 880M318 943L297 1130', 'none', '#f6cf92', 5)
    + place(208, 517, .48, house('#be8b69', '#80505a'))
    + place(461, 533, .60, house('#b9a27b', '#7f5360'))
    + place(-39, 554, 1.05, house())
    + place(525, 624, 1.08, house('#d3a775', '#7e4a53'))
    + place(116, 611, .43, actor('vera', { tag: 'seller-l', expression: 'worried', pose: { rearUpper: -25, rearFore: -28 } }))
    + place(498, 626, .50, actor('rui', { tag: 'seller-r', expression: 'worried', pose: { upper: 19, fore: 34 } }))
    + place(289, 567, .62, actor('sol', { tag: 'buyer', pose: { head: -3 } }))
    + seq(6, (i) => {
      const [x, y, s] = [[244, 578, .55], [489, 603, .62], [91, 708, .96], [575, 749, 1.03], [124, 870, 1.3], [535, 899, 1.4]][i];
      return place(x, y, s, part(`for-sale-${i}`, saleSign()));
    })
    + mark(83, 217, 'VENDER EXIGE COMPRADOR')
    + part('buyers', text(82, 315, 'Cadê o', 75) + text(82, 390, 'comprador?', 75))
    + part('sellers', text(82, 314, 'Muitas casas.', 65) + text(82, 380, 'Poucos compradores.', 48))
    + part('price', path('M83 425H412L451 461L412 499H83Z', '#772f42', ink, 3)
      + text(102, 473, 'Preços podem cair', 35, cream))
    + part('drop-line', path('M485 416L528 439L549 472L596 493M569 493H596L589 470',
      'none', '#762f43', 7, 'data-draw=""')),
  moves: [
    ['from', 'buyer', 1.96, { y: 37, duration: 1.38, opacity: 0, ease: 'power2.out' }],
    ['pose', 'buyer/head', 3.0, 10, .46], ['pose', 'seller-l/rearFore', 6.11, -38, .53],
    ['pose', 'seller-r/fore', 6.23, 53, .57], ['shake', 'seller-r/head', 7.35],
    ['out', 'buyers', 4.69, .17], ['in', 'sellers', 4.80, .30, 12],
    ...Array.from({ length: 6 }, (_, i) => ['from', `for-sale-${i}`, 5.13 + i * .23,
      { y: -73, rotation: i % 2 ? 16 : -16, opacity: 0, duration: .42, ease: 'back.out(1.7)' }]),
    ['reveal', 'price', 8.24, .38], ['draw', 'drop-line', 8.24, .72],
  ],
};

const division = {
  id: 'uma-parte-de-verdade', frame: 2134,
  art: sky('#a9c398', '#487b6b') + dots(ink)
    + path('M0 676L720 546V1280H0Z', '#568471')
    + path('M0 753L720 633M0 810L720 690M0 896L720 775', 'none', '#8ab393', 3)
    + mark(83, 219, 'UM CENÁRIO POSSÍVEL')
    + text(82, 301, 'E se a parte', 63) + text(82, 371, 'fosse em bens?', 63)
    + place(64, 474, 1.43, part('real-house', house()))
    + place(440, 501, 1.14, actor('sol', { tag: 'recipient', pose: { upper: 22, fore: 35 } }))
    + path('M360 617Q411 618 457 663', 'none', '#d6e5b1', 4, 'stroke-dasharray="4 12"')
    + place(355, 628, 1.14, part('share', token()))
    + part('part-label', text(83, 749, 'Uma fração', 34, cream)),
  moves: [
    ['from', 'real-house', 0, { x: -30, duration: .63, ease: 'power2.out' }],
    ['from', 'share', 1.62, { opacity: 0, x: -83, y: -16, duration: .66, ease: 'power2.out' }],
    ['to', 'share', 2.47, { x: 91, y: 117, rotation: 110, duration: 1.08, ease: 'power2.inOut' }],
    ['pose', 'recipient/fore', 2.92, 49, .55], ['pose', 'recipient/head', 3.34, -8, .55],
    ['reveal', 'part-label', 3.40, .51],
  ],
};

function windowFrame() {
  return rect(0, 0, 330, 277, ink, 140)
    + rect(9, 10, 312, 257, '#f3d79b', 132)
    + path('M15 179L171 91L313 189V198H15Z', '#aabe9c')
    + path('M16 191L141 126L311 208Q274 264 211 264H116Q35 258 16 191Z', '#72a38c')
    + line(166, 12, 166, 254, ink, 5) + line(13, 164, 316, 164, ink, 5);
}

const family = {
  id: 'portas-abertas', frame: 2295,
  art: sky('#edd3a3', '#d69f73') + dots('#ab7260')
    + path('M0 817L720 745V1280H0Z', '#b8795c') + path('M-24 950L720 832M186 1280L718 978', 'none', '#855c50', 3)
    + place(93, 365, .95, windowFrame())
    + path('M454 697V425Q454 333 530 330Q618 328 618 424V696Z', '#3d6a63', ink, 5)
    + path('M462 691V426Q462 344 532 342Q602 342 608 426V691Z', '#eed59a')
    + part('door', path('M467 692V427Q467 347 534 346Q597 346 604 427V692Z', '#4e8774', ink, 5)
      + path('M484 681V436Q484 365 530 367Q580 367 586 438V681Z', '#61a08a', ink, 3)
      + ellipse(568, 536, 8, 8, gold, `stroke="${ink}" stroke-width="2"`))
    + place(333, 504, .94, actor('rui', { tag: 'parent', pose: { upper: 15, fore: 33 } }))
    + place(141, 561, .79, actor('bia', { tag: 'bia', pose: { rearUpper: -23, rearFore: -26 } }))
    + place(538, 584, .69, actor('sol', { tag: 'sol', pose: { upper: 20, fore: 32 } }))
    + shadow(288, 1013, 249, 16)
    + path('M86 836L125 848L100 1005Q88 1017 64 1003ZM467 853L515 834L554 982Q536 1005 509 991Z', '#935348', ink, 5)
    + line(103, 858, 78, 990, '#d58c62', 4) + line(494, 861, 533, 978, '#d58c62', 4)
    + path('M25 802Q260 745 532 788L562 838Q326 906 0 853Z', '#935348', ink, 5)
    + path('M27 784Q275 718 537 776L562 820Q327 879 0 836Z', '#e5ab6b', ink, 5)
    + place(84, 732, .82, part('food', bread()))
    + place(252, 674, .78, part('bag', bag()))
    + mark(84, 215, 'OPORTUNIDADE DE MUDANÇA')
    + text(82, 303, 'Portas abertas', 66)
    + part('meal-label', text(84, 349, 'Moradia e comida', 33)),
  moves: [
    ['to', 'door', .24, { scaleX: .20, svgOrigin: '467 425', duration: 1.08, ease: 'power2.inOut' }],
    ['pose', 'parent/head', 1.16, 7, .49], ['pose', 'bia/rearFore', 1.65, -39, .55], ['blink', 'sol', 2.55],
    ['from', 'bag', 2.15, { y: -55, opacity: 0, duration: .63, ease: 'bounce.out' }],
    ['from', 'food', 2.72, { y: -51, opacity: 0, duration: .60, ease: 'back.out(1.35)' }],
    ['reveal', 'meal-label', 2.88, .38],
  ],
};

const opportunity = {
  id: 'vida-depois', frame: 2438,
  art: sky('#dfd3a1', '#88b09b') + dots(ink)
    + path('M0 767L720 655V1280H0Z', '#78a78f')
    + path('M0 891L295 753L575 746L720 806V1280H0Z', '#d4b180')
    + place(615, 655, 1.22, tree('#588773')) + place(37, 642, .91, tree('#457d70'))
    + mark(83, 216, 'SERVIÇOS E ESCOLHAS')
    + text(83, 290, 'Cuidar. Aprender.', 55)
    + place(73, 375, .97,
      path('M25 142H262V331H25Z', '#ede1b4', ink, 4)
      + path('M262 142L316 105V296L262 331Z', '#b2be98', ink, 4)
      + path('M4 142L62 100H313L265 143Z', '#5b8f81', ink, 4)
      + rect(49, 163, 72, 63, '#609687', 4) + rect(137, 208, 90, 122, '#4c746c', 3)
      + place(72, 178, .98, plus(26, cream))
      + text(48, 274, 'SAÚDE', 26))
    + place(345, 422, .86,
      path('M20 81L183 26L312 72V304H20Z', '#e9bd83', ink, 4)
      + path('M185 27L313 72V304L185 279Z', '#b87960', ink, 4)
      + path('M8 88L184 20L317 68L307 77L184 35L17 99Z', '#8a4e52', ink, 5)
      + rect(36, 110, 50, 70, '#8cb29a', 2) + rect(99, 89, 59, 70, '#749d8b', 3)
      + rect(105, 198, 54, 100, '#4b7367', 3) + text(31, 209, 'ESCOLA', 24))
    + place(291, 562, .72, actor('sol', { tag: 'student', pose: { rearUpper: -22, rearFore: -30 } }))
    + place(442, 713, .95, part('book',
      shadow(82, 134, 94) + book())),
  moves: [
    ['from', 'book', .45, { y: 68, rotation: -13, duration: .7, opacity: 0, ease: 'back.out(1.3)' }],
    ['pose', 'student/head', 1.18, 8, .52], ['pose', 'student/rearFore', 1.30, -46, .49],
    ['blink', 'student', 2.72],
  ],
};

export const secondAct = [biaHouse, liquidity, pieces, sale, division, family, opportunity];
