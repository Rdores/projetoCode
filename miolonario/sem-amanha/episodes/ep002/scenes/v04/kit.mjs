import * as T from "../../assets/runtime.mjs";
export { T };
export const pi = Math.PI,
  H = pi / 2,
  V = (...p) => new T.Vector3(...p),
  sin = Math.sin,
  cos = Math.cos,
  cl = (x) => Math.max(0, Math.min(1, x)),
  s = (x) => cl(x) ** 2 * (3 - 2 * cl(x)),
  r = (t, a, b) => s((t - a) / (b - a)),
  pulse = (t, a, b, w = 0.35) => r(t, a, a + w) - r(t, b, b + w),
  mix = (a, b, f) => a + (b - a) * f;
export function key(t, rows, smooth = true) {
  let i = rows.findIndex((q) => q[0] >= t);
  if (i <= 0) return rows[i < 0 ? rows.length - 1 : 0].slice(1);
  let a = rows[i - 1],
    b = rows[i],
    f = (t - a[0]) / (b[0] - a[0]);
  return b.slice(1).map((v, j) => mix(a[j + 1], v, smooth ? s(f) : f));
}
const mats = new Map(),
  cube = new T.BoxGeometry(),
  ball = new T.SphereGeometry(1, 10, 7),
  ico = new T.IcosahedronGeometry(1, 0);
export function mat(c) {
  if (typeof c != "string") return c;
  if (!mats.has(c))
    mats.set(
      c,
      c.startsWith("!")
        ? new T.MeshBasicMaterial({ color: "#" + c.slice(1) })
        : new T.MeshLambertMaterial({ color: "#" + c, flatShading: true }),
    );
  return mats.get(c);
}
export function add(g, m, x = 0, y = 0, z = 0) {
  g.add(m);
  m.position.set(x, y, z);
  return m;
}
export const group = (g, ...p) => add(g, new T.Group(), ...p),
  mesh = (g, geo, c, ...p) => add(g, new T.Mesh(geo, mat(c)), ...p);
export function box(g, c, x, y, z, w, h, d, geo = cube) {
  let m = mesh(g, geo, c, x, y, z);
  m.scale.set(w, h, d);
  return m;
}
export const oval = (...a) => box(...a, ball),
  gem = (...a) => box(...a, ico);
export function rod(g, c, a, b, w, d = w) {
  let u = V(...a),
    v = V(...b),
    m = mesh(
      g,
      new T.CylinderGeometry(d, w, 1, 8),
      c,
      ...u.clone().lerp(v, 0.5).toArray(),
    );
  return aim(m, u, v);
}
export function aim(m, u, v) {
  m.position.copy(u).lerp(v, 0.5);
  m.scale.y = u.distanceTo(v);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), v.clone().sub(u).normalize());
  return m;
}
export function paper(w, h, draw) {
  let a = document.createElement("canvas");
  a.width = w;
  a.height = h;
  draw(a.getContext("2d"), w, h);
  let map = new T.CanvasTexture(a);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false });
}
export function panel(g, c, x, y, z, w, h, a = 0) {
  let m = mesh(g, new T.PlaneGeometry(w, h), c, x, y, z);
  m.rotation.y = a;
  return m;
}
export function sign(
  g,
  text,
  x,
  y,
  z,
  w,
  h,
  a = 0,
  bg = "104951",
  fg = "fff6cf",
) {
  let c = paper(768, Math.round((768 * h) / w), (p, W, B) => {
    p.fillStyle = "#" + bg;
    p.fillRect(0, 0, W, B);
    p.fillStyle = "#" + fg;
    p.font = `bold ${B * 0.6}px Arial`;
    p.textAlign = "center";
    p.fillText(text, W / 2, B * 0.71, W * 0.9);
  });
  c.transparent = false;
  c.depthWrite = true;
  return panel(g, c, x, y, z, w, h, a);
}
const sm =
  typeof document != "undefined" &&
  paper(96, 96, (p) => {
    let d = p.createRadialGradient(48, 48, 1, 48, 48, 48);
    d.addColorStop(0, "#18112a99");
    d.addColorStop(1, "#15142500");
    p.fillStyle = d;
    p.fillRect(0, 0, 96, 96);
  });
