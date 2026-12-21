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
  light,
  panel,
  paper,
} from "./v04/kit.mjs";
import { actor } from "./v04/cast.mjs";
import { mobile } from "./phones.mjs";
import { walk, talk, route } from "./move.mjs";
function photograph(renderer) {
  let studio = new T.Scene(),
    lens = new T.PerspectiveCamera(32, 1, 0.02, 9);
  light(studio);
  studio.background = new T.Color("#ffdc94");
  let mom = actor(studio, 4, true),
    boy = actor(studio, 6);
  boy.rig.scale.setScalar(0.687);
  boy.bones.Head.scale.setScalar(1.23);
  mom.pose(4, 0.079, 0, 0, -0.18, {
    lean: 0.2,
    nod: 0.13,
    smile: 1,
    hands: [null, V(-0.268, 1.13, 0.34)],
  });
  boy.pose(3, -0.122, 0.165, 0.264, 0.18, { smile: 1 });
  lens.position.set(0, 1.42, 1.63);
  lens.lookAt(0, 1.385, 0);
  renderer.setSize(512, 512, false);
  renderer.render(studio, lens);
  let img = document.createElement("canvas");
  img.width = img.height = 512;
  img.getContext("2d").drawImage(renderer.domElement, 0, 0);
  renderer.setSize(720, 1280, false);
  return img;
}
export function finish({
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
}) {
  const img = photograph(renderer),
    device = mobile(cam, img),
    woman = actor(g, 4, true, true),
    chest = woman.bones.spine_03;
  for (let k of [-1, 1])
    rod(chest, "23988f", [k * 0.1, 0.166, 0.067], [0, 0.034, 0.147], 0.009);
  box(chest, milk, 0, -0.019, 0.145, 0.099, 0.135, 0.01);
  panel(
    chest,
    paper(128, 128, (p) => p.drawImage(img, 0, 0, 128, 128)),
    0,
    -0.009,
    0.153,
    0.086,
    0.086,
  );
  box(chest, green, 0, -0.066, 0.153, 0.085, 0.014, 0.005);
  let paint = woman.bones.Head;
  for (let k of [-1, 1])
    oval(paint, "59dfcc", k * 0.104, 0.043, 0.016, 0.012, 0.025, 0.014);
  const enemies = [
    actor(g, 8, false, true),
    actor(g, 9, true, true),
    actor(g, 11, false, true),
  ];
  const hide = () => {
    device.visible = false;
    woman.hide();
    enemies.forEach((o) => o.hide());
  };
  hide();
  const pos = (x, y, z) => V(x, y - 7.2, z);
  function play(t, l, a, b) {
    const alarm = pulse(t, 115.24, 115.99, 0.165),
      crank =
        pulse(t, 73.52, 74.87, 0.13) +
        pulse(t, 76.08, 77.32, 0.13) +
        pulse(t, 80.81, 81.94, 0.16),
      engine = r(t, 81.72, 82.08),
      sit = r(t, 69.94, 71.69),
      speak = talk("D", t),
      look = pulse(t, 112, 116.03, 0.44),
      grip = r(t, 105.88, 106.81),
      hold = r(t, 95.56, 96.61),
      lift = r(t, 95.99, 97.24),
      answer = pulse(t, 97.41, 97.92, 0.3);
    A.key.rotation.z = -crank * 0.86;
    A.lamp.visible = !!engine || crank > 0.12;
    A.g.position.y = 0.007 * crank * sin(t * 64) + 0.002 * engine * sin(t * 44);
    A.horn.position.z = 0.665 + alarm * 0.015;
    B.door.rotation.y = 1.37 * r(t, 90.37, 91.26);
    const end = key(t, [
      [65, 16, -2.43, 64],
      [66, 16.16, -2.26, 67],
      [67.32, 15.6, -2.53, 68.27],
      [68.22, a.x, -2.06, a.z],
      [70.3, a.x, -2.16, a.z],
      [71.8, 15.48, -2.43, 68.34],
      [72.9, 15.29, -2.53, 68.43],
      [74.8, 15.29, -2.53, 68.43],
      [75.63, 15.42, -2.29, 68.19],
      [77.51, 15.4, -2.52, 68.38],
      [78.3, 15.44, -2.29, 68.1],
      [80.2, 15.43, -2.31, 68.21],
      [81.1, 15.33, -2.52, 68.39],
      [82.2, 15.38, -2.58, 68.41],
      [83.11, b.x, -2.1, b.z],
      [84.95, b.x, -2.1, b.z],
      [85.79, 18.48, -2.46, 67.6],
      [86.91, 20.88, -2.61, 70.08],
      [87.8, b.x, -2.1, b.z],
      [88.77, b.x, -2.15, b.z],
      [89.65, 19.8, -2.77, 70.03],
      [90.5, 19.8, -2.77, 70.03],
      [91.35, 19.34, -2.74, 70.44],
      [92.5, 20.26, -2.95, 70.29],
      [96.1, 20.26, -2.95, 70.29],
      [97.36, 20.33, -2.62, 70.4],
      [105.88, 20.4, -2.58, 70.34],
      [106.66, 19.17, -2.54, 69.68],
      [107.28, b.x, -2.09, b.z],
      [107.82, b.x, -2.09, b.z],
      [108.36, 19.5, -2, 68.32],
      [109.17, 22.62, -2.12, 69.38],
      [112.9, 21.99, -2.11, 69.09],
      [113.56, 19.21, -2.35, 67.51],
      [114.12, 15.44, -2.36, 68.12],
      [115.92, 15.44, -2.36, 68.12],
      [116.58, 16.1, -2.17, 74.6],
      [117.19, 16.45, -2.04, 70.48],
      [117.72, b.x, -2.07, b.z],
      [119.64, b.x, -2.12, b.z],
      [120.44, 20.3, -2.62, 70.4],
      [132.94, 20.3, -2.55, 70.36],
      [133.42, 19.51, -2.28, 68.2],
      [133.87, 15.46, -2.39, 68.13],
      [134.31, b.x, -2.07, b.z],
      [134.7, 19.51, -2.28, 68.2],
      [135.19, 20.67, -2.1, 68.29],
      [135.89, 20.4, -2.63, 70.4],
      [136, 20.4, -2.63, 70.4],
    ]);
    let bend =
      pulse(t, 71.4, 82, 0.83) * 0.35 + pulse(t, 89, 96.11, 1.35) * 0.54;
    cam.position.y -= bend;
    cam.lookAt(end[0], end[1] - 3.6, end[2]);
    cam.rotateZ(0.009 * sin(2.1 * t) + 0.005 * crank * sin(t * 42));
    cam.fov =
      73 -
      17 * pulse(t, 68, 69.8, 0.54) -
      13 * pulse(t, 71.7, 82, 0.62) -
      14 * pulse(t, 83, 84.8, 0.44) -
      19 * pulse(t, 92.19, 95.38, 0.54) -
      32 * pulse(t, 109.22, 112.8, 0.65) -
      42 * pulse(t, 113.72, 116.01, 0.44) -
      12 * pulse(t, 117.45, 119.5, 0.28) -
      28 * pulse(t, 133.53, 133.96, 0.21) -
      22 * pulse(t, 134.85, 135.31, 0.2);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);
    const yaw = key(t, [
      [65, 0],
      [67, -0.46],
      [68.4, 1.72],
      [69.41, 1.72],
      [70.22, -1.25],
      [71.72, 0.14],
      [74, 0.08],
      [80, 0.08],
      [82.5, 0.46],
      [87, 0.15],
      [111.6, 0.21],
      [112.88, 0.75],
      [115, 0.78],
      [115.44, 0.28],
      [116.3, 0.81],
    ])[0];
    let hand = A.key.localToWorld(V(0, 0.012, -0.14 + 0.028 * crank)),
      horn = A.horn.getWorldPosition(V());
    d.pose(
      t,
      a.x,
      -3.6 + 0.151 * sit,
      a.z + 0.061 * alarm,
      yaw - 0.39 * alarm,
      {
        ...(!sit ? walk(d, a, yaw) : {}),
        sit,
        feet: sit
          ? [
              pos(16.42, 0.092, 68.04)
                .lerp(pos(15.59, 0.44, 68.72), r(t, 70.63, 71.7))
                .add(V(0, 0.4 * sin(pi * r(t, 70.63, 71.7)), 0)),
              pos(16.12, 0.092, 68.04)
                .lerp(pos(15.34, 0.44, 68.68), r(t, 69.95, 70.88))
                .add(V(0, 0.45 * sin(pi * r(t, 69.95, 70.88)), 0)),
            ]
          : null,
        lean: 0.155 * crank + 0.56 * pulse(t, 69.9, 71.1, 0.51) + 0.345 * alarm,
        nod: 0.29 * crank + 0.093 * sin(t * 6) * speak,
        look: 0.55 * look + 0.26 * engine + 0.16 * sin(t * 2),
        talk: speak,
        gesture: 0.75 * pulse(t, 68.53, 69.15, 0.27),
        hands:
          sit > 0.86
            ? [
                pos(15.61, 1.08, 68.58).lerp(horn, alarm),
                hand.lerp(pos(15.26, 1.05, 68.61), engine),
              ]
            : null,
      },
    );
    d.shadow.visible = sit < 0.14;
    const face = key(t, [
      [65, 0],
      [68, 0.08],
      [72, 0.4],
      [81, 0.73],
      [83, 1.08],
      [84.41, 1.15],
      [85.2, 0.53],
      [89, 0.69],
      [93, 1.22],
      [103, 1.4],
      [107, 1.92],
      [108, 1.42],
      [113, 1.6],
      [114.3, 3.97],
      [116, 3.95],
      [117.35, 1.78],
      [120, 1.47],
      [130, 1.69],
      [134, 1.78],
      [136, 1.57],
    ])[0];
    let local = cam.worldToLocal(pos(20.26, 0.648, 70.29));
    device.visible = true;
    let lower = pulse(t, 106.33, 119.62, 0.58) + pulse(t, 132.98, 135.29, 0.38);
    device.position
      .copy(local)
      .lerp(
        V(
          0.004 + 0.005 * sin(2 * t),
          -0.012 + 0.004 * cos(t * 3) - lower * 0.48,
          -0.254 - 0.012 * cos(t),
        ),
        lift,
      );
    device.quaternion
      .copy(
        cam
          .getWorldQuaternion(new T.Quaternion())
          .invert()
          .multiply(
            new T.Quaternion().setFromEuler(new T.Euler(-H, 0, -2.1, "YXZ")),
          ),
      )
      .slerp(
        new T.Quaternion().setFromEuler(
          new T.Euler(-0.12, -0.052, 0.02 * sin(t)),
        ),
        lift,
      );
    device.show(
      t < 95.86 ? "msg" : t < 97.82 ? "ring" : "on",
      t < 97.82 ? 0 : Math.floor(t - 97.82),
    );
    let open = pulse(t, 89.65, 91.19, 0.66),
      handle = cam.worldToLocal(B.handle.getWorldPosition(V()));
    if (open > 0) {
      left.place(
        V(-0.22, -0.46, 0.05),
        V(-0.2, -0.62, -0.2).lerp(handle, open),
        [0.13, -0.34, -0.31],
        0.85,
      );
    }
    if (hold > 0) {
      let hand = device.position.clone().add(V(0.055, -0.064, -0.035));
      right.place(
        V(0.27, -0.52, 0.04),
        V(0.22, -0.53, -0.18).lerp(hand, hold),
        [1.2, 0.26, 0.56],
        0.89,
      );
      if (answer)
        left.place(
          V(-0.25, -0.52, 0),
          device.position
            .clone()
            .add(V(-0.21 + 0.19 * answer, -0.2 + 0.128 * answer, 0.085)),
          [0.04, -0.19, 0.32],
          0.8,
        );
    }
    const smile = pulse(t, 82.29, 84.45, 0.31);
    let target = pos(b.x + 0.433, 1.21, b.z + 0.069);
    c.pose(t, b.x, -3.6, b.z, face, {
      ...walk(c, b, face),
      talk: talk("C", t) + smile * (0.44 + 0.31 * sin(23 * t)),
      lean: 0.09 * smile + 0.081 * grip,
      nod:
        0.27 * pulse(t, 89, 99, 0.67) +
        0.092 * sin(17 * t) * smile +
        0.12 * talk("C", t),
      look: 0.135 * sin(t * 2.61),
      smile,
      gesture: 0.51 * pulse(t, 82.5, 84, 0.4),
      hands: grip
        ? [null, pos(b.x + 0.09, 1, b.z - 0.2).lerp(target, grip)]
        : null,
    });
    if (grip) {
      left.place(
        V(-0.26, -0.46, 0.03),
        cam.worldToLocal(target.clone().add(V(0.02, -0.1, 0.078))),
        [0.08, 0.34, 0.51],
        0.78,
      );
    }
    let m = route(
      [
        [65, 26, 76],
        [98, 24.81, 73.61],
        [105, 24.04, 71.72],
        [109, 22.86, 69.56],
        [113, 22.07, 69.13],
        [117, 21.84, 68.61],
        [128, 21.18, 68.21],
        [136, 20.62, 68.29],
      ],
      t,
    );
    m.y = -3.6;
    let az = Math.atan2(l.x - m.x, l.z - m.z);
    woman.pose(t, m.x, -3.6, m.z, az, {
      ...walk(woman, m, az),
      lean: 0.19 + 0.063 * sin(2 * t),
      nod: -0.14 + 0.083 * sin(2.6 * t),
      look: 0.17 * sin(t * 1.5),
      reach: 0.63 + 0.21 * sin(t * 1.8),
      talk: 0.48 + 0.37 * cos(4 * t),
    });
    woman.bones.Head.rotateZ(0.19);
    enemies.forEach((e, i) => {
      let m = route(
        [
          [65, 8 + i * 6, 74.91],
          [115.62 + 0.32 * i, 11 + i * 5, 74.03 + i * 0.6],
          [122, 13 + i * 4, 72.89 + i * 0.56],
          [136, 13.38 + i * 2.14, 69.7 + i * 1.28],
        ],
        t,
      );
      m.y = -3.6;
      let az = key(t, [
        [114, 1 + i],
        [115.65 + 0.3 * i, 1 + i],
        [116.54 + 0.3 * i, pi + 0.23 * (i - 1)],
      ])[0];
      e.pose(t, m.x, m.y, m.z, az, {
        ...walk(e, m, az),
        lean: 0.19 + 0.06 * sin(i + 3 * t),
        reach: 0.68 + 0.15 * sin(5 * t + i),
        nod: 0.1 * sin(t * 3 + i),
      });
    });
  }
  return { play, hide, woman, enemies, device, img };
}
