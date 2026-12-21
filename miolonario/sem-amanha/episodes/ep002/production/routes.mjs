import { L, D, C, route } from "../scenes/move.mjs";
import fs from "node:fs";
let min = {},
  max = {},
  doors = {},
  worst = {};
for (let n = 0; n < 4080; n++) {
  let t = n / 30;
  let points = [L, D, C].map((path) => route(path, t));
  for (let i = 0; i < 3; i++) {
    const a = points[i],
      k = "LDC"[i];
    if (!max[k] || a.speed > max[k].speed) max[k] = { t, speed: a.speed };
    if (Math.abs(a.z - 41.74) < 0.03) doors[k] = { time: t, x: a.x };
    for (let j = i + 1; j < 3; j++) {
      let b = points[j],
        id = k + "LDC"[j],
        d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      if (!min[id] || d < min[id].metres) min[id] = { t, metres: d };
    }
    for (let [id, x, z] of [
      ["A", 15, 68],
      ["B", 20.8, 71],
    ]) {
      if (k === "D" && id === "A" && t >= 69.8) continue;
      let margin = Math.hypot(
        Math.max(0, Math.abs(a.x - x) - 0.945),
        Math.max(0, Math.abs(a.z - z) - 2.17),
      );
      if (!worst[k + id] || margin < worst[k + id].margin)
        worst[k + id] = { t, margin };
    }
  }
}
let report = { doors, closest: min, maxSpeed: max, carBodyToRoot: worst };
console.log(report);
fs.writeFileSync("production/routes.json", JSON.stringify(report, null, 2));
