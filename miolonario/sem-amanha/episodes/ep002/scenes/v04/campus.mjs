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
export function campus(g) {
  light(g);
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
  for(let [x,w,z] of [[17,6,35],[14.63,1.26,42],[18.37,3.26,42]]){
   box(low,'efd6a8',x,1.72,z,w,3.44,.18);box(low,green,x,.472,z===35?35.1:41.9,w,.94,.05)
  }
  box(low,'efd6a8',16,2.945,42,1.48,.99,.18);
  for(let x of [15.22,16.78])box(low,ink,x,1.28,41.84,.09,2.56,.15);
  box(low,ink,16,2.505,41.84,1.65,.11,.15);
  let p2=group(low,16.74,0,41.74);
  box(p2,'9e4832',-.74,1.225,0,1.48,2.45,.072);
  sign(p2,'P2 • CIRCULAÇÃO B',-.74,1.8,-.051,1.4,.345,pi,'f5da9a','182a39');
  const latch=box(p2,yellow,-1.2,1.03,-.15,.259,.049,.19);
  box(p2,yellow,-1.2,1.03,.15,.259,.049,.19);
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
    handle, p2, latch, low, yard,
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
export {tree,plant,poster,floor,books,bench,facade}
