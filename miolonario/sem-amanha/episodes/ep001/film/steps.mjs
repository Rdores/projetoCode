// Calculate contacts from the same metre/phase functions as the rig, without rendering the WebGL scene.
import { L, C, D, P, move } from "./routes.mjs";
const cues = [];
for (let [emitter, route, ranges] of [
  [
    "Lucas",
    L,
    [
      [29, 53.55],
      [70.23, 93.9],
      [96.91, 99.5],
    ],
  ],
  [
    "Dante",
    D,
    [
      [36.32, 52.8],
      [69.61, 89.53],
      [97.53, 104],
      [126.66, 129.59],
    ],
  ],
  [
    "Clara",
    C,
    [
      [63.69, 65.8],
      [70.18, 90.24],
      [91, 93.85],
    ],
  ],
  ["Professor", P, [[61, 62.64]]],
]) {
  for (let [start, end] of ranges) {
    let last = start - 0.32,
      previous = 0;
    for (let frame = Math.round(start * 30); frame <= end * 30; frame++) {
      const t = frame / 30,
        { cycle, x, z, y, stairs, v } = move(route, t);
      let phase = Math.floor(cycle * 2);
      if (phase !== previous && v > 0.46 && t - last > 0.195) {
        const l = move(L, t),
          dist = Math.hypot(l.x - x, l.z - z, l.y - y);
        const pan = Math.max(
          -0.68,
          Math.min(
            0.68,
            ((z - l.z) * Math.sin(l.yaw) - (x - l.x) * Math.cos(l.yaw)) /
              Math.max(0.8, dist),
          ),
        );
        let gain =
          (t < 67 ? -32 : v > 2 ? -23 : stairs ? -22 : -27) -
          Math.min(14, 6 * Math.log2(1 + dist));
        cues.push({
          emitter,
          t,
          xyz: [x, y, z],
          pan,
          gain,
          stairs,
          foot: phase % 2,
        });
        last = t;
      }
      previous = phase;
    }
  }
}
console.log(JSON.stringify(cues));
