import {
  T,
  V,
  pi,
  H,
  sin,
  cos,
  cl,
  key,
  r,
  pulse,
  add,
  group,
  box,
  oval,
  gem,
  rod,
  shade,
  sign,
  ink,
  yellow,
  milk,
  green,
} from "./v04/kit.mjs";
import { campus } from "./v04/campus.mjs";
import { actor } from "./v04/cast.mjs";
import { arm, body } from "./v04/arms.mjs";
const world = new T.Scene(),
  set = campus(world),
  g = set.low,
  cam = new T.PerspectiveCamera(73, 9 / 16, 0.018, 74),
  renderer = new T.WebGLRenderer({
    antialias: false,
    preserveDrawingBuffer: true,
  }),
  canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d", { alpha: false });
renderer.setSize(720, 1280, false);
g.add(cam);
const d = actor(g, 0),
  c = actor(g, 1, true),
  arms = body(cam);
import { sedan } from "./auto.mjs";
import { locations } from "./locations.mjs";
import { L, D, C, route, walk, talk } from "./move.mjs";
import { mobile } from "./phones.mjs";
const { inside, lot, cell } = locations(g),
  left = arm(cam, -1),
  right = arm(cam, 1),
  own = mobile(cam),
  wp = (x, y, z) => V(x, y - 3.6, z),
  lights = world.children.filter((a) => a.isLight);
const A = sedan(lot, 15, 68),
  B = sedan(lot, 20.8, 71, true);
