import {
  T,
  pi,
  H,
  V,
  add,
  group,
  box,
  oval,
  gem,
  mat,
  shade,
  rod,
  aim,
  sin,
  cos,
  cl,
  phone,
  ink,
  red,
  yellow,
  milk,
  pulse,
  key,
  r,
  mix,
} from "./kit.mjs";
const skin = "cf8b62";
export function arm(g, k) {
  let a = group(g),
    sleeve = rod(a, "275552", [0, 0, 0], [0, 1, 0], 0.083, 0.052),
    wrist = rod(a, skin, [0, 0, 0], [0, 1, 0], 0.048, 0.032),
    palm = group(a);
  oval(palm, skin, 0, 0, 0, 0.049, 0.028, 0.063);
  let fingers = [];
  for (let i = 0; i < 4; i++) {
    let m = group(palm, (i - 1.5) * 0.021, 0, -0.029);
    rod(m, skin, [0, 0, 0], [0, 0, -0.054 + i * 0.004], 0.012, 0.01);
    rod(
      m,
      skin,
      [0, 0, -0.052 + i * 0.004],
      [0, -0.013, -0.086 + i * 0.005],
      0.01,
      0.007,
    );
    fingers.push(m);
  }
  let thumb = rod(
    palm,
    skin,
    [-k * 0.035, 0, 0.02],
    [-k * 0.067, 0.017, -0.045],
    0.017,
    0.012,
  );
  return {
    a,
    palm,
    place(base, pos, rot, grip = 0) {
      a.visible = true;
      palm.position.copy(pos);
      palm.rotation.set(...rot, "YXZ");
      let u = palm.localToWorld(V(0, 0, 0.038));
      a.worldToLocal(u);
      let b = base.clone().lerp(u, 0.55);
      aim(sleeve, base, b);
      aim(wrist, b, u);
      fingers.forEach((m, i) => (m.rotation.x = -grip * (i ? 1 : 0.16)));
      thumb.rotation.y = grip * 0.5;
    },
  };
}
export function body(cam) {
  let arms = [arm(cam, -1), arm(cam, 1)];
  return (t, phase, run) => {
    for (let i = 0; i < 2; i++) {
      let k = i * 2 - 1,
        u = sin(phase * 2 * pi) * k,
        reach = pulse(t, 52.95, 54.1, 0.52) + pulse(t, 69.27, 70.49, 0.46);
      let a = arms[i];
      a.a.visible = run > 0.02 || reach > 0.01;
      if (a.a.visible)
        a.place(
          V(0.265 * k, -0.66, 0.051),
          V(
            (0.227 + 0.039 * u) * k,
            -0.647 + run * (0.205 + 0.136 * u) + reach * 0.373,
            -0.469 - 0.114 * u - 0.053 * reach,
          ),
          [0.33 + u * 0.154, 0.265 * k, -k * 0.71],
          run * 1.12,
        );
    }
  };
}
