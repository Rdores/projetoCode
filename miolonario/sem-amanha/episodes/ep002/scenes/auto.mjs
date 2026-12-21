import {
  T,
  V,
  pi,
  H,
  sin,
  cos,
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
  wood,
  paper,
  panel,
  mat,
  mesh,
} from "./v04/kit.mjs";
const tire = "1b1d29",
  rubber = "272839",
  steel = "b7bfbe";
export function sedan(lot, x, z, B = false) {
  const root = group(lot, x, 0, z),
    g = group(root),
    paint = B ? "22788b" : "d94c35",
    seat = B ? "b3977c" : "47576b",
    trim = B ? "614a42" : "242935";
  const block = (c, ...p) => box(g, c, ...p);
  shade(root, 0, 0.001, 0, 3.97, 7);
  shade(root, 0, 0.002, 0, 2.9, 5.2);
  block(rubber, 0, 0.265, 0, 1.89, 0.16, 4.26);
  block(trim, 0, 0.35, 0, 1.86, 0.03, 3.9);
  for (let k of [-1, 1]) {
    block(paint, 0, 0.625, k * 1.67, 1.89, 0.68, 0.99);
    block(paint, 0, 0.71, k * 1.99, 1.93, 0.43, 0.43);
    block(steel, 0, 0.49, k * 2.18, 1.85, 0.061, 0.065);
    block(rubber, 0, 0.39, k * 2.17, 1.88, 0.13, 0.12);
    block(ink, 0, 0.72, k * 2.217, 0.97, 0.29, 0.032);
    for (let i = 0; i < 4; i++)
      block("69727a", 0, 0.628 + i * 0.058, k * 2.24, 0.84, 0.013, 0.012);
    sign(
      g,
      B ? "FRA • 2759" : "AVA • 4162",
      0,
      0.545,
      k * 2.252,
      0.54,
      0.133,
      k === 1 ? 0 : pi,
      "eeefdb",
      "182435",
    );
    for (let h of [-1, 1]) {
      let a = k * 0.946;
      rod(
        g,
        tire,
        [a - 0.105, 0.37, 1.602 * h],
        [a + 0.105, 0.37, 1.602 * h],
        0.357,
      );
      rod(
        g,
        "6e7580",
        [a, 0.37, 1.602 * h],
        [a + k * 0.117, 0.37, 1.602 * h],
        0.253,
      );
      rod(
        g,
        steel,
        [a, 0.37, 1.602 * h],
        [a + k * 0.125, 0.37, 1.602 * h],
        0.21,
      );
      for (let j = 0; j < 7; j++)
        oval(
          g,
          tire,
          a + k * 0.126,
          0.37 + 0.15 * sin(j * 0.898),
          1.602 * h + 0.15 * cos(j * 0.898),
          0.012,
          0.039,
          0.039,
        );
      block(
        h > 0 ? "!ffedb1" : "!e03024",
        k * 0.717,
        0.767,
        h * 2.217,
        0.4,
        0.173,
        0.04,
      );
      block("!ff9e26", k * 0.89, 0.76, h * 2.234, 0.074, 0.155, 0.04);
      rod(
        g,
        paint,
        [k * 0.92, 0.93, h * 1.39],
        [k * 0.845, 1.697, h * 0.93 - 0.09],
        0.062,
      );
      rod(
        g,
        rubber,
        [k * 0.85, 0.93, h * 1.39],
        [k * 0.799, 1.677, h * 0.93 - 0.09],
        0.036,
      );
    }
    block(paint, k * 0.948, 0.296, 0, 0.082, 0.138, 2.44);
    block(trim, k * 0.92, 1.008, -0.26, 0.069, 1.31, 0.069);
    for (let i of [0, 1]) {
      let q = group(g, k * 0.945, 0, 1.17 - i * 1.43),
        len = i ? 0.91 : 1.41;
      box(q, paint, 0, 0.649, -len / 2, 0.083, 0.597, len);
      box(q, steel, 0, 0.94, -len / 2, 0.097, 0.034, len);
      box(q, trim, -0.049 * k, 0.653, -len / 2, 0.054, 0.515, len * 0.97);
      box(q, seat, -0.08 * k, 0.696, -len / 2, 0.028, 0.263, len * 0.82);
      box(q, trim, -0.117 * k, 0.636, -len / 2, 0.112, 0.057, len * 0.52);
      box(q, steel, -0.124 * k, 0.827, -len * 0.35, 0.05, 0.038, 0.173);
      box(q, tire, 0.048 * k, 0.82, -len + 0.208, 0.034, 0.083, 0.244);
      let handle = box(
        q,
        steel,
        0.088 * k,
        0.832,
        -len + 0.208,
        0.062,
        0.052,
        0.221,
      );
      if (!i) {
        oval(q, paint, k * 0.145, 1.006, -0.21, 0.167, 0.093, 0.083);
        oval(q, "94bfd6", k * 0.145, 1.006, -0.267, 0.141, 0.067, 0.043);
      }
      if (B ? k === -1 && i : k === 1 && !i) {
        g.door = q;
        g.handle = handle;
      }
    }
  }
  block(paint, 0, 1.704, -0.09, 1.79, 0.073, 1.99);
  block(trim, 0, 1.653, -0.09, 1.74, 0.045, 1.94);
  for (let i = 0; i < 5; i++) {
    let rear = i >= 2,
      xx = rear ? (i - 3) * 0.54 : (i - 0.5) * 0.87,
      zz = rear ? -0.73 : 0.15,
      w = rear ? 0.53 : 0.691;
    block(seat, xx, 0.514, zz, w, 0.193, 0.573);
    let cushion = block(seat, xx, 0.909, zz - 0.327, w, 0.762, 0.178);
    cushion.rotation.x = -0.12;
    block(trim, xx, 0.912, zz - 0.429, w * 0.82, 0.609, 0.038).rotation.x =
      -0.12;
    for (let k of [-1, 1]) {
      block(steel, xx + 0.095 * k, 1.295, zz - 0.36, 0.024, 0.185, 0.026);
      block(trim, xx + k * w * 0.44, 0.613, zz, 0.049, 0.022, 0.49);
    }
    block(seat, xx, 1.405, zz - 0.36, w * 0.61, 0.21, 0.173);
    block(trim, xx, 1.404, zz - 0.455, w * 0.55, 0.149, 0.02);
  }
  block(ink, 0, 0.847, 1.11, 1.76, 0.357, 0.51);
  block(trim, 0, 1.008, 1.077, 1.8, 0.069, 0.58);
  block(rubber, 0, 0.56, 0.45, 0.26, 0.37, 0.82);
  for (let i = 0; i < 5; i++)
    block(steel, 0, 0.813 + i * 0.026, 0.847, 0.32, 0.009, 0.033);
  let ring = mesh(
    g,
    new T.TorusGeometry(0.189, 0.023, 8, 32),
    tire,
    0.435,
    1.02,
    0.665,
  );
  ring.rotation.x = 0.28;
  let horn = block(trim, 0.435, 1.02, 0.665, 0.194, 0.111, 0.076);
  rod(g, steel, [0.435, 1, 0.65], [0.435, 0.85, 0.933], 0.043);
  for (let i = 0; i < 3; i++)
    rod(
      g,
      trim,
      [0.435, 1.02, 0.665],
      [
        0.435 + 0.18 * cos(i * 2.094 - 0.5),
        1.02 + 0.18 * sin(i * 2.094 - 0.5),
        0.664,
      ],
      0.021,
    );
  let key = group(g, 0.266, 0.957, 0.703);
  box(key, steel, 0, 0, 0, 0.022, 0.025, 0.16);
  box(key, "ffc33d", 0, 0, -0.097, 0.077, 0.049, 0.062);
  rod(key, tire, [0, 0, -0.09], [0, -0.087, -0.109], 0.012);
  let lamp = block("!f3a729", 0.413, 0.97, 0.843, 0.41, 0.067, 0.015);
  return { root, g, door: g.door, handle: g.handle, key, lamp, horn };
}
