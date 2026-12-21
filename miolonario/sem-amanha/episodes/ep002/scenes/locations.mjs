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
} from "./v04/kit.mjs";
import {
  floor,
  tree,
  plant,
  poster,
  books,
  bench,
  facade,
  car,
} from "./v04/campus.mjs";
export function locations(g) {
  const inside = group(g),
    lot = group(g, 0, -3.6, 0),
    s = inside;
  floor(s, 17, 47.5, 6, 11, "c9bda8");
  floor(s, 17, 57, 6, 2, "baab9a");
  floor(s, 17, 63.5, 6, 5, "baab9a");
  // Two level changes separated by a broad window landing.
  let landing = s.children.filter(
    (o) => o.position.z >= 56 && o.position.z <= 58,
  );
  for (let x of landing) x.position.y -= 1.8;
  for (let x of s.children) if (x.position.z >= 61) x.position.y -= 3.6;
  for (let i = 0; i < 20; i++) {
    let z = 53 + i * 0.3 + (i >= 10 ? 2 : 0),
      y = -0.18 * (i + 1);
    box(s, "988d84", 17, y - 0.105, z + 0.15, 6, 0.18, 0.3);
    box(s, "decbae", 17, y - 0.012, z + 0.15, 6.001, 0.024, 0.302);
    box(s, "463d40", 17, y + 0.002, z + 0.038, 5.95, 0.004, 0.033);
    for (let x of [14.35, 19.65])
      if (i % 3 === 0)
        rod(s, ink, [x, y, z + 0.15], [x, y + 1, z + 0.15], 0.022);
  }
  for (let x of [14.35, 19.65])
    for (let [a, b, y, h] of [
      [52, 53, 0, 0],
      [53, 56, 0, -1.8],
      [56, 58, -1.8, -1.8],
      [58, 61, -1.8, -3.6],
      [61, 62, -3.6, -3.6],
    ])
      rod(s, wood, [x, y + 0.99, a], [x, h + 0.99, b], 0.047);
  box(s, "eadbc3", 17, 3.51, 52, 6, 0.2, 20);
  box(s, "e3d7c6", 14, 0, 54, 0.2, 7.2, 24);
  for (let [a, b] of [
    [42, 45],
    [47, 50],
    [52, 54],
    [59, 66],
  ])
    box(s, "ecd8ba", 20, 0, (a + b) / 2, 0.2, 7.2, b - a);
  for (let [a, b, y] of [
    [45, 47, 0],
    [50, 52, 0],
    [54, 59, -1.8],
  ]) {
    for (let h of [y + 0.42, y + 3.3])
      box(s, green, 20, h, (a + b) / 2, 0.2, 0.84, b - a);
    for (let z = a; z <= b; z++)
      if (z !== 57) box(s, ink, 20, y + 1.86, z, 0.13, 2.1, 0.071);
    box(s, wood, 19.94, y + 0.86, (a + b) / 2, 0.35, 0.09, b - a);
  }
  for (let x of [14.12, 19.88]) {
    box(s, green, x, 0.37, 47.5, 0.05, 0.74, 11);
    box(s, "b37948", x, 0.765, 47.5, 0.06, 0.045, 11);
  }
  for (let z of [44, 48, 52, 56, 60]) {
    box(s, ink, 17, 3.35, z, 1.9, 0.09, 0.39);
    box(s, "!fff7cd", 17, 3.29, z, 1.84, 0.04, 0.33);
  }
  for (let z of [48, 50]) {
    box(s, ink, 14.2, 1.2, z, 0.16, 2.4, 1.37);
    box(s, "267682", 14.291, 1.15, z, 0.035, 2.3, 1.23);
    sign(s, "WC  " + (z === 48 ? "F" : "M"), 14.32, 1.71, z, 0.76, 0.28, H);
    box(s, yellow, 14.38, 1, z - 0.42, 0.12, 0.05, 0.24);
  }
  sign(s, "BANHEIROS   →      /      SAÍDA   ↑", 17, 2.82, 47, 3.3, 0.43, pi);
  sign(s, "01   /   ESCADA B", 17, 2.7, 52.6, 3.2, 0.61, pi);
  poster(s, 18.48, 42.14, 0);
  plant(s, 19.4, 0, 42.54, 1.38);
  plant(s, 14.71, 0, 45.8, 1.25);
  plant(s, 19.3, 0, 49, 1.13);
  for (let i = 0; i < 3; i++) {
    let z = 45 + i * 3.5;
    for (let j = 0; j < 4; j++) {
      let m = box(s, "e8c896", 18.34, 0.005, z + j * 0.42, 3.36, 0.004, 0.38);
      m.rotation.y = -0.22;
    }
  }
  const bag = group(s, 17.52, -1.8, 56.53);
  shade(bag, 0, 0.008, 0, 0.96, 0.66);
  oval(bag, "293354", 0, 0.145, 0, 0.3, 0.14, 0.23);
  oval(bag, "bd5432", 0, 0.235, 0, 0.23, 0.085, 0.19);
  rod(bag, yellow, [-0.1, 0.29, 0], [0.08, 0.29, 0], 0.013);
  for (let k of [-1, 1])
    rod(bag, ink, [k * 0.24, 0.1, 0.04], [k * 0.35, 0.035, -0.19], 0.025);
  for (let i = 0; i < 7; i++) {
    let b = box(
      s,
      i === 2 ? green : milk,
      17.3 + sin(i * 4) * 0.58,
      -1.78 + i * 0.003,
      57.13 + cos(i) * 0.38,
      0.204,
      0.006,
      0.282,
    );
    b.rotation.y = i * 1.2;
    for (let j = -4; j < 5; j++)
      box(b, "afa595", 0, 0.56, j * 0.089, 0.8, 0.07, 0.006);
  }
  let cell = box(s, ink, 17.07, -1.73, 56.65, 0.118, 0.019, 0.21);
  box(cell, "!6edfe2", 0, 0.55, 0, 0.89, 0.1, 0.91);
  box(cell, green, 0, 0.7, 0, 0.7, 0.08, 0.16);
  for (let x of [14.8, 19.2]) box(s, green, x, -2.05, 65, 0.16, 3.2, 0.28);
  box(s, green, 17, -0.52, 65, 6, 0.75, 0.3);
  sign(s, "SAÍDA   ↑", 17, -0.54, 64.828, 2, 0.42, pi);
  // Courtyard. Painted bays, expansion seams and worn aggregate.
  let asphalt = paper(512, 512, (p) => {
    p.fillStyle = "#696975";
    p.fillRect(0, 0, 512, 512);
    for (let j = 1; j < 18000; j++) {
      p.fillStyle = j % 2 ? "#24203644" : "#f6edd033";
      p.fillRect(
        256 + 256 * sin(j * 41.3),
        256 + 256 * sin(j * 78.159),
        1 + (j % 3),
        2,
      );
    }
  });
  asphalt.map.wrapS = asphalt.map.wrapT = T.RepeatWrapping;
  asphalt.map.repeat.set(9, 7);
  let ground = panel(
    lot,
    new T.MeshLambertMaterial({ map: asphalt.map }),
    12,
    -0.012,
    79,
    40,
    29,
  );
  ground.rotation.x = -H;
  for (let i = -3; i <= 5; i++) {
    let x = 13.55 + i * 2.9;
    for (let z of [68, 71, 79]) {
      box(lot, "e8dfc2", x, 0.003, z, 0.072, 0.008, 2.85);
      if (z === 79 || i < 0) {
        car(
          lot,
          x + 1.45,
          z + 1,
          [green, milk, "ac3831", "34536d"][Math.abs(i) % 4],
        );
        shade(lot, x + 1.45, 0.003, z + 1, 3.6, 6);
      }
    }
  }
  for (let k = 0; k < 10; k++) {
    let x = -3 + 3.6 * k;
    tree(lot, x, 85, 1.37);
    box(lot, green, x, 0.38, 86, 3.66, 0.76, 1);
    let b = group(lot, x, 0, 90);
    b.rotation.y = -H;
    facade(b, 0, 0, k);
  }
  for (let z = 66; z < 88; z += 5) {
    tree(lot, 27, z, 1.24);
    tree(lot, 2, z, 1.43);
    box(lot, "96a557", 27, 0.06, z, 2, 0.12, 4.95);
  }
  for (let x of [6, 24]) {
    rod(lot, ink, [x, 0, 74], [x, 6, 74], 0.095);
    box(lot, green, x, 5.2, 74, 1.2, 1.2, 0.1);
    sign(lot, "P", x, 5.22, 73.94, 0.91, 0.92, pi);
    box(lot, ink, x, 6, 74, 1.92, 0.12, 0.3);
  }
  box(lot, "dbae8a", 16.8, 5.06, 64.72, 8.15, 4.2, 0.56);
  for (let j = 0; j < 6; j++)
    box(lot, "387489", 13.7 + j * 1.23, 5, 65.02, 1, 1.9, 0.08);
  for (let x of [13.5, 19.6]) box(lot, green, x, 1.48, 64.95, 2, 3, 0.3);
  sign(lot, "UNIVERSIDADE    /    BLOCO B", 16.82, 3.43, 65.1, 5.45, 0.58);
  for (let j = 0; j < 5; j++) {
    let b = group(lot, 32, 0, 68 + j * 6);
    facade(b, 0, 0, j);
  }
  for (let x of [9, 24]) {
    box(lot, "dbb588", x, 4.5, 64.3, 8, 9, 1.25);
    for (let y of [1.6, 5.2, 8.3])
      for (let j = -3; j <= 3; j++)
        box(lot, "387489", x + j, y, 64.94, 0.86, 1.62, 0.06);
  }
  for (let i = 0; i < 94; i++) {
    let x = 15 + 10 * sin(i * 56),
      z = 74 + 7 * cos(i * 12.83);
    box(
      lot,
      i % 3 ? "b48854" : milk,
      x,
      0.012,
      z,
      0.045 + (i % 5) * 0.031,
      0.006,
      0.13,
    ).rotation.y = i;
  }
  return { inside, lot, cell };
}
