import {
  ink, cream, gold, coral, leaf, mint, sky, dots, sun, shadow, skyline, g, part, place, path, rect, ellipse,
  line, text, mark, note, seq, middle, centerBody, house, tower, token, tree, crate, certificate, bag, bread, plus, book,
} from './art.mjs';
import { actor } from './rigs.mjs';

function route(d, color) {
  return path(d, 'none', '#274e54', 39) + path(d, 'none', color, 32)
    + path(d, 'none', cream, 2.4, 'stroke-dasharray="7 11" opacity=".61"');
}
function store() {
  return shadow(87, 172, 92)
    + path('M9 28L110 13L171 37V161L111 171H9Z', '#e6b778', ink, 4)
    + path('M110 13L171 37V161L111 171Z', '#ae7b5f', ink, 4)
    + rect(20, 77, 65, 48, '#4f867e', 3, `stroke="${ink}" stroke-width="3"`)
    + path('M89 168V92H111V168', '#335d62', ink, 3)
    + path('M13 50H112L124 77Q116 88 99 80Q84 88 74 80Q61 87 50 80Q37 88 24 80Q10 85 4 75Z',
      '#ad504d', ink, 4)
    + path('M24 78L30 51M50 78L54 51M74 78L76 51M99 78L98 51', 'none', '#f1cd94', 6);
}

const routes = {
  id: 'mesmo-ponto-de-partida', frame: 2567,
  art: sky('#6b9991', '#38636a') + dots(cream)
    + path('M-5 864L415 438L761 580L720 1280H0Z', '#5e8884')
    + route('M345 1020C337 865 338 734 340 644C332 573 253 551 196 530L32 464', '#e4ad73')
    + route('M340 644C369 584 439 552 499 532L721 486', '#8eb78c')
    + mark(83, 219, 'O TEMPO VOLTA A CORRER', cream)
    + part('initial-label', text(82, 300, 'Mesma largada', 63, cream))
    + part('changed-label', text(82, 300, 'Caminhos diferentes', 52, cream))
    + place(140, 531, .72, actor('vera', { tag: 'vera', pose: { upper: 22, fore: 38 } }))
    + place(414, 530, .72, actor('rui', { tag: 'rui', pose: { rearUpper: -20, rearFore: -35 } }))
    + place(272, 629, .89, part('same-l', token()))
    + place(415, 628, .89, part('same-r', token()))
    + place(84, 394, .68, part('business', store()))
    + place(500, 383, .70, part('living', bag()))
    + part('left-label', text(82, 365, 'Abrir um negócio', 26, cream, 'class="body"'))
    + part('right-label', text(391, 365, 'Pagar o essencial', 26, cream, 'class="body"'))
    + place(504, 436, .43, part('expense-food', bread()))
    + place(579, 419, 1, part('expense-health', plus(26, cream)))
    + place(606, 458, .32, part('expense-home', house())),
  moves: [
    ['from', 'vera', .12, { x: 112, duration: 2.55, ease: 'sine.inOut' }],
    ['from', 'rui', .12, { x: -113, duration: 2.55, ease: 'sine.inOut' }],
    ['from', 'same-l', .12, { x: 84, duration: 2.55, ease: 'sine.inOut' }],
    ['from', 'same-r', .12, { x: -84, duration: 2.55, ease: 'sine.inOut' }],
    ['out', 'initial-label', 2.77, .18], ['in', 'changed-label', 2.90, .28, 11],
    ['in', 'business', 4.89, .36, 23], ['in', 'left-label', 4.9, .35, 10],
    ['in', 'living', 6.78, .34, 24], ['in', 'right-label', 6.8, .34, 10],
    ['pose', 'vera/fore', 5.05, 51, .64], ['pose', 'rui/rearFore', 6.91, -48, .54],
    ['in', 'expense-food', 8.51, .34, 9], ['in', 'expense-health', 9.38, .34, 9],
    ['in', 'expense-home', 9.83, .35, 9],
  ],
};