A.door.rotation.y = -1.19;
const flame = Array.from({ length: 12 }, (_, i) =>
  gem(set.yard, i % 2 ? "!ffac35" : "!ed5423", 16.9, 1.7, -2, 0.22, 0.43, 0.24),
);
const people = Array.from({ length: 4 }, (_, i) =>
  actor(g, i + 4, i === 1, i === 2),
);
function aim(t, l, a, b) {
  let { x, y, z, cycle, speed } = l,
    X = a.x,
    Z = a.z,
    U = b.x,
    W = b.z;
  const blink = pulse(t, 30.5, 30.64, 0.14),
    run = cl(speed * 0.54);
  cam.position.set(
    x + 0.018 * run * sin(2 * pi * cycle),
    y +
      1.621 +
      0.009 * sin(4 * (t + 133.966)) +
      0.023 * run * sin(4 * pi * cycle) -
      0.064 * blink,
    z + 0.006 * sin(2 * (t + 133.966)),
  );
  let target = key(t, [
    [0, 16, 1.6, 41.67],
    [0.45, 16, 1.58, 41.67],
    [1.21, 14, 1.22, 38.71],
    [1.66, 14, 1.22, 38.71],
    [2.25, X, 1.58, Z],
    [2.91, X, 1.51, Z],
    [3.42, U, 1.54, W],
    [4.18, U, 1.53, W],
    [4.84, 15.54, 1.2, 41.65],
    [5.8, 16.09, 1.35, 42.26],
    [7.62, 16.02, 1.4, 46],
    [8.02, 14.51, 1.35, 44.38],
    [8.56, 16, 1.14, 41.8],
    [9.49, 16, 1.52, 41.8],
    [10, 18.6, 1.44, 44],
    [10.8, U, 1.45, W],
    [13.44, U, 1.52, W],
    [14.15, X, 1.56, Z],
    [15.19, X, 1.6, Z],
    [15.78, U, 1.52, W],
    [24.79, U, 1.52, W],
    [26.3, X, 1.53, Z],
    [30.6, X, 1.56, Z],
    [31.16, 16, 1.24, 54],
    [32.28, 14.21, 1.58, 50],
    [33.7, 16.92, 1.84, 52.62],
    [35, 15.87, -0.04, 54.46],
    [36.28, 15.88, -0.86, 55.68],
    [37.96, 17.55, -1.28, 56.95],
    [39.9, 17.22, -1.8, 56.86],
    [40.5, 17.22, -1.8, 56.86],
    [42, 23, -1.77, 56],
    [43.7, 36, 1, 38.7],
    [45.2, 36, -1.6, 40.3],
    [46.41, 21, -1.2, 56.13],
    [55.85, 21, -1.22, 56.13],
    [56.58, 18.85, -0.49, 55.38],
    [57.46, U, -0.29, W],
    [60.86, U, -0.29, W],
    [61.77, 17.13, -2.28, 61],
    [64, 16, -2.43, 64],
    [66, 16.16, -2.26, 67],
  ]);
  cam.lookAt(wp(...target));
  cam.rotateZ(
    0.011 * sin((t + 133.966) * 1.91) +
      0.021 * run * cos(cycle * 2 * pi) +
      0.034 * blink,
  );
  cam.rotateX(0.004 * sin(3 * (t + 133.966)));
  cam.fov =
    73 -
    14 * pulse(t, 11.2, 13.24, 0.58) -
    22 * pulse(t, 16.22, 24.4, 0.74) -
    20 * pulse(t, 27.3, 30.2, 0.55) -
    11 * pulse(t, 39, 40.34, 0.52) -
    17 * pulse(t, 43, 45.55, 0.67) -
    8 * pulse(t, 57.32, 60.6, 0.53);
  cam.updateProjectionMatrix();
  arms(t, cycle, run * 0.91);
}
function hall(t, l, a, b) {
  set.p2.rotation.y = 1.55 * (r(t, 4.79, 5.66) - r(t, 8.09, 9.04));
  set.handle.rotation.x =
    0.29 * (pulse(t, 0.85, 1.55, 0.12) + pulse(t, 3.9, 4.3, 0.1)) * sin(29 * t);
  set.door.rotation.y = 0.018 * sin(49 * t) * pulse(t, 0.1, 5.9, 0.22);
  const p = set.latch.getWorldPosition(V()),
    hold = pulse(t, 4.17, 5.06, 0.47);
  let dy = key(t, [
    [0, 5.57],
    [0.8, 4.71],
    [1.4, 4.71],
    [2.06, 7.68],
    [2.65, 7.68],
    [3.42, 6.25],
    [5.62, 6.25],
    [8, 6.2],
    [10, 9],
    [14, 8.95],
    [15, 8.13],
    [19, 8.18],
    [22, 8.85],
    [26.7, 8.99],
    [30.4, 9.1],
    [31.26, 6.36],
    [42, 6.28],
    [46, 8.8],
    [58, 8.8],
    [60, 6.28],
    [67, 6.28],
  ])[0];
  let cy = key(t, [
    [0, 0.73],
    [3, 0.81],
    [4, 0.17],
    [7, 0.07],
    [8, -0.86],
    [10.52, -2.77],
    [13, -2.65],
    [14, -1.64],
    [16.3, -1.83],
    [18.7, -2.66],
    [24.3, -2.78],
    [27, -1.58],
    [30.52, -1.75],
    [31.12, 0.06],
    [38, 0.16],
    [40, 1.56],
    [54, 1.33],
    [60.75, 1.74],
    [61.65, -0.29],
    [65, 0],
  ])[0];
  let td = talk("D", t),
    tc = talk("C", t);
  d.pose(t, a.x, a.y, a.z, dy, {
    ...walk(d, a, dy),
    talk: td,
    look: 0.29 * sin(t * 2) * td,
    nod: 0.36 * hold + 0.12 * td * sin(t * 9),
    lean: 0.14 * hold + 0.16 * pulse(t, 30.6, 31.08, 0.21),
    gesture:
      0.66 * pulse(t, 1.8, 2.44, 0.29) +
      0.55 * pulse(t, 14, 14.61, 0.24) +
      0.56 * pulse(t, 28.06, 29.61, 0.31),
    hands: hold ? [null, wp(a.x - 0.27, 1, a.z + 0.16).lerp(p, hold)] : null,
  });
  c.pose(t, b.x, b.y, b.z, cy, {
    ...walk(c, b, cy),
    talk: tc,
    gesture:
      0.89 * pulse(t, 3.19, 4.3, 0.3) +
      0.55 * pulse(t, 11.59, 12.55, 0.35) +
      0.44 * pulse(t, 16.21, 18.06, 0.37),
    look: 0.13 * sin(2 * t) + 0.37 * pulse(t, 12, 12.74, 0.27),
    lean: 0.21 * pulse(t, 30.56, 31.23, 0.2),
    nod: 0.09 * sin(8 * t) * tc + 0.15 * pulse(t, 57.81, 58.6, 0.25),
    smile: pulse(t, 16, 30.44, 0.45),
  });
  cell.position.x = 17.07 + 0.008 * sin(96 * t) * pulse(t, 38, 40.5, 0.17);
  people.forEach((v, i) => {
    if (t < 40 || t > 47) return v.hide();
    let m = route(
      [
        [40, 24 + i * 2.15, 48 + i * 1.9],
        [47, 24 + i * 2.15, 64 - i * 2.5],
      ],
      t,
    );
    m.y = -3.6;
    v.pose(t, m.x, m.y, m.z, m.yaw, { ...walk(v, m, m.yaw), lean: 0.15 });
  });
  let u = pulse(t, 45.38, 55.55, 0.7);
  own.visible = left.a.visible = right.a.visible = u > 0;
  if (u) {
    own.show(t < 48.37 || (t >= 49.95 && t < 52.1) ? "dial" : "fail");
    own.position.set(
      -0.006 + 0.004 * sin(2 * t),
      -0.58 + 0.57 * u + 0.005 * cos(t * 2),
      -0.27 + 0.03 * u,
    );
    own.rotation.set(-0.11, 0.05, 0.022 * sin(t));
    left.place(
      V(-0.26, -0.52, 0),
      own.position.clone().add(V(-0.048, -0.065, -0.036)),
      [1, -0.36, -0.55],
      0.8,
    );
    let tap = pulse(t, 49.47, 49.99, 0.36);
    right.place(
      V(0.26, -0.56, 0),
      own.position.clone().add(V(0.18 - 0.16 * tap, -0.17 + 0.096 * tap, 0.09)),
      [0.08, 0.34, 0.04],
      0.7,
    );
  }
}
import { finish } from "./end.mjs";
const ending = finish({
  world,
  g,
  lot,
  cam,
  renderer,
  A,
  B,
  d,
  c,
  left,
  right,
  people,
  arms,
});
function frame(t) {
  if (t >= 136) {
    choice(ctx, t);
    return;
  }
  let l = route(L, t),
    a = route(D, t),
    b = route(C, t);
  set.update(133.966 + t);
  flame.forEach((m, i) => {
    m.position.set(
      16.65 + 0.37 * sin(i * 2),
      1.81 + 0.18 * sin(t * 14 + i),
      -2 + 0.75 * cos(i),
    );
    m.scale.y = 0.53 + 0.29 * sin(t * 17 + i);
  });
  inside.visible = t > 4.4 && t < 92;
  lot.visible = t > 6;
  set.yard.visible = t >= 32 && t < 70;
  lights[0].intensity = 1.86 - 0.51 * r(t, 5, 10);
  lights[1].intensity = 2.05 + 1.07 * r(t, 59, 67);
  aim(t, l, a, b);
  if (t >= 65) {
    own.visible = left.a.visible = right.a.visible = false;
    people.forEach((p) => p.hide());
    set.p2.rotation.y = 0;
    ending.play(t, l, a, b);
  } else {
    hall(t, l, a, b);
    ending.hide();
    A.lamp.visible = false;
    B.door.rotation.y = 0;
  }
  renderer.render(world, cam);
  if (!window.fast) ctx.drawImage(renderer.domElement, 0, 0);
}
import { choice } from "./choice.mjs";
window.capture = (t) => {
  window.fast = true;
  frame(t);
  window.fast = false;
  return (t >= 136 ? canvas : renderer.domElement).toDataURL(
    "image/jpeg",
    0.94,
  );
};
window.renderEpisode = frame;
frame(window.episodeClock?.t || 0);
window.done = true;
import { save, restore } from "../production/last-scene.mjs";
window.ep002Stage = {
  world,
  cam,
  renderer,
  ctx,
  frame,
  d,
  c,
  A,
  B,
  ending,
  set,
  g,
  lot,
  inside,
  left,
  right,
};
window.checkpoint = () => save(window.ep002Stage);
window.resume = restore;
