import fs from "node:fs";
import { createHash } from "node:crypto";
fs.mkdirSync("assets", { recursive: true });
for (let [a, b, hash] of [
  ["runtime.mjs", "../../library/pov-chase-rig/runtime.mjs"],
  ["gsap.min.js", "../../../../node_modules/gsap/dist/gsap.min.js"],
  ...["clara", "lucas"].map((x, i) => [
    x + ".glb",
    `../../library/characters/${x}/rig-v1/model.glb`,
    [
      "3f210d772bcb336a5ef3aed14698f2c4a2347ed6",
      "747585796a3182b9bc4bd2bbe2af4a30dedc7075",
    ][i],
  ]),
]) {
  let data = fs.readFileSync(b);
  if (
    hash &&
    createHash("sha1")
      .update(`blob ${data.length}\0`)
      .update(data)
      .digest("hex") !== hash
  )
    throw Error(a);
  fs.writeFileSync("assets/" + a, data);
}