const returns = {
  id: 'ganhos-e-perdas', frame: 2885,
  art: sky('#e0be90', '#ba9777') + dots('#956354')
    + mark(82, 217, 'QUEM INVESTE TAMBÉM CORRE RISCO')
    + text(81, 304, 'Ganhos e perdas', 65)
    + path('M0 501L288 379L720 439V1280H0Z', '#cfad80')
    + path('M103 613H602M103 509H602M103 717H602', 'none', '#9e8165', 2, 'stroke-dasharray="4 7"')
    + line(123, 449, 123, 733, '#5e6355', 3)
    + line(123, 733, 605, 733, '#5e6355', 3)
    + ellipse(123, 615, 9, 9, gold, `stroke="${ink}" stroke-width="3"`)
    + part('profit', path('M123 615L217 601L303 622L387 547L461 553L566 456',
      'none', '#27694c', 10, 'data-draw=""'))
    + part('loss', path('M123 615L217 599L303 637L389 625L463 693L565 716',
      'none', '#983c40', 10, 'data-draw=""'))
    + part('profit-word', text(480, 430, 'Ganho', 36, '#23563c'))
    + part('loss-word', text(488, 698, 'Perda', 35, '#782e3c'))
    + note(125, 765, 'Exemplo · sem escala de valores'),
  moves: [
    ['draw', 'profit', .20, 1.47], ['in', 'profit-word', 1.40, .30, 8],
    ['draw', 'loss', 2.79, 1.28], ['in', 'loss-word', 3.75, .31, 9],
  ],
};

function storefronts(tint, wall) {
  return skyline(0, 156, tint, '#f8d496', 8) + place(121, 18, .77, tower(tint))
    + place(245, 18, .91, house(wall, '#865362'))
    + path('M0 156H467V190H0Z', '#829d83') + line(0, 154, 455, 154, cream, 2);
}

const societies = {
  id: 'dois-lugares', frame: 3050,
  art: sky('#bdc899', '#77a18c') + dots(ink)
    + mark(83, 216, 'DOIS LUGARES HIPOTÉTICOS')
    + text(82, 293, 'Mesmo começo', 63)
    + path('M44 356L643 337V530L44 577Z', '#dfbe8d', ink, 3)
    + path('M44 592L642 545V741L44 802Z', '#69978e', ink, 3)
    + place(154, 369, .81, storefronts('#a77866', '#e0b579'))
    + place(154, 584, .81, storefronts('#497c79', '#c79571'))
    + text(83, 435, 'A', 52) + text(83, 653, 'B', 52, cream)
    + place(101, 490, .52, token()) + place(101, 707, .52, token())
    + place(496, 392, .62, part('basket-a', bag(gold))) + place(496, 607, .62, part('basket-b', bag('#d6aa77')))
    + part('a-jobs', rect(165, 443, 311, 55, '#355855', 5)
      + text(180, 479, 'Mais vagas de trabalho', 26, cream, 'class="body"'))
    + part('b-jobs', rect(165, 656, 311, 55, '#355855', 5)
      + text(180, 692, 'Menos vagas de trabalho', 25, cream, 'class="body"'))
    + part('a-cost', rect(165, 443, 311, 55, '#fff0cd', 5)
      + text(180, 479, 'Salário e aluguel maiores', 24, ink, 'class="body"'))
    + part('b-cost', rect(165, 656, 311, 55, '#fff0cd', 5)
      + text(180, 692, 'Salário e aluguel menores', 24, ink, 'class="body"'))
    + part('receipts', path('M524 408L534 357H581L576 420ZM530 642L535 607H572L571 650Z', cream, ink, 2)
      + path('M541 374H571M539 383H571M537 392H566M543 621H564M542 629H561', 'none', '#a37660', 2)),
  moves: [
    ['in', 'a-jobs', 4.0, .30, 8], ['in', 'b-jobs', 4.24, .30, 8],
    ['out', 'a-jobs', 5.60, .17], ['out', 'b-jobs', 5.60, .17],
    ['reveal', 'a-cost', 5.72, .40], ['reveal', 'b-cost', 5.92, .40],
    ['from', 'receipts', 6.67, { y: 31, opacity: 0, duration: .58, ease: 'back.out(1.4)' }],
  ],
};

