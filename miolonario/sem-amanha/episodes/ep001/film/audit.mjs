import fs from "node:fs";
import { L, D, C, P, Z, hinge, at } from "./routes.mjs";
let paths = { L, D, C, P, Z },
  minima = {},
  warnings = {};
function test(tag, d, t, limit) {
  if (!minima[tag] || d < minima[tag][0]) minima[tag] = [+d.toFixed(4), t];
  if (d < limit) {
    let a = (warnings[tag] ??= []);
    if (!a.length || t - a.at(-1)[1] > 0.03) a.push([t, t]);
    else a.at(-1)[1] = t;
  }
}
for (let i = 29 * 120; i < 145 * 120; i++) {
  let t = i / 120;
  let actors = Object.entries(paths).filter(
    ([id]) => !["P", "Z"].includes(id) || t > 54,
  );
  for (let [j, [id, path]] of actors.entries()) {
    let [x, z] = at(path, t);
    for (let [k, q] of actors.slice(j + 1)) {
      let [a, b] = at(q, t);
      test(
        id + k,
        Math.hypot(x - a, z - b),
        t,
        id == "P" && k == "Z" ? 0.31 : 0.56,
      );
    }
    if (z > 6 && z < 16 && x > 2.3) {
      for (let a of [6.5, 8.42, 10.48])
        for (let b of [6.99, 8.45, 10.34, 13.84, 15])
          test(
            id + " mesa",
            Math.hypot(
              Math.max(0, Math.abs(x - a) - 0.29),
              Math.max(0, Math.abs(z - b) - 0.53),
            ),
            t,
            0.25,
          );
      test(
        id + " parede",
        Math.hypot(
          Math.abs(x - 2.7),
          Math.max(0, Math.min(z - 10.4, 12.8 - z)),
        ),
        t,
        0.3,
      );
      test(
        id + " folha",
        Math.hypot(Math.max(0, Math.abs(x - 3.9) - 1.17), Math.abs(z - 12.81)),
        t,
        0.27,
      );
    }
    if (z > 36 && x > 12) {
      let theta = hinge(t),
        u = Math.sin(theta),
        v = Math.cos(theta),
        proj = Math.max(0, Math.min(1.39, (x - 14) * u + (z - 37.8) * v));
      test(
        id + " folha P1",
        Math.hypot(x - 14 - u * proj, z - 37.8 - v * proj),
        t,
        0.23,
      );
    }
    if (z > 36 && x > 12)
      test(
        id + " P1",
        Math.hypot(Math.abs(x - 14), Math.max(0, Math.min(z - 37.8, 39.2 - z))),
        t,
        0.28,
      );
  }
}
fs.writeFileSync(
  "clearances.json",
  JSON.stringify({ units: "metres", hz: 120, minima, warnings }, null, 2),
);
console.log(minima, warnings);
