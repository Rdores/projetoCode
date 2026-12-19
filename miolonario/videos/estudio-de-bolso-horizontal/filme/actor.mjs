import { TAU, clamp, mix, between, label, path, rect, disc, ellipse, place, linear } from './art.mjs';

const ink = '#29213f';
const skin = '#d99976';
const hair = '#31253c';
const edge = (text) => new Path2D(text);
const jacket = edge('M-49,-164 Q-34,-183 -16,-181 L19,-181 Q44,-178 53,-150 L50,-85 Q34,-73 0,-74 Q-28,-73 -52,-88Z');
const head = edge('M-43,-238 Q-39,-267 -4,-275 Q32,-280 43,-247 L42,-221 Q37,-185 4,-183 Q-30,-183 -42,-217Z');
const hairline = edge('M-44,-224 Q-53,-236 -42,-254 Q-53,-275 -24,-280 Q-6,-301 17,-283 Q43,-290 49,-266 Q61,-253 43,-234 L36,-250 Q22,-253 16,-263 Q3,-245 -27,-248 L-37,-223Z');

function draw(c, shape, fill, weight = 2.6) {
  c.fillStyle = fill; c.fill(shape);
  c.strokeStyle = ink; c.lineWidth = weight; c.lineJoin = 'round'; c.stroke(shape);
}

function limb(c, shoulder, elbow, hand, upper, handAngle) {
  const [sx, sy] = shoulder;
  const [ex, ey] = elbow;
  const [hx, hy] = hand;
  const trans = (color, width) => {
    c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(ex, ey, hx, hy);
    c.lineCap = 'round'; c.lineWidth = width; c.strokeStyle = color; c.stroke();
  };
  trans(ink, 22); trans(upper, 17);
  ellipse(c, hx, hy, 12.6, 9.1, handAngle, skin, ink, 2.4);
  const tx = hx + Math.cos(handAngle - 0.65) * 8;
  const ty = hy + Math.sin(handAngle - 0.65) * 8;
  ellipse(c, tx, ty, 5.8, 4.1, handAngle, skin, ink, 1.6);
}

export function actor(c, x, y, scale, t, state = {}) {
  const { look = 0, jaw = 0, hands = 0, worry = 0, fall = 0, alt = false, suppressShadow = false } = state;
  const rise = 2.7 * Math.sin(t * 2.2);
  const shift = Math.sin(t * 1.12) * 2 + look * 6;
  const shirt = alt ? '#f2936d' : '#ad9dea';
  const jacketColor = alt ? '#863e68' : '#5540a6';
  const shoe = alt ? '#deb286' : '#ede3dc';
  place(c, x, y, scale, fall, () => {
    if (!suppressShadow) ellipse(c, 0, 0, 56, 8.8, 0, '#30204439');
    for (const side of [-1, 1]) {
      path(c, [[side * 24 + shift, -82], [side * 30, -40], [side * 29, -10]], ink, 26);
      path(c, [[side * 24 + shift, -79], [side * 30, -41], [side * 29, -10]],
        side === -1 ? '#51406b' : '#423358', 20);
      ellipse(c, side * 29 + 5, -6, 20, 7.8, 0, shoe, ink, 2.1);
    }
    place(c, shift, rise, 1, 0, () => {
      limb(c, [-43, -155], [-72, -113], [-62 - hands * 33, -102 - hands * 36],
        jacketColor, -0.27 - hands * 0.28);
      draw(c, jacket, jacketColor);
      path(c, [[-18, -178], [20, -178], [23, -83], [-21, -81]], ink, 2, shirt);
      path(c, [[-20, -172], [-28, -121], [-19, -89]], '#b3a0f0', 1.6);
      path(c, [[20, -171], [28, -122], [21, -91]], '#b3a0f0', 1.6);
      path(c, [[-42, -113], [-32, -113]], '#b7a1eb', 2.5);
      rect(c, -13, -196, 26, 23, skin, 8, ink, 2.1);
      const other = clamp(hands + jaw * 0.25);
      limb(c, [43, -153], [71, -122 + 12 * other], [61 + other * 40, -102 - other * 56],
        jacketColor, 0.22 - other * 0.9);
      place(c, look * 3, -look * 2, 1, look * 0.075 - worry * 0.09, () => {
        ellipse(c, -44, -219, 10, 12.4, -0.16, skin, ink, 2.15);
        ellipse(c, 43, -219, 8, 11, 0.1, skin, ink, 2.15);
        draw(c, head, skin);
        draw(c, hairline, hair);
        c.strokeStyle = '#624662'; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(-36, -258); c.quadraticCurveTo(-23, -274, -5, -273); c.stroke();
        c.beginPath(); c.moveTo(3, -271); c.quadraticCurveTo(12, -278, 27, -268); c.stroke();
        const blink = Math.max(0, 1 - Math.abs((t + 1.34) % 5.1 - 2.53) * 10);
        for (const [side, eyeX] of [[-1, -17], [1, 17]]) {
          const eye = Math.max(0.9, (6.9 + worry * 1.4) * (1 - blink));
          ellipse(c, eyeX, -226, 9, eye, 0, '#fff2e3', ink, 1.85);
          if (eye > 1.1) {
            ellipse(c, eyeX + look * 3.4, -226 + hands * 1.2, 3.15, eye * 0.70, 0, ink);
            disc(c, eyeX + look * 3.4 + 0.8, -227.5 + hands * 1.2, 0.9, 'white');
          }
          path(c, [[eyeX - 8, -239 + side * worry * 2], [eyeX, -242 - worry * 2],
            [eyeX + 7, -239 - side * worry * 2]], ink, 2.5);
        }
        path(c, [[2, -222], [5, -214], [0, -212]], '#945e62', 1.6);
        if (jaw > 0.055) {
          ellipse(c, 1, -201, 9.8 - jaw * 2 + 2 * hands, 1.3 + jaw * 8, -0.055, '#452438', ink, 1.5);
          if (jaw > 0.39) ellipse(c, 1, -198, 4.5, jaw * 2.1, 0, '#ed8f87');
        } else {
          c.beginPath(); c.moveTo(-8, -202); c.quadraticCurveTo(0, -198 + 6 * worry, 9, -203 + worry * 2);
          c.lineWidth = 2; c.strokeStyle = ink; c.stroke();
        }
        ellipse(c, -23, -211, 6.3, 3.2, -0.22, '#cb7670');
      });
    });
  });
}