export function shade(g, x, y, z, w, d) {
  let m = panel(g, sm, x, y + 0.012, z, w, d);
  m.rotation.x = -H;
  return m;
}
export const ink = "193447",
  wood = "ca8152",
  yellow = "ffb733",
  green = "116462",
  red = "c13a2a",
  milk = "ffefcf";
export function light(scene, warm = false) {
  add(scene, new T.HemisphereLight(warm ? 0xffdbb9 : 0xfffaff, 0xabb1c6, 1.86));
  add(
    scene,
    new T.DirectionalLight(warm ? 0xffbe77 : 0xffebc7, 2.05),
    6,
    8,
    -3,
  );
  add(scene, new T.DirectionalLight(0x9bdfff, 0.54), -5, 2, 5);
  scene.background = new T.Color(warm ? 0xffdeaa : 0x8eddf8);
  scene.fog = new T.FogExp2(scene.background, 0.015);
}
export function phone(g) {
  let body = group(g);
  box(body, ink, 0, 0, 0, 0.102, 0.202, 0.013);
  box(body, "303946", 0.052, 0.03, 0, 0.004, 0.031, 0.006);
  let front = panel(body, ink, 0, 0, 0.007, 0.095, 0.194);
  let maps = {};
  function screen(id) {
    if (!maps[id])
      maps[id] = paper(480, 980, (p) => {
        let is = id == "alert" || id == "news",
          gr = p.createLinearGradient(0, 0, 280, 970);
        gr.addColorStop(0, is ? "#ffbc46" : "#103657");
        gr.addColorStop(1, is ? "#b72620" : "#1eafae");
        p.fillStyle = gr;
        p.fillRect(0, 0, 480, 980);
        function txt(str, y, size, col = "#fff", x = 240) {
          p.fillStyle = col;
          p.font = "bold " + size + "px Arial";
          p.textAlign = x == 240 ? "center" : "left";
          p.fillText(str, x, y, 435);
        }
        txt("•••  4G                                    ▰", 50, 24);
        if (is) {
          txt(id == "alert" ? "!   ALERTA" : "AGORA", 180, 59, "#251d23");
          p.fillStyle = "#fff9e5";
          p.fillRect(12, 242, 456, 604);
          (id == "alert"
            ? [
                "Permaneçam",
                "abrigados.",
                "Não se aproximem",
                "de pessoas",
                "infectadas.",
                "Aguardem",
                "instruções.",
              ]
            : [
                "Ocorrências",
                "violentas",
                "mobilizam",
                "equipes de",
                "emergência",
              ]
          ).forEach((l, i) => txt(l, 327 + 70 * i, 49, "#1a2634", 31));
        } else if (id == "call") {
          txt("Chamando…", 365, 52);
          txt("●", 800, 120, "#ff5342");
        } else {
          txt(id == "alarm" ? "06:30" : "06:31", 255, 131);
          txt("segunda-feira", 321, 42);
          if (id == "alarm") {
            txt("DESPERTADOR", 577, 35);
            p.fillStyle = "#ffbe52";
            p.fillRect(70, 706, 340, 110);
            txt("Desligar", 777, 45, "#30243a");
          } else if (id == "lock") txt("↑   Desbloquear", 855, 35);
          else {
            p.fillStyle = "#fffbe9";
            p.fillRect(26, 409, 428, 238);
            txt(id == "work" ? "TRABALHO" : "FACULDADE", 482, 34, "#007c78");
            txt(
              id == "work" ? "Turno • 14:00" : "Aula • 08:00",
              580,
              52,
              "#192639",
            );
            txt("●     ●     ●", 860, 46);
          }
        }
        p.fillStyle = "#161d24";
        p.fillRect(185, 0, 110, 29);
      });
    front.material = maps[id];
    front.material.transparent = false;
    front.material.depthWrite = true;
  }
  screen("alarm");
  return Object.assign(body, { screen });
}
