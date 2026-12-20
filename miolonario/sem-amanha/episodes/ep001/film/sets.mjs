import { gallery } from "./gallery.mjs";
import {
  T,
  V,
  pi,
  H,
  r,
  sin,
  cos,
  add,
  mesh,
  mat,
  group,
  box,
  oval,
  gem,
  rod,
  shade,
  sign,
  ink,
  wood,
  green,
  red,
  yellow,
  milk,
  light,
  phone,
} from "./kit.mjs";
const tile = "b5b7ad",
  glass = "6aaace",
  coal = "222637",
  aqua = "30748a",
  sand = "eddaba",
  white = "!fffde6";
function floor(g, x, z, w, d, c = tile) {
  box(g, c, x, -0.09, z, w, 0.18, d);
  for (let i = 1; i < d; i++)
    box(g, "989e99", x, 0.001, z - d / 2 + i, w, 0.002, 0.013);
  for (let i = 1; i < w; i++)
    box(g, "989e99", x - w / 2 + i, 0.001, z, 0.014, 0.002, d);
}
function bench(g, x, z, w = 1) {
  box(g, wood, x, 0.734, z, w, 0.065, 0.58);
  box(g, "f3bf73", x, 0.77, z, w, 0.018, 0.59);
  for (let k of [-1, 1]) {
    box(g, ink, x + k * (w / 2 - 0.07), 0.36, z, 0.052, 0.72, 0.34);
  }
  shade(g, x, 0, z, w * 1.6, 1.3);
}
function chair(g, x, z, c = green) {
  box(g, c, x, 0.448, z, 0.47, 0.063, 0.475);
  box(g, c, x + 0.23, 0.72, z, 0.054, 0.39, 0.46).rotation.z = -0.08;
  for (let k of [-1, 1])
    box(g, ink, x, 0.221, z + k * 0.173, 0.345, 0.437, 0.034);
  shade(g, x, 0, z, 0.88, 0.77);
}
function books(g, x, y, z, n = 4) {
  for (let i = 0; i < n; i++) {
    let m = box(
      g,
      [red, ink, green, yellow][i % 4],
      x,
      y + 0.017 + i * 0.04,
      z,
      0.24,
      0.037,
      0.31,
    );
    m.rotation.y = 0.12 * sin(i * 4);
    box(m, milk, 0, 0, 0, 0.98, 0.62, 1.01);
  }
}
function plant(g, x, y, z, k = 1) {
  let p = group(g, x, y, z);
  p.scale.setScalar(k);
  rod(p, "b8492d", [0, 0, 0], [0, 0.33, 0], 0.14, 0.2);
  rod(p, "ec8a49", [0, 0.29, 0], [0, 0.33, 0], 0.21);
  for (let i = 0; i < 11; i++) {
    let m = gem(
      p,
      ["579329", "16684a", "8ebd37"][i % 3],
      sin(i * 4) * 0.14,
      0.5 + i * 0.015,
      cos(i * 4) * 0.14,
      0.109,
      0.339,
      0.085,
    );
    m.rotation.set(0.65 * cos(i * 4), 0, -0.69 * sin(i * 4));
  }
  shade(p, 0, 0, 0, 0.72, 0.72);
}
function tree(g, x, z, k = 1) {
  let p = group(g, x, 0, z);
  p.scale.setScalar(k);
  rod(p, "73423a", [0, 0, 0], [0, 3.4, 0], 0.2, 0.12);
  for (let i = 0; i < 7; i++)
    gem(
      p,
      ["448c44", "669d2e", "a9c839"][i % 3],
      sin(i * 3) * 1.21,
      3.25 + i * 0.235,
      cos(i * 3) * 1.03,
      1.85,
      1.65,
      1.76,
    );
  shade(p, -0.85, 0, z * 0, 5, 4);
}
function facade(g, x, z, i) {
  let p = group(g, x, 0, z),
    c = ["d24d36", "e7ae3a", "308476", "e87a49", "589ec5", "eac988"][i % 6],
    h = 6 + 3 * (i % 4);
  box(p, c, 0, h / 2, 0, 6, h, 6);
  for (let j = 4; j < h; j += 3) {
    for (let k of [-1, 0, 1]) {
      box(p, milk, -3, j, 1.68 * k, 0.21, 1.86, 1.35);
      box(p, "274765", -3.13, j, 1.68 * k, 0.1, 1.61, 1.1);
      box(p, "658498", -3.19, j + 0.36, 1.68 * k, 0.05, 0.76, 0.96);
      box(p, sand, -3.28, j - 0.94, 1.68 * k, 0.56, 0.14, 1.56);
    }
  }
  box(p, ink, -3, 1.25, 0, 0.2, 2.48, 4.7);
  box(p, milk, -3.4, 2.88, 0, 1.33, 0.22, 5.68);
  for (let k = -5; k <= 5; k++)
    box(p, k % 2 ? red : milk, -4.05, 2.72, k * 0.5, 0.08, 0.35, 0.5);
  sign(
    p,
    ["PADARIA", "MERCADO", "LIVROS", "CAFÉ", "FARMÁCIA", "OFICINA"][i % 6],
    -3.13,
    2.1,
    0,
    3.72,
    0.68,
    -H,
    green,
  );
  box(p, milk, 0, h, 0, 6.25, 0.22, 6.22);
}
export function car(g, x, z, c, med = false) {
  let p = group(g, x, 0, z);
  box(p, c, 0, 0.665, 0, 1.91, 0.699, 4.33);
  box(p, ink, 0, 0.49, 2.16, 1.94, 0.185, 0.12);
  box(p, ink, 0, 1.24, -0.12, 1.74, 0.68, 2.77);
  box(p, c, 0, 1.61, -0.12, 1.85, 0.115, 2.94);
  if (med) {
    box(p, milk, 0, 1.42, -0.65, 1.98, 1.7, 3.13);
    box(p, red, 0, 1, -0.65, 2.01, 0.24, 3.17);
    box(p, red, 0, 2.36, 0.42, 1.58, 0.18, 0.28);
    sign(p, "AMBULÂNCIA", 0, 1.962, 0.93, 1.87, 0.36, 0, "fef8eb", "bc2014");
  }
  for (let k of [-1, 1]) {
    box(p, white, k * 0.68, 0.82, 2.18, 0.45, 0.19, 0.07);
    box(p, red, k * 0.7, 0.74, -2.18, 0.39, 0.22, 0.07);
    if (med) {
      box(p, red, k, 1.68, -0.85, 0.05, 0.74, 0.22);
      box(p, red, k, 1.68, -0.85, 0.05, 0.22, 0.74);
    }
    for (let j of [-1, 1]) {
      rod(
        p,
        coal,
        [k * 0.76, 0.38, j * 1.34],
        [k * 1.02, 0.38, j * 1.34],
        0.383,
      );
      rod(
        p,
        tile,
        [k * 1.024, 0.38, j * 1.34],
        [k * 1.03, 0.38, j * 1.34],
        0.191,
      );
    }
  }
  shade(p, 0, 0, 0, 3.84, 6.72);
  return p;
}
function avenue(g) {
  box(g, "696775", 8, -0.111, 0, 56, 0.21, 100);
  for (let i = -7; i <= 7; i++) {
    facade(g, 15, 6 * i, i + 7);
    box(g, milk, 6, 0.002, 6 * i, 0.14, 0.003, 2.9);
    if (i % 2) tree(g, 10, 6 * i, 0.9);
    if (i % 3 === 0) tree(g, 1.88, i * 6 + 2, 1.11);
  }
  for (let x of [-1, 11]) {
    box(g, sand, x, -0.02, 0, 7, 0.052, 98);
    for (let k = -20; k <= 20; k++)
      box(g, "aba59e", x, 0.007, k * 2, 6.99, 0.002, 0.02);
  }
  for (let k = -3; k <= 3; k++)
    box(g, milk, 5, 0.008, k * 0.73 + 8, 5, 0.004, 0.33);
  for (let i = -3; i < 4; i++) {
    rod(g, "775749", [2, 0, i * 11], [2, 7, i * 11], 0.117, 0.081);
    rod(g, ink, [2, 6.9, i * 11], [2, 6.9, i * 11 + 11], 0.022);
  }
}
export function street(g) {
  light(g);
  avenue(g);
  for (let i = -1; i < 6; i++) {
    let p = group(g, -6, 0, i * 6);
    p.rotation.y = pi;
    facade(p, 0, 0, i + 2);
  }
  let amb = car(g, 4.13, 0, milk, true);
  amb.rotation.y = pi;
  let lamp = box(amb, "!ff3122", 0, 2.4, 0.42, 1.52, 0.22, 0.32),
    sedan = car(g, 6.68, 0, aqua);
  return (t) => {
    amb.position.z = 7.2 - (t - 22.4) * 6.3;
    lamp.material = mat((t * 9) % 2 < 1 ? "!ff4931" : "!fff6cc");
    sedan.position.z = (t - 19) * 5;
  };
}
export function home(g) {
  light(g, true);
  box(g, "a06147", 0, -0.09, 0, 7, 0.18, 7);
  box(g, "497a80", 0, 1.7, -1.35, 7, 3.4, 0.11);
  box(g, wood, 0, 0.29, 0, 1.14, 0.58, 0.74);
  box(g, "edac65", 0, 0.597, 0, 1.21, 0.068, 0.78);
  for (let i = 0; i < 9; i++) {
    box(g, "c58d59", 0, 0.6314, -0.34 + i * 0.085, 1.205, 0.0007, 0.0018);
    for (let j = 0; j < 6; j++)
      oval(
        g,
        "d59a59",
        sin(j * 6.7 + i) * 0.46,
        0.6317,
        -0.36 + i * 0.085 + 0.026 * sin(j),
        0.08 + 0.043 * sin(i * j),
        0.00059,
        0.00096,
      );
  }
  for (let i of [0.17, 0.43]) {
    box(g, "9a5136", 0, i, 0.379, 1.04, 0.21, 0.03);
    box(g, "e5a448", 0, i, 0.413, 0.27, 0.034, 0.051);
  }
  books(g, -0.35, 0.634, -0.086);
  plant(g, 0.39, 0.63, -0.19, 0.63);
  rod(g, "e6dfc1", [-0.39, 0.64, 0.19], [-0.39, 0.807, 0.19], 0.067);
  rod(g, ink, [-0.39, 0.806, 0.19], [-0.39, 0.81, 0.19], 0.057);
  box(g, "213955", 1.57, 0.33, 1.06, 1.88, 0.67, 3);
  for (let i = 0; i < 10; i++)
    oval(
      g,
      i % 3 ? "276481" : "e79344",
      0.705 + i * 0.176,
      0.693,
      1.06,
      0.149,
      0.059 + 0.021 * sin(i),
      1.51,
    );
  box(g, milk, 1.4, 0.81, 0.1, 1.54, 0.2, 0.54);
  box(g, "!fff2be", -0.54, 1.862, -1.27, 2.45, 2.17, 0.08);
  for (let i of [-1, 1]) {
    for (let k = 0; k < 7; k++)
      rod(
        g,
        k % 2 ? "df702b" : "b3472c",
        [-0.54 + i * (1.03 + k * 0.09), 0.18, -1.02],
        [-0.54 + i * (1 + k * 0.08), 3.1, -1.1],
        0.098,
      );
    box(g, wood, -0.54, 1.82 + i * 1.13, -1.17, 2.53, 0.087, 0.175);
  }
  box(g, wood, -0.54, 1.89, -1.19, 0.06, 2.16, 0.09);
  for (let i = 0; i < 9; i++)
    box(g, "!ffdc91", -0.54, 2.98 - i * 0.111, -1.17, 2.45, 0.055, 0.09);
  box(g, ink, 1.47, 1.984, -1.25, 1.01, 1.33, 0.07);
  sign(g, "ÓRBITA", 1.47, 2.43, -1.195, 0.93, 0.206, 0, "233049");
  oval(g, "e26a32", 1.47, 1.896, -1.177, 0.361, 0.36, 0.03);
  rod(g, yellow, [1, 1.78, -1.115], [1.95, 2.043, -1.115], 0.019);
  box(g, "215155", 3, 1.46, 0, 0.17, 3.3, 6);
  box(g, "96472e", 2.89, 1.22, 0.91, 0.12, 2.42, 1.31);
  for (let h of [0.61, 1.73]) box(g, wood, 2.82, h, 0.91, 0.06, 0.92, 1.06);
  rod(g, ink, [2.79, 1, 1.4], [2.66, 1, 1.4], 0.04);
  box(g, yellow, 2.66, 1, 1.305, 0.04, 0.056, 0.224);
  box(g, wood, 2.69, 0.94, 2.07, 0.63, 0.062, 0.58);
  let keys = group(g, 2.59, 0.985, 1.98);
  add(
    keys,
    new T.Mesh(new T.TorusGeometry(0.041, 0.006, 6, 16), mat(yellow)),
  ).rotation.x = H;
  for (let i = 0; i < 2; i++) {
    let k = group(keys);
    k.rotation.y = 0.3 + i;
    box(k, milk, 0, 0.006, 0.076, 0.021, 0.008, 0.094);
    box(k, yellow, 0.011, 0.006, 0.108, 0.032, 0.009, 0.019);
  }
  return keys;
}
function poster(g, x, z, a) {
  let p = group(g, x, 1.67, z);
  p.rotation.y = a;
  box(p, wood, 0, 0, 0, 2.37, 1.38, 0.088);
  box(p, "885335", 0, 0, 0.042, 2.24, 1.25, 0.031);
  for (let i = 0; i < 10; i++) {
    let m = group(
      p,
      ((i % 5) - 2) * 0.417,
      i < 5 ? 0.285 : -0.28,
      0.064 + i * 0.002,
    );
    m.rotation.z = sin(i * 4) * 0.186;
    box(
      m,
      [milk, "629aa0", yellow, milk, "e37854"][i % 5],
      0,
      0,
      0,
      0.374,
      0.531,
      0.004,
    );
    box(m, ink, 0, 0.128, 0.006, 0.283, 0.079, 0.005);
    for (let j = 0; j < 4; j++)
      box(m, ink, -0.019, 0.01 - j * 0.048, 0.006, 0.24, 0.008, 0.005);
    oval(m, red, 0, 0.219, 0.011, 0.016, 0.016, 0.008);
  }
}
function aula(g) {
  floor(g, 7.39, 11, 9.27, 10);
  box(g, milk, 7.4, 3.51, 11, 9.31, 0.15, 10);
  for (let k of [-1, 1]) {
    box(g, "f7e2bd", 7.4, 1.71, 11 + 5 * k, 9.33, 3.44, 0.13);
    box(g, green, 7.4, 0.47, 11 + 4.91 * k, 9.33, 0.94, 0.056);
    for (let i of [5, 8, 11]) {
      box(g, white, i, 3.393, 11 + k * 2.4, 1.78, 0.062, 0.32);
      if (k === 1) {
        box(g, ink, i, 2, 15.87, 2.76, 1.85, 0.08);
        box(g, "!cbeaf2", i, 2, 15.81, 2.62, 1.68, 0.051);
        box(g, green, i, 2, 15.769, 0.05, 1.7, 0.034);
      }
    }
  }
  box(g, sand, 12, 1.71, 11, 0.13, 3.44, 10);
  box(g, wood, 2.83, 1.67, 8.35, 0.131, 1.89, 3.76);
  box(g, "174735", 2.922, 1.685, 8.35, 0.071, 1.76, 3.61);
  sign(
    g,
    "ECONOMIA   /   Custo de oportunidade",
    2.967,
    2.221,
    8.35,
    3.36,
    0.286,
    H,
    "133d33",
  );
  sign(g, "hoje   ×   amanhã", 2.967, 1.776, 8.64, 1.87, 0.36, H, "133d33");
  for (let i = 0; i < 5; i++)
    box(
      g,
      milk,
      2.97,
      1.116 + 0.086 * i,
      9.7 - i * 0.173,
      0.018,
      0.13 + i * 0.15,
      0.11,
    );
  box(g, wood, 3, 0.742, 8.35, 0.32, 0.08, 3.91);
  box(g, green, 3.9, 1.29, 12.81, 2.34, 2.57, 0.082);
  box(g, yellow, 4.93, 1.1, 12.748, 0.16, 0.05, 0.093);
  for (let x of [6.5, 8.42, 10.48])
    for (let z of [6.99, 8.45, 10.34, 13.84, 15]) {
      let q = group(g, x, 0, z);
      q.rotation.y = H;
      bench(q, 0, 0, 1.06);
      chair(g, x + 0.61, z, z > 12 ? aqua : green);
      if (z != 15) books(q, -0.05, 0.79, 0, x > 8 ? 1 : 2);
    }
  chair(g, 7.13, 11.2);
  chair(g, 8, 12.02);
  poster(g, 8.4, 6.099, 0);
}
export function campus(g) {
  light(g);
  gallery(g, tree, plant, poster);
  aula(g);
  floor(g, 0, -11, 24, 14, "d9b785");
  for (let k of [-1, 1]) {
    box(g, green, k * 6.99, 1.88, -4, 8.62, 3.86, 0.21);
    box(g, yellow, k * 6.99, 3.32, -4, 8.7, 0.19, 0.28);
    tree(g, k * 5, -8);
    plant(g, k * 3.09, 0, -4.82, 1.54);
    poster(g, k * 4.74, -4.16, pi);
    box(g, wood, k * 4, 0.469, -6.7, 2.319, 0.169, 0.58);
    for (let j of [-1, 1])
      box(g, ink, k * 4 + j, 0.217, -6.7, 0.23, 0.436, 0.51);
  }
  box(g, ink, 0, 3.667, -4.35, 6.44, 0.99, 1.31);
  sign(g, "UNIVERSIDADE   /   BLOCO  C", 0, 3.64, -5.017, 5.96, 0.64, pi);
  for (let x of [-2.66, 2.66]) box(g, yellow, x, 1.56, -4.42, 0.22, 3.18, 1.01);
  for (let j of [0, 1]) {
    let z = 28 + 4.6 * j;
    for (let i = 0; i < 10; i++) {
      let y = -0.18 * (1 + j * 10 + i);
      box(g, "aab5b7", 0, y - 0.17, z + 0.17 + i * 0.34, 5.4, 0.34, 0.34);
      box(g, yellow, 0, y + 0.003, z + 0.026 + i * 0.34, 5.39, 0.01, 0.052);
    }
    for (let k of [-1, 1]) {
      rod(
        g,
        green,
        [k * 2.31, 0.878 - j * 1.8, z],
        [k * 2.31, -0.922 - j * 1.8, z + 3.4],
        0.055,
      );
      for (let i of [0, 4, 9])
        box(
          g,
          green,
          k * 2.31,
          0.307 - j * 1.8 - i * 0.18,
          z + 0.17 + i * 0.34,
          0.061,
          1.04,
          0.061,
        );
    }
  }
  box(g, sand, 0, -1.92, 32, 5.4, 0.24, 1.2);
  for (let k of [-1, 1]) {
    box(g, sand, k * 2.7, 0, 32, 0.15, 7.2, 8);
    box(g, aqua, k * 2.585, 0.5, 32, 0.084, 3.44, 7.28);
    for (let j of [29, 31, 33, 35])
      box(g, "!c3efff", k * 2.52, 0.51, j, 0.056, 3.19, 1.78);
  }
  box(g, sand, 0, 3.54, 34.5, 5.56, 0.21, 13);
  box(g, green, -2.7, 0, 38.5, 0.19, 7.22, 5);
  box(g, sand, 0, 1.73, 41, 5.61, 3.7, 0.19);
  box(g, green, 0, 1.62, 40.82, 4.76, 2.82, 0.123);
  box(g, "!d6f4fe", 0, 1.62, 40.73, 4.57, 2.61, 0.03);
  for (let x of [-1, 0, 1]) box(g, ink, x, 1.6, 40.7, 0.06, 2.72, 0.05);
  for (let j = 0; j < 10; j++)
    for (let n of [0, 1])
      box(
        g,
        "785739",
        0,
        -0.18 * (1 + j + n * 10) + 0.005,
        28.3 + n * 4.6 + j * 0.34,
        5.36,
        0.007,
        0.066,
      );
  let low = group(g, 0, -3.6, 0);
  floor(low, 5.65, 38.5, 16.7, 5);
  box(low, sand, 5.65, 1.71, 41, 16.7, 3.42, 0.17);
  box(low, green, 5.65, 0.62, 40.88, 16.7, 1.24, 0.076);
  box(low, milk, 8.36, 1.72, 36, 11.3, 3.44, 0.17);
  box(low, milk, 8.36, 3.44, 38.5, 11.3, 0.15, 5);
  for (let i of [4, 8, 12]) {
    box(low, white, i, 3.34, 38.5, 0.41, 0.05, 2.16);
    poster(low, i, 36.12, 0);
    plant(low, i, 0, 40.4, 1.28);
  }
  sign(low, "01     APOIO   →", 0, 1.8, 40.884, 3.54, 0.727, pi);
  for (let [z, d] of [
    [36.4, 2.8],
    [40.6, 2.8],
  ])
    box(low, "eec894", 14, 1.71, z, 0.176, 3.42, d);
  box(low, sand, 14, 3, 38.5, 0.176, 0.91, 1.4);
  sign(low, "SALA DE APOIO", 13.898, 2.857, 38.5, 2.27, 0.43, -H);
  let door = group(low, 14, 0, 37.8);
  box(door, "245064", 0, 1.25, 0.694, 0.11, 2.5, 1.39);
  for (let k of [-1, 1]) {
    box(door, "326879", k * 0.058, 1.24, 0.69, 0.012, 2.24, 1.18);
    sign(
      door,
      "P1",
      k * 0.07,
      1.81,
      0.688,
      0.49,
      0.296,
      k * H,
      "f4c86b",
      "173446",
    );
  }
  let handle = group(door, 0, 1.081, 1.23);
  rod(handle, ink, [-0.159, 0, 0], [0.159, 0, 0], 0.041);
  for (let k of [-1, 1])
    rod(handle, yellow, [k * 0.159, 0, 0], [k * 0.159, 0, -0.202], 0.03);
  floor(low, 17, 38.5, 6, 7, "c5a57b");
  box(low, milk, 17, 3.44, 38.5, 6, 0.15, 7);
  for (let z of [35, 42]) {
    box(low, "efd6a8", 17, 1.72, z, 6, 3.44, 0.18);
    box(low, green, 17, 0.472, z === 35 ? 35.1 : 41.9, 6, 0.94, 0.05);
  }
  box(low, ink, 16, 1.28, 41.84, 1.65, 2.56, 0.15);
  box(low, "9e4832", 16, 1.225, 41.74, 1.48, 2.45, 0.072);
  sign(
    low,
    "P2 • CIRCULAÇÃO B",
    16,
    1.8,
    41.689,
    1.4,
    0.345,
    pi,
    "f5da9a",
    "182a39",
  );
  box(low, yellow, 15.54, 1.03, 41.59, 0.259, 0.049, 0.19);
  poster(low, 17, 35.11, 0);
  bench(low, 17.45, 35.61, 3.42);
  books(low, 18.61, 0.789, 35.6);
  chair(low, 16.44, 36.2);
  box(low, aqua, 14.72, 1.163, 35.668, 1.1, 2.32, 0.76);
  plant(low, 19.22, 0, 41.35, 1.36);
  box(low, green, 20, 0.411, 38.5, 0.19, 0.822, 7);
  box(low, wood, 20, 0.86, 38.5, 0.256, 0.091, 7);
  box(low, milk, 20, 3.16, 38.5, 0.19, 0.55, 7);
  for (let z of [35.18, 36.57, 40.35, 41.81])
    box(low, ink, 20, 1.84, z, 0.17, 2.09, 0.105);
  let yard = group(g, 20, -7.2, 38.5);
  box(yard, "d4b99b", 5, -0.164, 0, 11, 0.32, 72);
  let street = group(yard, 13, 0, 0);
  avenue(street);
  for (let z of [-13, -6, 6, 14]) {
    tree(yard, 7, z);
    box(yard, "689638", 7, 0.073, z, 2, 0.141, 6);
  }
  for (let i = 0; i < 8; i++)
    car(
      yard,
      16.91 + (i % 2) * 2.9,
      i * 5 - 17,
      [red, green, milk, yellow][i % 4],
      i === 5,
    ).rotation.y = i % 2 ? 3.02 : 0.25;
  let smoke = Array.from({ length: 15 }, (_, i) =>
    gem(yard, i % 2 ? "696378" : "847d87", 0, 0, 0, 1, 1, 1),
  );
  return {
    door,
    handle,
    update(t) {
      door.rotation.y = H * (r(t, 90, 91.1) - r(t, 94.35, 95.45));
      handle.rotation.x =
        0.32 *
        (r(t, 89.8, 90) -
          r(t, 90.7, 91) +
          r(t, 128.27, 128.39) -
          r(t, 128.43, 128.68));
      for (let i = 0; i < 15; i++) {
        let y = (t * 1.38 + i) % 15;
        smoke[i].position.set(
          17 + y * 0.24,
          1 + y,
          -2 + y * 0.36 + 0.43 * sin(i + t),
        );
        smoke[i].scale.setScalar(0.53 + y * 0.18);
      }
    },
  };
}
