import {
  T,
  pi,
  H,
  V,
  add,
  group,
  box,
  oval,
  gem,
  mat,
  shade,
  rod,
  aim,
  sin,
  cos,
  cl,
  phone,
  ink,
  red,
  yellow,
  milk,
  pulse,
  key,
  r,
  mix,
} from "./kit.mjs";
import { move, L } from "./routes.mjs";
const skin = "cf8b62";
function arm(g, k) {
  let a = group(g),
    sleeve = rod(a, "275552", [0, 0, 0], [0, 1, 0], 0.083, 0.052),
    wrist = rod(a, skin, [0, 0, 0], [0, 1, 0], 0.048, 0.032),
    palm = group(a);
  oval(palm, skin, 0, 0, 0, 0.049, 0.028, 0.063);
  let fingers = [];
  for (let i = 0; i < 4; i++) {
    let m = group(palm, (i - 1.5) * 0.021, 0, -0.029);
    rod(m, skin, [0, 0, 0], [0, 0, -0.054 + i * 0.004], 0.012, 0.01);
    rod(
      m,
      skin,
      [0, 0, -0.052 + i * 0.004],
      [0, -0.013, -0.086 + i * 0.005],
      0.01,
      0.007,
    );
    fingers.push(m);
  }
  let thumb = rod(
    palm,
    skin,
    [-k * 0.035, 0, 0.02],
    [-k * 0.067, 0.017, -0.045],
    0.017,
    0.012,
  );
  return {
    a,
    palm,
    place(base, pos, rot, grip = 0) {
      a.visible = true;
      palm.position.copy(pos);
      palm.rotation.set(...rot, "YXZ");
      let u = palm.localToWorld(V(0, 0, 0.038));
      a.worldToLocal(u);
      let b = base.clone().lerp(u, 0.55);
      aim(sleeve, base, b);
      aim(wrist, b, u);
      fingers.forEach((m, i) => (m.rotation.x = -grip * (i ? 1 : 0.16)));
      thumb.rotation.y = grip * 0.5;
    },
  };
}
export function bedroom(scene, camera, keys) {
  let sh = shade(scene, 0.031, 0.621, 0.116, 0.187, 0.298),
    cell = phone(scene),
    right = arm(scene, 1),
    left = arm(scene, -1);
  return (t) => {
    let up = r(t, 2.27, 4.36),
      down = r(t, 13.94, 15.1),
      touch = pulse(t, 0.53, 1.45, 0.85),
      hand = pulse(t, 4.91, 5.62, 0.61) + pulse(t, 9.19, 9.95, 0.617),
      hold = r(t, 1.51, 2.31);
    if (t < 15) {
      let pos = V(0.031 + 0.003 * sin(t * 74) * (t < 1.42), 0.639, 0.116).lerp(
        V(
          0.089 + 0.009 * sin(t * 2),
          1.059 + sin(t * 1.8) * 0.008 - 0.26 * down,
          0.415,
        ),
        up,
      );
      sh.visible = t < 2.66;
      cell.position.copy(pos);
      cell.rotation.set(
        mix(-H, -0.408, up) + 0.02 * sin(t * 2) * up,
        0.082 * up,
        0.046 * sin(t) * up,
      );
      cell.screen(
        t < 1.42 ? "alarm" : t < 5.58 ? "lock" : t < 9.9 ? "class" : "work",
      );
      cell.updateMatrixWorld(true);
      camera.position.set(
        0.122 + 0.054 * up,
        0.965 + 0.248 * up,
        0.469 + 0.248 * up,
      );
      let target = pos.clone();
      target.x += 0.121 * pulse(t, 7.12, 8.04, 0.82);
      target.y += 0.009 + 0.073 * pulse(t, 7, 8.13, 0.79) + 0.08 * down;
      camera.lookAt(target);
      camera.rotateZ(0.111 * (1 - up) + 0.014 * sin(t));
      let finger = cell.localToWorld(
        V(
          0.052 + 0.024 * (1 - hand),
          -0.14 + 0.13 * hand,
          0.104 - 0.083 * hand,
        ),
      );
      let hit = V(0.072, 0.684, 0.286);
      right.place(
        V(0.449, 0.442 + 0.314 * up, 0.59 + 0.261 * up),
        t < 2.44
          ? V(0.354, 0.63, 0.444).lerp(hit, touch)
          : V(0.354, 0.63, 0.444).lerp(finger, r(t, 2.44, 4.98)),
        [t < 2.44 ? -0.24 : 0.44, t < 2.44 ? 0.18 : 0.66, -0.21],
        0.82,
      );
      let grip = cell.localToWorld(V(-0.045, -0.064, -0.036));
      left.place(
        V(-0.231, 0.478 + 0.309 * up, 0.737),
        V(-0.361, 0.544, 0.441).lerp(grip, hold),
        [up * 0.98, -0.28, -0.49],
        0.74,
      );
      left.a.visible = t > 1.54;
    } else {
      cell.visible = left.a.visible = false;
      let take = r(t, 15.11, 15.98),
        lift = r(t, 16.07, 16.98);
      keys.position.set(
        2.59 - 0.108 * lift,
        0.985 + 0.186 * lift,
        1.98 - 0.571 * lift,
      );
      keys.rotation.x = -lift * 1.17;
      let p = V(2.15, 1.029, 2.23).lerp(
        keys.position.clone().add(V(-0.034, 0.028, 0.02)),
        take,
      );
      right.place(
        V(1.88, 0.884, 2.33 - lift * 0.68),
        p,
        [0, -H, -0.12],
        0.92 * lift,
      );
      camera.position.set(2.19, 1.384 + 0.12 * lift, 2.116 - 0.566 * lift);
      camera.lookAt(keys.position.clone().lerp(V(2.76, 1.1, 1.135), lift));
    }
  };
}
export function body(cam) {
  let arms = [arm(cam, -1), arm(cam, 1)];
  return (t, phase, run) => {
    for (let i = 0; i < 2; i++) {
      let k = i * 2 - 1,
        u = sin(phase * 2 * pi) * k,
        reach = pulse(t, 52.95, 54.1, 0.52) + pulse(t, 69.27, 70.49, 0.46);
      let a = arms[i];
      a.a.visible = run > 0.02 || reach > 0.01;
      if (a.a.visible)
        a.place(
          V(0.265 * k, -0.66, 0.051),
          V(
            (0.227 + 0.039 * u) * k,
            -0.647 + run * (0.205 + 0.136 * u) + reach * 0.373,
            -0.469 - 0.114 * u - 0.053 * reach,
          ),
          [0.33 + u * 0.154, 0.265 * k, -k * 0.71],
          run * 1.12,
        );
    }
  };
}
export function view(cam, t, l, d, c, p, z) {
  let { x, y, z: b, cycle, v } = l;
  let running = cl(v / 2.75);
  let bump =
    pulse(t, 67, 67.18, 0.18) +
    pulse(t, 126.29, 126.43, 0.14) +
    pulse(t, 128.27, 128.42, 0.12);
  let sit = pulse(t, 53.19, 69.29, 0.76);
  let dy =
    1.621 -
    sit * 0.43 +
    (0.015 + 0.008 * running) * running * sin(cycle * 4 * pi) +
    0.009 * sin(t * (t > 70 ? 4 : 2)) -
    0.098 * pulse(t, 57.22, 60.26, 0.68) -
    0.218 * pulse(t, 121.14, 126.38, 0.71) +
    0.046 * pulse(t, 106, 112, 0.96);
  cam.position.set(
    x + 0.024 * running * sin(cycle * 2 * pi),
    y + dy,
    b + 0.006 * sin(t * 2),
  );
  let a = key(t, [
    [29, 0, 2.63, -4],
    [30.36, -1, 1.87, -5],
    [31.26, d.x, 1.54, d.z],
    [36.73, d.x, 1.49, d.z],
    [38.73, d.x, 1.44, d.z],
    [40.02, -0.21, 1.57, b + 5],
    [43, -0.28, 1.47, b + 4],
    [44.12, d.x, 1.45, d.z],
    [45.68, d.x, 1.45, d.z],
    [46.46, c.x, 1.42, c.z],
    [47.48, 0.9, 1.62, 10.78],
    [49.2, 2.78, 1.87, 11.56],
    [51.45, 7, 1.22, 11.8],
    [52.59, 9.4, 1.1, 12.99],
    [53.65, 8.14, 0.79, 13.41],
    [54.09, 7.13, 0.84, 13.44],
    [54.76, 3.48, 1.46, 9.45],
    [55.77, 3.54, 1.52, 9.83],
    [56.35, 7.13, 1.21, 11.22],
    [57.28, 7.13, 1.12, 11.22],
    [57.91, ...d.device],
    [60.36, ...d.device],
    [60.97, 2.97, 1.5, 11.39],
    [62.88, 3.61, 1.33, 11.04],
    [63.99, 3.58, 1.01, 11.33],
    [64.62, c.x, 1.43, c.z],
    [65.41, c.x, 1.45, c.z],
    [66, 4.07, 1.3, 10.89],
    [67.43, 4.71, 1.28, 10.09],
    [67.86, 4.96, 1, 9.98],
    [68.36, c.x, 1.38, c.z],
    [68.93, c.x, 1.44, c.z],
    [69.5, d.x, 1.51, d.z],
    [70.69, d.x, 1.33, d.z],
    [71.63, 2.7, 1.39, 11.91],
    [72.91, 0.31, 1.4, 13.16],
    [73.74, -0.24, 1.34, b + 4],
    [77.44, 0, 1.25, b + 5],
    [79.55, 0, landTarget(b), b + 3.28],
    [84.6, 0.12, landTarget(b), b + 3.24],
    [85.73, 0.24, -2.44, 38.85],
    [86.55, x + 3, -2.33, 38.65],
    [88.94, 14, -2.26, 38.54],
    [90.44, 14.34, -2.38, 38.83],
    [91.58, 15.63, -2.29, 38.84],
    [92.86, 18.21, -2.2, 39.06],
    [93.64, 16, -1.97, 41.76],
    [94.43, 15.26, -2.34, 38.1],
    [95.59, 14.1, -2.32, 38.77],
    [96.26, 14.12, -2.16, 38.76],
    [97.16, 16.59, -2.16, 36.81],
    [98.09, 20, -2.11, 37.98],
    [100.87, 37, -4.93, 36.31],
    [103.89, 34, -5.93, 39.84],
    [104.46, 20.44, -2.21, 39.81],
    [105, d.x, -2.081, d.z],
    [106.03, d.x, -2.19, d.z],
    [106.83, 21, -3, 39.55],
    [107.93, 23.8, -7, 38.14],
    [110.9, 23.17, -6.9, 37.1],
    [113.48, 24, -6.5, 39.49],
    [114, 20.24, -2.74, 37.49],
    [114.53, c.x, -2.21, c.z],
    [115.99, c.x, -2.24, c.z],
    [116.51, d.x, -2.06, d.z],
    [117.57, d.x, -2.1, d.z],
    [118.11, c.x, -2.12, c.z],
    [120.52, c.x, -2.23, c.z],
    [121.86, ...c.device],
    [126.39, ...c.device],
    [127.05, 14.09, -2.29, 38.56],
    [129.78, 14, -2.46, 38.73],
    [130.83, c.x, -2.12, c.z],
    [132.42, c.x, -2.17, c.z],
    [133.53, 16, -2, 41.67],
    [136, 16, -2, 41.67],
    [139.15, 14, -2.2, 38.5],
    [142.67, 16, -2.1, 41.72],
    [144.69, 14, -2.25, 38.73],
  ]);
  cam.lookAt(...a);
  cam.rotateZ(
    0.011 * sin(t * 1.91) +
      0.019 * running * cos(cycle * 2 * pi) +
      0.058 * bump,
  );
  cam.rotateX(0.051 * bump + 0.004 * sin(3 * t));
}
function landTarget(b) {
  return -1.71 * (cl((b + 3.2 - 28) / 3.4) + cl((b + 3.2 - 32.6) / 3.4)) + 0.61;
}