const bridge = {
  id: 'uma-ponte-para-prosperar', frame: 3312,
  art: sky('#d6d09a', '#77a693') + dots(ink)
    + sun(529, 457, 108, '#f4d683')
    + path('M0 710Q126 521 296 620Q481 727 720 484V1280H0Z', '#63a08f')
    + path('M0 725Q184 690 278 744Q508 806 720 582V1280H0Z', '#59918a')
    + path('M25 924Q325 819 700 713M77 1034Q366 948 739 825', 'none', '#8cb8a1', 3)
    + mark(83, 220, 'UMA PARTE MUDA TUDO?')
    + part('headline-a', text(80, 298, 'Dividir riqueza', 61) + text(82, 365, 'muda a largada.', 57))
    + part('headline-b', text(81, 303, 'Prosperidade', 65) + text(83, 363, 'precisa de apoio.', 53))
    + path('M0 497L222 565L220 762L0 862Z', '#ad8a66', ink, 4)
    + path('M0 477L222 545V568L0 519Z', '#c4b77a', ink, 4)
    + path('M538 577L720 490V782L536 754Z', '#6d8b66', ink, 4)
    + path('M536 565L720 467V507L538 598Z', '#aac28b', ink, 4)
    + place(550, 402, .81, house('#e1ba80'))
    + part('pier-a', path('M261 615L281 613L305 795L271 806Z', '#b3845e', ink, 4))
    + part('pier-b', path('M368 613L391 612L411 801L376 816Z', '#b3845e', ink, 4))
    + part('pier-c', path('M472 603L493 601L516 773L483 790Z', '#b3845e', ink, 4))
    + part('deck', path('M213 547Q373 635 539 565V594Q369 668 212 574Z', '#ecc68c', ink, 4)
      + path('M222 549L222 504M263 569V524M306 579V537M352 585V546M398 585V543M444 580V538M490 569V526M531 557V513',
        'none', ink, 4) + path('M222 505Q376 564 531 513', 'none', ink, 4))
    + place(177, 532, 1.03, part('starter-token', token()))
    + place(68, 402, .44, actor('bia', { tag: 'traveller', pose: { rearUpper: -15, rearFore: -24 } }))
    + part('supports', rect(83, 741, 439, 40, '#244e50', 5)
      + text(96, 770, 'Renda  ·  Serviços  ·  Oportunidades', 24, cream, 'class="body"')),
  moves: [
    ['from', 'starter-token', .46, { y: -123, rotation: -90, duration: 1, ease: 'bounce.out' }],
    ['pose', 'traveller/head', 1.73, 11, .6], ['pose', 'traveller/rearFore', 2.02, -41, .67],
    ['out', 'headline-a', 4.26, .22], ['in', 'headline-b', 4.53, .33, 12],
    ['from', 'pier-a', 6.52, { y: 112, opacity: 0, duration: .46, ease: 'power3.out' }],
    ['from', 'pier-b', 6.81, { y: 114, opacity: 0, duration: .47, ease: 'power3.out' }],
    ['from', 'pier-c', 7.08, { y: 115, opacity: 0, duration: .48, ease: 'power3.out' }],
    ['reveal', 'deck', 7.26, .90], ['reveal', 'supports', 8.10, .57],
    ['to', 'starter-token', 8.34, { x: 305, y: 21, rotation: 244, duration: 1.31, ease: 'power2.inOut' }],
  ],
};

const question = {
  id: 'sua-parte', frame: 3616,
  art: sky('#224f50', '#182f3a') + dots(cream)
    + sun(346, 597, 203, '#709d86')
    + path('M0 885Q370 837 720 615V1280H0Z', '#315d5b')
    + path('M0 1029Q255 913 383 793L445 731L529 713Q575 707 583 673Q586 652 560 650L508 655L441 670L365 685L301 661Q264 651 245 677Q229 703 260 723L196 750L74 770L0 802Z',
      '#bc7b5a', ink, 6)
    + path('M0 1052V785L118 756L168 930Z', '#d8a75c', ink, 5)
    + path('M89 781L143 925M28 802L82 957', 'none', '#f1c880', 4)
    + path('M251 725Q293 709 329 731Q363 751 422 708M416 740L466 710', 'none', '#884f43', 4)
    + place(362, 608, 2.34, part('last-coin', token()))
    + mark(83, 220, 'E VOCÊ?', gold)
    + text(82, 310, 'O que faria com', 62, cream) + text(82, 379, 'a sua parte?', 74, cream),
  moves: [['from', 'last-coin', 0, { y: -54, rotation: 26, duration: .90, ease: 'power2.out' }]],
};

export const thirdAct = [routes, returns, societies, bridge, question];