function buildings(c, vanishing, t, distance) {
  const horizon = 327;
  rect(c, 0, 0, 1280, 720, linear(c, 0, 0, 0, 720,
    [[0, '#b7bce8'], [0.53, '#ffd3b3'], [1, '#f9ccaa']]));
  disc(c, vanishing + 150, 238, 79, '#ffe4b8');
  path(c, [[vanishing - 54, horizon], [vanishing + 50, horizon], [1280, 720], [0, 720]], null, 0, '#8b6195');
  path(c, [[vanishing - 47, horizon], [vanishing + 43, horizon], [1030, 720], [232, 720]], null, 0, '#3b355e');
  for (let j = 0; j < 8; j++) {
    const z = j / 7;
    const y = mix(horizon + 10, 716, z ** 2.04);
    const dash = 3 + z * 16;
    path(c, [[mix(vanishing, 628, z) - dash, y], [mix(vanishing, 628, z) + dash, y]],
      '#e8be9e', 1 + z * 5);
  }
  for (const side of [-1, 1]) {
    for (let i = 4; i >= 0; i--) {
      const q = (i + 1) ** -1.04;
      const px = vanishing + side * (74 + q * 476 + distance * 25);
      const ground = horizon + 187 * q;
      const h = (111 + (i % 3) * 36) * (0.38 + q * 1.25);
      const w = 59 + q * 177;
      const x = px - w / 2;
      const x2 = px + w / 2;
      const lean = side * 48 * q;
      const fg = ['#6d578e', '#ba788f', '#9175aa', '#ba87a9', '#c69baf'][i];
      path(c, [[x, ground], [x, ground - h], [x2, ground - h],
        [x2, ground]], '#745d85', 2, fg);
      const flank = side < 0 ? x2 : x;
      path(c, [[flank, ground], [flank + lean * -1, ground - 21 * q],
        [flank + lean * -1, ground - h + 15 * q], [flank, ground - h]], '#725a82', 2, '#a383a9');
      for (let n = 0; n < 3; n++) {
        for (let row = 0; row < Math.max(1, Math.round(h / 74)); row++) {
          rect(c, x + w * (0.13 + n * 0.27), ground - h + 19 * q + row * 37 * q,
            w * 0.14, 15 + 18 * q, (i + row + n) % 3 ? '#433453' : '#f9c8a0', 2, '#8b7195', 1);
        }
      }
      path(c, [[x, ground], [x2, ground]], '#3e3157', 2);
    }
  }
  ellipse(c, 232, 612, 91, 15, -0.03, '#33284444');
  if (t > 0) ellipse(c, 839, 515, 58, 6, 0.06, '#33284440');
}

