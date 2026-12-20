import {
  T,
  V,
  pi,
  H,
  sin,
  cos,
  key,
  r,
  pulse,
  cl,
  mix,
  group,
  box,
  oval,
  gem,
  rod,
  shade,
  ink,
  yellow,
} from "./kit.mjs";
import { L, D, C, P, Z, move, at, height, hinge } from "./routes.mjs";
import { actor } from "./cast.mjs";
import lips from "./speech.mjs";
function speak(t, id) {
  let v = 0;
  for (let [name, [a, env]] of Object.entries(lips))
    if (name[0] == id) v += env[Math.floor((t - a) * 30)] || 0;
  return v;
}
function turn(t, path, def) {
  let [a, b] = at(path, t - 0.32),
    [c, d] = at(path, t + 0.32);
  return Math.hypot(c - a, d - b) < 0.04 ? def : Math.atan2(c - a, d - b);
}
// Place a foot on a fixed world contact. Swing to the next contact, planting alternately.
export function gait(m, actor, base = 0) {
  let { x, y, z, yaw, v, cycle, run, stairs } = m;
  if (v < 0.14) return {};
  let stride = stairs ? 0.34 : v > 2 ? 0.91 : 0.64;
  let feet = actor.feet.map(([, q, h], i) => {
    let k = i ? -1 : 1,
      f = (cycle + 0.5 * i) % 1;
    let offset = (0.16 - f + r(f, 0.32, 1)) * 2 * stride - 0.04;
    let swing = sin(pi * cl((f - 0.32) / 0.68));
    let dz = cos(yaw) * offset - k * 0.103 * sin(yaw),
      dx = sin(yaw) * offset + k * 0.103 * cos(yaw);
    let lift = swing * (stairs ? 0.24 : 0.119 + 0.14 * run);
    let gy = base + y;
    if (stairs) {
      let start = z >= 32.6 ? 32.6 : z >= 31.4 ? 31.4 : 28;
      let a = start + (0.5 + 2 * (cycle - f)) * 0.34;
      let b = a + 0.68;
      dz = mix(a, b, r(f, 0.32, 1)) - z - 0.05;
      gy = mix(height(a), height(b), r(f, 0.32, 1));
    }
    return V(x + dx, gy + h + lift, z + dz);
  });
  return { feet, cycle, stairs, run: stairs ? 0.27 : v < 2 ? 0.19 : run };
}
function streetPeople(g) {
  let cast = Array.from({ length: 7 }, (_, i) => actor(g, i + 6, i % 3 == 1));
  return (t) =>
    cast.forEach((a, i) => {
      let x = [-1.25, 1.13, -0.77, 9.21, 8.8, 9.5, -1.4][i],
        z = [5, 12, 18, 1, 12, 7, 21][i] + (t - 18) * (i % 2 ? -1.1 : 1.28),
        yaw = i % 2 ? pi : 0;
      a.pose(t, x, 0, z, yaw, {
        ...gait(
          {
            x,
            y: 0,
            z,
            yaw,
            v: 1.1,
            cycle: 10 + t * (i % 2 ? 0.859 : 1),
            run: 0.4,
          },
          a,
        ),
        look: i === 0 ? 0.68 * pulse(t, 21, 22.9) : 0,
      });
    });
}
function extras(g) {
  let cast = Array.from({ length: 9 }, (_, i) =>
    actor(g, i + 4, i % 3 === 1, i === 8 || i === 5),
  );
  let desks = [
    [7.11, 8.45],
    [9.03, 6.99],
    [9.03, 8.45],
    [11.09, 13.84],
    [11.09, 15],
    [9.03, 15],
    [7.11, 15],
    [9.03, 10.34],
  ];
  return (t) =>
    cast.forEach((a, i) => {
      a.hide();
      if (i === 5 && t >= 71 && t < 94) {
        let route = [
          [71, 5, 20.14],
          [75.28, 3.42, 20.14],
          [75.96, 1.75, 20.2],
          [76.49, 1.53, 21.22],
          [79.48, 1.54, 28],
          [81.98, 1.54, 31.4],
          [82.7, 1.54, 32.6],
          [85.2, 1.54, 36],
          [86.16, 1.54, 37.27],
          [86.8, 2.52, 37.33],
          [93.8, 11, 37.38],
        ];
        let m = move(route, t);
        a.pose(t, m.x, m.y, m.z, turn(t, route, H), {
          ...gait(m, a),
          lean: 0.35,
          reach: 0.92,
          look: -0.27,
        });
        return;
      }
      if (t < 49) {
        let spots = [
          [-2.01, -7.67, 1.55],
          [-1.21, -7.72, -1.3],
          [2.71, -6.17, 0.7],
          [3.55, -5.5, pi],
          [-2.78, -10.5, -0.8],
          [1.55, -3, 0],
          [0.35, -0.54, 0.25],
          [-0.5, -1, -0.56],
        ];
        if (!spots[i] || i === 5) return;
        let [x, z, yaw] = spots[i],
          walk = i >= 5 ? 1 : 0;
        z += Math.min(27, walk * (t - 29) * 1.88);
        a.pose(t, x, 0, z, yaw, {
          ...gait(
            { x, y: 0, z, yaw, v: walk * 1.51, cycle: t * 1.18 + i, run: 0.48 },
            a,
          ),
          look: 0.22 * sin(i + t),
          gesture: walk ? 0 : 0.59 + 0.31 * sin(i + 3 * t),
          talk: cl(sin(t * 8 + i * 3)),
        });
      } else if (t >= 49 && t < 73 && i < 8 && i !== 5) {
        let [x, z] = desks[i],
          b = r(t, 67.23 + i * 0.068, 67.94 + i * 0.086);
        let escape = i === 0 || i === 6;
        let path = [
          [68 + i * 0.06, x, z],
          [68.48 + i * 0.06, x - 0.12, z + (i === 0 ? 0.48 : -0.46)],
          [69.57 + i * 0.06, 5.46, z + (i === 0 ? 0.49 : -0.5)],
          [70.44 + i * 0.06, 5.76, i === 0 ? 7.16 : 15.56],
        ];
        if (i === 6)
          path = [
            [67.46, x, z],
            [67.88, x, 14.48],
            [68.51, 5.55, 14.46],
            [69.13, 5.49, 11.95],
            [70.36, 2.1, 11.94],
            [71.21, 0.24, 12.31],
            [73.01, -0.41, 17.76],
          ];
        let m = move(escape ? path : [path[0]], t);
        a.pose(
          t,
          m.x,
          0,
          m.z,
          i === 6 && t > 67.6
            ? turn(t, path, 0)
            : -H + 0.26 * sin(i * 2) + b * 0.8,
          {
            sit: 1 - b,
            look:
              0.1 * sin(i + t) +
              0.62 * r(t, 60.34 + i * 0.05, 60.87 + i * 0.07),
            gesture: 0.87 * b,
            ...(escape ? gait(m, a) : {}),
          },
        );
      } else if (t >= 71 && t < 83 && i >= 7) {
        let z = 15.3 + (t - 73.3) * 2.72 + (i === 7 ? 2.41 : 0),
          x = -1.74 + 0.13 * sin(i + t);
        let m = {
          x,
          y: 0,
          z,
          yaw: 0,
          v: 2.72,
          cycle: 10 + (t - 73.3) * 1.495 + i * 0.23,
          run: 1,
        };
        if (z > 37.8) {
          m.x += z - 37.8;
          m.z = 37.8;
          m.yaw = H;
        }
        if (z > 28) {
          m.y = height(z);
          m.stairs = z < 36;
          m.cycle = (z >= 32.6 ? z - 32.6 : z - 28) / 0.68;
        }
        a.pose(t, m.x, m.y, m.z, m.yaw, {
          ...gait(m, a),
          lean: i == 8 ? 0.25 : 0,
          look: i == 7 ? -0.49 : 0,
        });
      }
    });
}
function yard(g) {
  let arr = Array.from({ length: 22 }, (_, i) => {
    let q = group(g),
      chase = i % 2,
      skin = chase ? "a99474" : "d88353",
      c = chase
        ? "735352"
        : ["da3025", "2568b5", "da8f12", "146149", "edeeec"][
            Math.floor(i / 2) % 5
          ];
    let torso = group(q, 0, 0.89, 0);
    oval(torso, c, 0, 0.317, 0, 0.229, 0.37, 0.15);
    gem(torso, skin, 0, 0.783, 0, 0.141, 0.169, 0.14);
    gem(torso, ink, 0, 0.88, -0.017, 0.164, 0.129, 0.152);
    let limbs = [];
    for (let k of [-1, 1]) {
      let leg = group(q, k * 0.1, 0.91, 0);
      rod(leg, ink, [0, 0, 0], [0, -0.429, 0], 0.108, 0.074);
      let knee = group(leg, 0, -0.42, 0);
      rod(knee, ink, [0, 0, 0], [0, -0.409, 0], 0.076, 0.054);
      oval(knee, ink, 0, -0.423, 0.045, 0.072, 0.063, 0.132);
      let arm = group(torso, k * 0.21, 0.53, 0);
      rod(arm, c, [0, 0, 0], [0, -0.28, 0], 0.071, 0.057);
      rod(arm, skin, [0, -0.28, 0], [0, -0.36, 0.251], 0.056, 0.039);
      limbs.push({ leg, knee, arm, k });
    }
    let sh = shade(g, 0, -7.2, 0, 1.21, 0.86);
    return { q, torso, limbs, sh };
  });
  return (t) =>
    arr.forEach(({ q, torso, limbs, sh }, i) => {
      let j = i >> 1,
        dir = j % 2 ? 1 : -1,
        bad = i % 2,
        v = 2.15 + (j % 4) * 0.472,
        phase = (t - 109) * v * 3.65 + i * 2;
      let z =
          38.5 +
          dir * ((t - 109) * v + (((j * 7) % 11) - 5) * 0.81 - bad * 1.84),
        x = 21.12 + j * 0.91 + 0.26 * sin(t + j);
      q.position.set(x, -7.2 + 0.061 * Math.abs(sin(phase)), z);
      sh.position.set(x, -7.18, z);
      q.rotation.y = dir < 0 ? pi : 0;
      torso.rotation.x = 0.22 + bad * 0.35;
      for (let { leg, knee, arm, k } of limbs) {
        leg.rotation.x = 0.88 * sin(phase) * k - 0.32;
        knee.rotation.x = 0.57 + 0.44 * cos(phase) * k;
        arm.rotation.x = bad
          ? -0.95 + 0.18 * k * sin(phase)
          : -0.88 * k * sin(phase);
      }
    });
}
export function company(g, city, set) {
  let actors = [
      actor(g, 0),
      actor(g, 1, true),
      actor(g, 2),
      actor(g, 3, false, true),
    ],
    outside = yard(g),
    crowd = extras(g),
    walk = streetPeople(city);
  function play(t) {
    let [l, d, c, p, z] = [L, D, C, P, Z].map((path) => move(path, t));
    let [da, ca, prof, student] = actors;
    let till = (a, b) => r(t, a, b),
      beat = (a, b, w) => pulse(t, a, b, w);
    let news = beat(55.59, 60.28, 0.67),
      offer = beat(57.2, 60.26, 0.58),
      alert = beat(120.59, 126.32, 0.73),
      call = beat(108.61, 127.2, 0.83) + beat(35, 49, 0.61);
    let h =
      t < 54
        ? turn(t, D, -2.48)
        : t < 69.94
          ? -H +
            1.34 * beat(55.8, 60.43, 0.48) -
            0.94 * beat(60.67, 68.92, 0.52) +
            2.06 * beat(69, 69.54, 0.35)
          : t < 89.55
            ? turn(t, D, H)
            : key(t, [
                [89.55, H],
                [90, H],
                [91, pi],
                [91.65, 4.32],
                [96.68, 4.32],
                [98, 1.49],
                [104, 1.8],
                [105, 2.54],
                [106, 2.05],
                [113.2, 1.56],
                [114.38, pi],
                [126.46, pi],
                [127.03, 4.66],
                [132, 4.66],
                [134, 5.57],
                [140, 4.61],
              ])[0];
    if (t < 36.7) h = -2.39 + 2.39 * r(t, 35.65, 36.73);
    if (t >= 90 && t < 91.1) h = H + hinge(t);
    const closing = beat(93.92, 95.71, 0.43);
    h = mix(h, pi * 1.5 - hinge(t), closing);
    let dHands = [];
    if (news > 0)
      dHands[0] = V(7.37, 0.65 + news * 0.394, 11.37 + 0.201 * offer);
    if ((t > 89.61 && t < 91.31) || (t > 94.1 && t < 95.68)) {
      let k = set.handle.localToWorld(
        V(t < 92 ? -0.15 : 0.15, t < 92 ? 0 : 0.04, -0.076),
      );
      dHands[0] = k;
    }
    if (t > 104.68 && t < 107.31) dHands[0] = V(19.92, -2.44, 39.49);
    const stride = gait(d, da);
    // A side step while pulling: keep the feet ordered across the hips
    // instead of projecting them across the velocity vector.
    if (t >= 93.92 && t <= 96.38) {
      stride.feet = da.feet.map(([, , height], i) => {
        const side = i ? -1 : 1;
        const step = Math.max(0, side * sin((t - 93.92) * pi * 4.1));
        return V(
          d.x + side * 0.117 * cos(h) - 0.054 * sin(h),
          d.y + height + 0.064 * step,
          d.z - side * 0.117 * sin(h) - 0.054 * cos(h),
        );
      });
    }
    da.pose(t, d.x, d.y, d.z, h, {
      ...stride,
      run: t > 89.58 && t < 96.4 ? 0 : stride.run || 0,
      hands: dHands,
      phone: news ? "news" : null,
      offset: [0.055, 0.081, 0.055],
      rot: [-0.21, 0.72, 0.02],
      talk: speak(t, "D"),
      sit: beat(53.03, 69.26, 0.53),
      lean:
        0.15 * news +
        0.087 * beat(89.42, 91.2, 0.45) +
        0.22 * beat(93.92, 95.44, 0.4) +
        0.24 * beat(104.75, 107.26, 0.42),
      look:
        -1.27 * beat(37, 39.41, 0.46) -
        1.21 * beat(43.61, 45.24, 0.42) +
        0.19 * sin(1.2 * t) +
        0.43 * beat(56, 60.28, 0.47),
      nod: news * 0.51 + 0.54 * beat(105.27, 111.29, 0.44),
      gesture:
        0.79 * beat(31.37, 32.66, 0.31) +
        0.73 * beat(35.37, 36.1, 0.41) +
        0.82 * beat(69, 70.12, 0.28) +
        0.94 * beat(115.97, 117.08, 0.29),
    });
    d.device = da.prop.position.toArray();
    let ch =
      t < 46.41
        ? pi
        : t < 49
          ? 2.8
          : t < 57.24
            ? turn(t, C, H)
            : t < 70.02
              ? -1.96 + 3.28 * beat(67.62, 69.46, 0.51)
              : t < 93.82
                ? turn(t, C, H)
                : key(t, [
                    [93.82, 2.3],
                    [96, -0.18],
                    [103, 0.89],
                    [112, 0.33],
                    [116, 0.19],
                    [117.9, 0.02],
                    [120, 0.69],
                    [126.33, 0.65],
                    [127.22, -1.19],
                    [130, -1.19],
                    [131, 0.14],
                    [132, 0.65],
                    [134, 0.73],
                    [139, -1],
                  ])[0];
    let caHands = [];
    if (call)
      caHands[0] = V(
        c.x + 0.219,
        c.y + 0.91 + 0.29 * call + 0.112 * alert + 0.043 * sin(5 * t),
        c.z + (t < 50 ? -0.34 : 0.263 + 0.166 * alert),
      );
    if (t >= 64.59 && t < 66.5) caHands[1] = V(c.x - 0.53, 1.29, c.z - 0.213);
    ca.pose(t, c.x, c.y, c.z, ch, {
      ...gait(c, ca),
      sit: beat(57.15, 63.68, 0.57),
      hands: caHands,
      phone: call ? (t >= 119.86 ? "alert" : "call") : null,
      offset: [0.014, 0.08, 0.077],
      rot: [-0.28, mix(t < 50 ? 0 : -2.42, 0.39, alert), 0.022 * sin(t * 4)],
      look:
        0.14 * sin(2 * t) -
        0.38 * beat(64.28, 67.34, 0.38) +
        0.74 * beat(67.9, 69.14, 0.32) -
        0.13 * beat(117.28, 119.3, 0.39),
      nod:
        call * (0.57 - 0.4 * alert) -
        0.39 * beat(117.51, 119.23, 0.24) +
        0.18 * beat(62, 64, 0.32),
      talk: speak(t, "C"),
      gesture: 0.64 * beat(67.26, 68.64, 0.41),
      lean: 0.14 * beat(64, 67, 0.43) - 0.16 * beat(67.05, 67.62, 0.28),
    });
    c.device = ca.prop.position.toArray();
    if (t > 48 && t < 76) {
      let fall = till(67.14, 68.61);
      prof.pose(t, p.x, -0.34 * fall, p.z, 1.03 - 1.75 * till(60.41, 61.17), {
        ...gait(p, prof),
        sit: fall,
        lean: 0.16 * beat(65.28, 67.13, 0.66) - 0.59 * fall,
        gesture: t < 60.4 ? 0.49 + 0.46 * sin(4 * t) : 0.64 * beat(65, 67, 0.6),
        reach: 0.86 * beat(65.77, 67.81, 0.59),
        look: 0.7 * beat(60.31, 61.13, 0.4) + 0.2 * sin(1.6 * t),
        nod: 0.33 * beat(63.2, 66.51, 0.39),
        talk: t < 60.3 ? cl(0.51 + 0.43 * sin(17 * t)) : fall,
      });
    } else prof.hide();
    if (t >= 54) {
      let attack = beat(66.77, 68.82, 0.28),
        hands = [];
      if (attack > 0.65)
        for (let i = 0; i < 2; i++)
          hands[i] = V(
            p.x + (i ? 0.15 : -0.15),
            1.36 - 0.41 * till(67.27, 68.6),
            p.z + 0.119,
          );
      student.pose(
        t,
        z.x,
        z.y,
        z.z,
        t < 62.64
          ? turn(t, Z, H)
          : t < 69
            ? 1.31 + 0.93 * till(65.4, 66.76)
            : turn(t, Z, -H),
        {
          ...gait(z, student),
          hands,
          lean: 0.18 + 0.81 * beat(62.63, 66.19, 0.57) + 0.42 * attack,
          nod: 0.38 * beat(61.3, 65.65, 0.79) - 0.44 * attack,
          reach: 0.966 * attack + 0.67 * till(72, 73),
          talk: 0.923 * attack,
          look: 0.27 * sin(t * 3),
        },
      );
    } else student.hide();
    crowd(t);
    outside(t);
    return [l, d, c, p, z];
  }
  return { play, actors, walk };
}
