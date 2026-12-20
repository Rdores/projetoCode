import fs from "node:fs";
fs.mkdirSync("assets", { recursive: true });
for (let [src, name] of [
  ["../../../library/pov-chase-rig/runtime.mjs", "runtime.mjs"],
  ["../assets/runtime/gsap.min.js", "gsap.min.js"],
  ...["lucas", "clara"].map((n) => [
    `../../../library/characters/${n}/rig-v1/model.glb`,
    n + ".glb",
  ]),
])
  if (!fs.existsSync("assets/" + name)) fs.copyFileSync(src, "assets/" + name);
