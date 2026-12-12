import { ink, cream, gold, g, part, place, path, rect, ellipse, line, text, mark, seq, shadow, sky, dots, tree } from './art.mjs';
import { professor } from './rigs.mjs';

const green = '#22584c';
const chalk = '#fcf5d6';
export const classroomDuration = 303;
export const classroom = {
  id: 'encerramento-miolonario',
  art: sky('#d6b082', '#b47b63') + dots('#824b49')
    + part('classroom-camera',
      path('M0 924L720 846V1280H0Z', '#825a4e')
      + path('M0 988L720 906M108 1280L648 913M459 1280L720 1006', 'none', '#ab7657', 4)
      + path('M0 914L720 838V857L0 940Z', '#d59167', ink, 3)
      + path('M522 0H720V414L522 451Z', '#805a53', ink, 4)
      + path('M541 0H720V394L541 428Z', '#bad1b2')
      + path('M541 363L616 290L721 332V397L541 429Z', '#7fa48a')
      + path('M539 153L721 133M539 316L721 286M628 0V414', 'none', '#ebcc96', 9)
      + path('M720 408L239 854L52 840L489 451Z', '#f2bb7d', 'none', 0, 'opacity=".24"')
      + rect(51, 182, 620, 486, '#82594a', 12, 'opacity=".54"')
      + rect(48, 163, 602, 484, '#9a5440', 12, `stroke="${ink}" stroke-width="5"`)
      + rect(60, 175, 578, 459, green, 6, `stroke="${ink}" stroke-width="3"`)
      + path('M71 198H626M71 608H626', 'none', '#4b8371', 2)
      + rect(41, 624, 616, 25, '#d69a64', 5, `stroke="${ink}" stroke-width="4"`)
      + rect(527, 617, 42, 7, chalk, 3) + rect(578, 611, 48, 14, '#734d46', 3)
      + part('course-intro',
        mark(99, 256, 'ENRIQUEÇA SUA MENTE', '#cfdbb2')
        + text(97, 344, 'Miolonário', 80, chalk)
        + path('M97 377Q278 363 440 375', 'none', '#d9b97d', 4)
        + path('M515 300L522 272L535 299L563 305L541 320L543 348L522 330L497 342L505 317L485 304Z',
          'none', '#bfcd9d', 2.7))
      + part('cta-line-1a', text(101, 267, 'Quer criar vídeos', 47, chalk))
      + part('cta-line-1b', text(102, 320, 'com IA pelo celular?', 45, chalk))
      + part('cta-line-2', text(104, 378, 'Usando ferramentas gratuitas!', 33, '#d4dfb3'))
      + part('cta-line-3a', text(101, 470, 'ESTÚDIO DE', 57, gold))
      + part('cta-line-3b', text(98, 535, 'BOLSO IA', 72, gold))
      + part('cta-line-4', text(104, 592, 'Link na bio.', 34, chalk))
      + part('underline', path('M101 553Q251 544 431 553', 'none', '#d9b97d', 4, 'data-draw=""'))
      + place(239, 406, .57, part('prof',
        shadow(256, 830, 186, 18) + professor()))
      + place(641, 802, 1.50, tree('#4a7e63'))
      + path('M549 912L552 952L675 1018L704 973V900Z', '#9c6249', ink, 4)
      + path('M549 912L644 855L704 900L673 957Z', '#d29962', ink, 4)
      + line(672, 956, 672, 1013, ink, 4)),
  moves: [
    ['professor', 'prof', 0],
    ['to', 'classroom-camera', 3.78, { scale: 1.11, x: 11, y: 71, svgOrigin: '349 386', duration: .89, ease: 'power3.inOut' }],
    ['to', 'prof', 3.88, { y: 410, x: 65, duration: .75, ease: 'power2.inOut' }],
    ['out', 'course-intro', 3.84, .37],
    ['reveal', 'cta-line-1a', 4.56, .47],
    ['reveal', 'cta-line-1b', 4.95, .49],
    ['reveal', 'cta-line-2', 5.32, .56],
    ['reveal', 'cta-line-3a', 5.76, .48],
    ['reveal', 'cta-line-3b', 6.03, .47],
    ['draw', 'underline', 6.36, .44],
    ['reveal', 'cta-line-4', 6.62, .40],
  ],
};
