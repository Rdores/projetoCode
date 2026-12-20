// Galeria das Mangueiras. Três vãos assimétricos em torno de um jardim rebaixado.
import {
  group,
  box,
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
  pi,
  H,
  sin,
  cos,
} from "./kit.mjs";
export function gallery(g, tree, plant, poster) {
  const clay = "bd553d",
    concrete = "ebdac0",
    sky = "!a2e1fb";
  // Short forecourt between the entry arch and the covered gallery.
  box(g, "dbb88b", -0.9, -0.116, -2.65, 7.3, 0.23, 2.7);
  box(g, "dbcfb4", -1.025, -0.101, 13.35, 7.45, 0.2, 29.3);
  for (let k of [-1, 1])
    box(
      g,
      k > 0 ? clay : green,
      k > 0 ? 2.22 : -2.62,
      0.002,
      13.35,
      0.51,
      0.004,
      29.3,
    );
  for (let i = 0; i < 20; i++) {
    let z = -1.3 + 1.46 * i;
    box(g, "b29885", -0.94, 0.003, z, 7.31, 0.002, 0.016);
    for (let x of [-2, -0.54, 0.92])
      box(g, "b29885", x, 0.003, z + 0.73, 0.016, 0.002, 1.46);
  }
  for (let [a, b] of [
    [-1.3, 10.4],
    [12.8, 19.2],
    [21.1, 28],
  ]) {
    let z = (a + b) / 2;
    box(g, "f2cc93", 2.7, 1.81, z, 0.164, 3.62, b - a);
    box(g, green, 2.603, 0.4, z, 0.045, 0.8, b - a);
    box(g, "fff0be", 2.567, 0.82, z, 0.08, 0.08, b - a);
  }
  for (let [z, n] of [
    [1.21, 205],
    [7.25, 206],
    [15.5, 208],
    [24.7, 209],
  ]) {
    let p = group(g, 2.53, 0, z);
    p.rotation.y = -H;
    box(p, clay, 0, 1.37, 0, 2, 2.74, 0.18);
    box(p, ink, 0, 1.25, 0.1, 1.54, 2.5, 0.104);
    box(p, green, 0, 1.206, 0.171, 1.401, 2.41, 0.036);
    for (let h = 0; h < 4; h++)
      box(p, "184753", 0, 0.27 + 0.58 * h, 0.192, 1.4, 0.013, 0.013);
    box(p, yellow, 0.48, 1.01, 0.23, 0.216, 0.061, 0.12);
    sign(p, String(n), 0, 1.717, 0.209, 0.643, 0.348, 0, "f9c34c", "21273a");
  }
  for (let [z, w, label] of [
    [11.6, 2.4, "SALA 207"],
    [20.15, 1.9, "LABORATÓRIOS"],
  ]) {
    box(g, ink, 2.66, 3.064, z, 0.34, 1.077, w);
    sign(g, label, 2.476, 2.94, z, w - 0.12, 0.419, -H, "133345");
    for (let a of [-1, 1])
      box(g, yellow, 2.58, 1.33, z + (a * w) / 2, 0.179, 2.66, 0.089);
  }
  box(g, green, 5, 0.01, 20.15, 5, 0.02, 1.9);
  box(g, clay, 7.3, 1.75, 20.15, 0.21, 3.5, 2);
  for (let z of [19.18, 21.12]) box(g, concrete, 5, 1.76, z, 4.63, 3.52, 0.08);
  poster(g, 2.538, 4.26, -H);
  plant(g, 2.03, 0, 5.89, 1.46);
  plant(g, 2.06, 0, 22.53, 1.16);
  // Recessed garden, far teaching wing, window ribbons and projects on the balustrade.
  let garden = group(g, -9, -3.6, 0);
  box(garden, "68a342", 0, -0.14, 13, 9, 0.28, 34);
  box(garden, "df984f", -4.7, 2.4, 13, 1, 12, 39);
  for (let i = 0; i < 7; i++) {
    tree(garden, sin(i * 3.4) * 1.37, 1 + i * 4.1, 1.12 + 0.27 * cos(i));
    for (let h of [2, 5.63]) {
      box(garden, ink, -4.1, h, 2 + i * 4.3, 0.18, 2.42, 3.81);
      box(garden, "6599af", -3.96, h, 2 + i * 4.3, 0.14, 2.26, 3.65);
      box(garden, concrete, -3.92, h, 2 + i * 4.3, 0.18, 2.35, 0.12);
    }
  }
  box(g, green, -4.65, 0.245, 13.35, 0.21, 0.49, 29.3);
  box(g, wood, -4.65, 1.07, 13.35, 0.195, 0.102, 29.3);
  for (let j = 0; j < 59; j++)
    box(g, green, -4.65, 0.748, -1.3 + j * 0.5, 0.068, 0.56, 0.072);
  box(g, "f4e2be", 0.814, 3.668, 13.35, 3.88, 0.18, 29.3);
  box(g, "!caf2ff", -2.82, 4.12, 13.35, 3.4, 0.13, 29.3);
  box(g, "!b5ecfe", -1.09, 3.88, 13.35, 0.12, 0.47, 29.3);
  for (let z of [-1.28, 3.9, 9.26, 14.83, 20.11, 25.3, 27.85]) {
    box(g, clay, -3.44, 1.89, z, 0.412, 3.78, 0.432);
    let brace = box(g, clay, -2.662, 3.012, z, 2.343, 0.25, 0.289);
    brace.rotation.z = 0.71;
    box(g, wood, -0.93, 3.53, z, 7.29, 0.218, 0.242);
    box(g, "!fff1be", 0.34, 3.401, z, 2.46, 0.061, 0.168);
    if (z > 26) continue;
    let beam = box(g, "ebc78e", -0.87, 0.006, z + 0.94, 6.06, 0.005, 1.04);
    beam.rotation.y = 0.31;
    shade(g, -3.4, 0, z, 1.584, 1.37);
  }
  for (let z of [1, 6.74, 12.51, 17.4, 22.55]) {
    box(g, ink, -3.59, 0.206, z, 0.57, 0.412, 2.66);
    for (let k of [-1, 0, 1])
      box(g, wood, -3.59 + k * 0.218, 0.47, z, 0.205, 0.087, 2.74);
    plant(g, -3.55, 0, z + 1.66, 1.45);
  }
  for (let [z, txt] of [
    [0.29, "C    /    ENSINO"],
    [9.45, "207    ↖"],
    [21.3, "ESCADA    ↑"],
    [27.34, "↓    PISO  1"],
  ]) {
    for (let x of [-0.91, 0.91]) rod(g, ink, [x, 3.52, z], [x, 3.11, z], 0.013);
    box(g, ink, 0, 2.936, z, 2.37, 0.621, 0.094);
    sign(g, txt, 0, 2.951, z - 0.052, 2.251, 0.485, pi, "103a4a");
    box(g, yellow, 0, 2.637, z, 2.35, 0.067, 0.101);
  }
}