function car(c, x, y, scale, tilt, time) {
  place(c, x, y, scale, tilt, () => {
    ellipse(c, 0, 3, 106, 13, 0, '#261b443d');
    path(c, [[-102, -17], [-104, -42], [-76, -53], [-42, -83], [30, -83], [67, -56],
      [101, -50], [109, -30], [99, -14]], ink, 3, '#ef8b6f');
    path(c, [[-65, -53], [-38, -75], [25, -75], [51, -54]], '#353052', 2, '#b8c9ec');
    path(c, [[2, -75], [4, -54]], '#353052', 2.8);
    rect(c, 78, -42, 24, 10, '#ffe2b8', 3);
    rect(c, -99, -42, 17, 8, '#9f3e57', 3);
    for (const wx of [-58, 65]) {
      disc(c, wx, -12, 18, ink);
      disc(c, wx, -12, 8.8, '#a2a2bc');
      place(c, wx, -12, 1, time * 16, () => path(c, [[-7, 0], [7, 0]], '#e6dbea', 2));
    }
  });
}

export function street(c, s) {
  const { t, d, turn, voice } = s;
  const demand = turn('06c').start;
  const next = turn('06d').start;
  const sky = turn('06e');
  const action = turn('06f').start - 0.25;
  const fallStarts = Math.max(sky.start + 0.64, action - 2.35);
  const depth = between(t, next - 0.04, next + 1.38);
  const who = s.speaker(t);
  const reaction = between(t, fallStarts, fallStarts + 0.41);
  rect(c, 0, 0, 1280, 720, '#f3dbd0');
  withStreet(c, depth, () => buildings(c, mix(904, 801, depth), t, depth));
  if (depth < 0.999) {
    c.save(); c.globalAlpha = 1 - depth;
    ellipse(c, 639, 354, 382, 164, -0.14, null, '#ae88bf', 1.5);
    ellipse(c, 639, 354, 276, 114, 0.24, null, '#caa4b4', 1.4);
    c.restore();
  }
  const gesture = between(t, 0.32, 1.04) * (1 - between(t, demand - 0.6, demand)) + 0.6 *
    between(t, demand, demand + 0.35) * (1 - between(t, next + 0.23, next + 0.75));
  actor(c, mix(642, 278, depth), mix(651, 608, depth), mix(1.61, 0.94, depth), t, {
    hands: gesture, look: mix(-0.19, 0.83, reaction), worry: 0.92 * reaction,
    jaw: who?.speaker === 'Puck' ? voice(t) : 0
  });
  if (t > fallStarts) {
    const drop = clamp((t - fallStarts) / (action - fallStarts));
    const hit = between(t, action, action + 0.43);
    const settle = between(t, action + 0.43, action + 0.77);
    const y = mix(-20, 486, drop * drop) - 77 * Math.sin(hit * Math.PI) + 13 * settle;
    const x = mix(942, 832, drop) + 175 * hit;
    actor(c, x, y, 0.43, t * 1.7, {
      alt: true, hands: 0.88, worry: 0.85, fall: drop * 0.38 + hit * 1.19, suppressShadow: drop < 0.98
    });
  }
  if (t > action - 0.68) {
    const arrive = clamp((t - action + 0.68) / 0.68);
    const leave = between(t, action + 0.06, action + 1.34);
    const carX = mix(1410, 837, arrive) - leave * 1096;
    const braking = Math.max(0, 1 - Math.abs(t - action) * 4);
    car(c, carX, 500 + leave * 90, 0.56 + leave * 0.41, -0.105 * braking, t);
    for (let j = 0; j < 6; j++) {
      const flash = between(t, action - 0.10, action + 0.04) * (1 - between(t, action + 0.08, action + 0.46));
      if (flash > 0) {
        const a = j / 6 * TAU;
        path(c, [[835 + Math.cos(a) * 22, 457 + Math.sin(a) * 22],
          [835 + Math.cos(a) * (22 + flash * 34), 457 + Math.sin(a) * (22 + flash * 34)]], '#ffdaa5', 3.5);
      }
    }
  }
  if (t > d - 1.5) label(c, '…', 364, 357, { fill: '#fff0db', size: 41 });
}

function withStreet(c, opacity, draw) {
  if (!opacity) return;
  c.save(); c.globalAlpha = opacity; draw(); c.restore();
}
