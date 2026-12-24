const T = THREE,
  scene = new T.Scene(),
  cam = new T.PerspectiveCamera(38, 9 / 16, 0.05, 60),
  renderer = new T.WebGLRenderer({
    antialias: true,
    preserveDrawingBuffer: true,
  });
renderer.setSize(720, 1280);
document.body.append(renderer.domElement);
const ink = 0x101c29,
  brass = 0xb67634,
  cream = 0xffecd1,
  wood = 0x693822,
  blue = 0x18404e,
  black = 0x101017,
  amber = 0xe88a39,
  skin = 0xcc754b;
function add(p, o, x, y, z) {
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
const group = (p, x = 0, y = 0, z = 0) => add(p, new T.Group(), x, y, z),
  mat = (c) =>
    typeof c == "object"
      ? c
      : new T.MeshPhongMaterial({
          color: c,
          shininess: 14,
          specular: 0x171717,
        }),
  lit = (c) => new T.MeshBasicMaterial({ color: c }),
  cube = new T.BoxGeometry(),
  ball = new T.SphereGeometry(1, 28, 20),
  tube = new T.CylinderGeometry(1, 1, 1, 28);
function mesh(p, geo, c, x, y, z, a = 1, b = 1, d = 1) {
  let m = add(p, new T.Mesh(geo, mat(c)), x, y, z);
  m.scale.set(a, b, d);
  return m;
}
const box = (p, c, ...v) => mesh(p, cube, c, ...v),
  orb = (p, c, ...v) => mesh(p, ball, c, ...v),
  cyl = (p, c, x, y, z, r, h) => mesh(p, tube, c, x, y, z, r, h, r);
function rod(p, c, a, b, r) {
  let A = new T.Vector3(...a),
    B = new T.Vector3(...b),
    m = cyl(p, c, ...A.clone().lerp(B, 0.5).toArray(), r, A.distanceTo(B));
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize());
  return m;
}
function texture(fn) {
  let can = document.createElement("canvas");
  can.width = 1024;
  can.height = 512;
  fn(can.getContext("2d"));
  let t = new T.CanvasTexture(can);
  t.colorSpace = T.SRGBColorSpace;
  return new T.MeshBasicMaterial({ map: t });
}
const monitor = texture((c) => {
  let g = c.createLinearGradient(0, 0, 1024, 512);
  g.addColorStop(0, "#175368");
  g.addColorStop(1, "#061c30");
  c.fillStyle = g;
  c.fillRect(0, 0, 1024, 512);
  c.fillStyle = "#77d6dc";
  c.fillRect(68, 90, 52, 7);
  c.font = "bold 35px DejaVu Sans";
  c.fillText("SALDO DISPONÍVEL", 68, 170);
  c.fillStyle = "#eaffff";
  c.font = "bold 96px DejaVu Sans";
  c.fillText("R$ 10.000.000,00", 60, 300, 904);
  c.fillStyle = "#598390";
  c.fillRect(68, 365, 880, 2);
  for (let j = 0; j < 40; j++) c.fillRect(68 + j * 22, 400, 2, 15);
});
function actor(p, x, y, z, role) {
  let a = group(p, x, y, z),
    detect = role == "det",
    girl = role == "girl",
    tone = girl ? 0x995736 : detect ? 0xd88b5d : skin,
    hair = detect ? 0x372829 : 0x170f18,
    shirt = detect ? 0xe3c6a0 : girl ? blue : ink;
  orb(a, shirt, 0, 0.42, 0, 0.83, 0.96, 0.49);
  cyl(a, tone, 0, 1.27, 0, 0.26, 0.6);
  cyl(a, shirt, 0, 1.11, 0, 0.37, 0.26);
  if (detect) {
    for (let s of [-1, 1])
      box(a, 0x483333, s * 0.49, 0.62, 0.385, 0.12, 1.08, 0.08).rotation.z =
        -s * 0.07;
    box(a, 0x60222a, 0, 0.62, 0.487, 0.15, 0.95, 0.06);
    orb(a, 0x70282c, 0, 1.09, 0.38, 0.13, 0.13, 0.12);
  }
  let h = group(a, 0, 1.31, 0),
    eyes = [],
    brows = [];
  orb(h, tone, 0, 0.77, 0, 0.685, 0.84, 0.645);
  orb(h, tone, 0, 0.44, 0.15, 0.59, 0.53, 0.52);
  orb(h, hair, 0, 0.99, -0.16, 0.719, 0.72, 0.612);
  for (let s of [-1, 1]) {
    orb(h, tone, s * 0.67, 0.64, 0, 0.14, 0.21, 0.11);
    orb(h, 0x843a2a, s * 0.715, 0.63, 0.087, 0.061, 0.112, 0.04);
    orb(h, hair, s * 0.589, 1, 0.132, 0.093, 0.32, 0.19);
    let e = group(h, s * 0.26, 0.724, 0.565);
    e.rotation.y = s * 0.36;
    orb(e, cream, 0, 0, 0, 0.137, 0.159, 0.083);
    orb(e, 0x271d1b, -s * 0.016, -0.034, 0.07, 0.079, 0.109, 0.038);
    orb(e, lit(0xffffff), 0.016, 0.005, 0.106, 0.022, 0.022, 0.014);
    eyes.push(e);
    let b = orb(h, hair, s * 0.25, 0.952, 0.589, 0.19, 0.052, 0.051);
    b.rotation.y = s * 0.39;
    brows.push(b);
    if (detect || girl) {
      mesh(
        h,
        new T.TorusGeometry(0.227, 0.024, 10, 48),
        ink,
        s * 0.282,
        0.74,
        0.712,
      );
      rod(h, ink, [s * 0.51, 0.75, 0.71], [s * 0.69, 0.8, 0.06], 0.022);
      box(h, brass, 0, 0.773, 0.718, 0.14, 0.035, 0.03);
    }
  }
  orb(h, tone, 0, 0.56, 0.67, 0.119, 0.146, 0.143);
  if (detect)
    for (let s of [-1, 1])
      orb(h, hair, s * 0.106, 0.394, 0.65, 0.16, 0.068, 0.058).rotation.z =
        -s * 0.27;
  let mouth = orb(h, 0x491c1b, 0, 0.289, 0.636, 0.119, 0.022, 0.019);
  for (let i = 0; i < 9; i++) {
    let u = i / 8;
    orb(
      h,
      hair,
      (u - 0.5) * 1.08,
      1.36 + 0.135 * Math.sin(u * 4),
      0.31 - 0.25 * u,
      0.21,
      0.242,
      0.32,
    ).rotation.z = 0.36;
  }
  if (girl) orb(h, hair, 0, 1.57, -0.49, 0.52, 0.52, 0.52);
  let arms = [];
  for (let s of [-1, 1]) {
    let b = group(a, s * 0.68, 0.94, 0);
    orb(b, shirt, 0, -0.38, 0, 0.216, 0.6, 0.214);
    let l = group(b, 0, -0.79, 0);
    orb(l, shirt, 0, 0, 0.37, 0.197, 0.2, 0.55);
    cyl(l, detect ? cream : shirt, 0, 0, 0.83, 0.173, 0.15).rotation.x = 1.571;
    orb(l, tone, 0, 0, 1.04, 0.167, 0.122, 0.214);
    orb(l, tone, -s * 0.123, 0.05, 1.03, 0.085, 0.081, 0.158);
    arms.push(l);
  }
  return {
    a,
    h,
    arms,
    act(t, pitch, yaw, talk = 0) {
      h.rotation.set(
        pitch + 0.026 * Math.sin(t * 3),
        yaw,
        0.035 * Math.sin(t * 1.8),
      );
      h.position.y = 1.31 + 0.017 * Math.sin(3 * t);
      eyes.forEach((e, i) => {
        e.scale.y = Math.max(
          0.04,
          Math.min(1, Math.abs((t % 2.7) - 1.55) * 11),
        );
        brows[i].rotation.z =
          (i ? 1 : -1) * (detect ? 0.22 : -0.26) + 0.07 * Math.sin(t * 4);
        brows[i].position.y = 0.961 + 0.024 * Math.sin(t * 4 + i);
      });
      mouth.scale.y = 0.022 + talk * 0.051 * Math.abs(Math.sin(13 * t));
    },
  };
}
scene.background = new T.Color(0x0c1b25);
scene.fog = new T.FogExp2(0x112432, 0.053);
scene.add(new T.HemisphereLight(0xffebdf, 0x785455, 1.05));
function light(c, i, x, y, z) {
  return add(scene, new T.PointLight(c, i, 16, 1.6), x, y, z);
}
light(0xffad56, 28, 2.35, 3.8, -1.55);
light(0x76dcff, 16, -3, 3.9, 3);
light(0xffdbb5, 7, 2.7, 3, 3.2);
const world = group(scene);
box(world, 0x172c36, 0, 2, -4, 18, 13, 0.1);
for (let i = 0; i < 19; i++) {
  box(
    world,
    lit(i % 4 ? 0x1e4759 : 0x426473),
    -1.5,
    4 - i * 0.19,
    -3.83,
    5,
    0.084,
    0.05,
  );
  box(world, wood, -1.5, 4.06 - i * 0.19, -3.74, 5, 0.08, 0.22).rotation.x =
    0.3;
}
for (let j = 0; j < 4; j++) {
  box(world, wood, 2.8, j * 1.3 - 0.53, -3.32, 3.5, 0.08, 0.7);
  for (let i = 0; i < 14; i++) {
    let h = 0.7 + 0.38 * Math.sin(i * 11 + j) ** 2;
    box(
      world,
      [ink, blue, 0x702521, 0x90684a][(i + j) % 4],
      1.3 + i * 0.23,
      j * 1.3 - 0.48 + h / 2,
      -3.32,
      0.2,
      h,
      0.54,
    );
    box(world, brass, 1.3 + i * 0.23, j * 1.3 - 0.25, -3.04, 0.155, 0.05, 0.03);
  }
}
box(world, wood, 0, -0.11, 1, 10, 0.2, 4.7);
for (let i = 0; i < 38; i++)
  box(world, 0x532919, 0, -0.008, -1 + i * 0.113, 9, 0.003, 0.004);
function lamp(x) {
  cyl(world, brass, x, 0.03, 0.58, 0.29, 0.06);
  cyl(world, brass, x, 0.8, 0.58, 0.04, 1.6);
  mesh(
    world,
    new T.CylinderGeometry(0.22, 0.48, 0.45, 32),
    0x234444,
    x,
    1.6,
    0.58,
  );
  cyl(world, lit(0xffd794), x, 1.375, 0.58, 0.46, 0.02);
  light(0xffaa4a, 4, x, 1.3, 0.58);
}
lamp(1.54);
const suspect = group(scene),
  man = actor(suspect, 0, 0, 0, "man"),
  screen = group(suspect, 0, 1, 1.84);
cyl(screen, ink, 0, -0.79, 0, 0.08, 0.39);
cyl(screen, ink, 0, -0.967, 0, 0.48, 0.05);
box(screen, ink, 0, 0, 0, 2.88, 1.52, 0.1);
box(screen, monitor, 0, 0, 0.056, 2.74, 1.37, 0.01);
let phone = group(suspect, 0.87, 0.045, 2.73);
box(phone, ink, 0, 0, 0, 0.42, 0.08, 0.77);
let glow = box(phone, lit(0x347987), 0, 0.045, 0, 0.37, 0.01, 0.7);
let cold = light(0x72e5ff, 4, 0, 1.45, 1.36);
const cop = group(scene),
  det = actor(cop, 0, 0, 0, "det");
const file = group(cop, 0, 0.056, 1.56);
box(file, 0xc9883f, 0, 0, 0, 1.68, 0.047, 1.87);
box(file, cream, 0, 0.044, 0, 1.43, 0.039, 1.68);
for (let j = 0; j < 11; j++)
  box(
    file,
    ink,
    -0.1,
    0.065,
    -0.63 + j * 0.119,
    j % 3 ? 0.92 : 0.7,
    0.002,
    0.019,
  );
const cover = group(file, -0.83, 0.073, 0);
box(cover, 0xc88e4b, 0.83, 0, 0, 1.66, 0.023, 1.87);
box(cover, 0x64321f, 0.83, 0.017, 0.47, 0.92, 0.007, 0.16);
const shop = group(scene),
  clerk = actor(shop, -0.38, 0, 0, "girl");
for (let j = 0; j < 5; j++) {
  box(shop, wood, 0, j * 0.86 - 0.4, -1.69, 10, 0.08, 1);
  for (let i = -4; i <= 4; i++) {
    box(shop, (i + j) % 3 ? amber : blue, i, j * 0.86, -1.6, 0.92, 0.66, 0.73);
    box(shop, cream, i, j * 0.86, -1.22, 0.31, 0.18, 0.02);
    box(shop, ink, i, j * 0.86 + 0.187, -1.22, 0.92, 0.024, 0.01);
  }
}
let pack = group(shop, 0, 0.34, 1.4);
box(pack, amber, 0, 0, 0, 1.12, 0.64, 0.87);
box(pack, cream, 0, 0.01, 0, 0.17, 0.66, 0.89);
box(pack, brass, 0, 0.2, 0, 1.14, 0.026, 0.89);
const desk = group(scene),
  analyst = actor(desk, 0.18, 0, 0, "girl");
box(desk, ink, -0.92, 1.19, 1.76, 1.85, 1.54, 0.1).rotation.y = 0.34;
box(desk, ink, -0.92, 0.43, 1.76, 0.16, 0.8, 0.1);
box(desk, ink, 0, 0.044, 1.28, 1.82, 0.06, 0.57);
for (let i = 0; i < 12; i++)
  for (let j = 0; j < 4; j++)
    box(
      desk,
      0x607585,
      i * 0.14 - 0.78,
      0.095,
      j * 0.124 + 1.09,
      0.123,
      0.043,
      0.106,
    );
const hand = group(shop, 0, 0, 0);
orb(hand, ink, 0.07, 0.26, 0.8, 0.21, 0.23, 0.71);
orb(hand, skin, 0, 0.28, 0, 0.17, 0.14, 0.24);
orb(hand, skin, -0.115, 0.34, -0.04, 0.098, 0.11, 0.16);
const soft = texture((c) => {
  let g = c.createRadialGradient(512, 256, 0, 512, 256, 254);
  g.addColorStop(0, "#110604df");
  g.addColorStop(1, "#11060400");
  c.translate(-512, 0);
  c.scale(2, 1);
  c.fillStyle = g;
  c.fillRect(0, 0, 1024, 512);
});
soft.transparent = true;
soft.depthWrite = false;
function shadow(p, x, y, z, w, h) {
  mesh(p, new T.PlaneGeometry(w, h), soft, x, y, z).rotation.x = -Math.PI / 2;
}
shadow(world, 0, 0.002, 0.2, 4, 3);
shadow(pack, 0, -0.333, 0, 2.46, 1.8);
shadow(suspect, 0, 0.004, 1.84, 2, 1.25);
shadow(suspect, 0.89, 0.006, 2.7, 1, 1.4);
shadow(cop, 0, 0.005, 1.58, 3.74, 3.29);
function view(x, y, z, a, b, c) {
  cam.position.set(x, y, z);
  cam.lookAt(a, b, c);
}
function frame(id, t, d) {
  let u = t / d,
    k = (a, b) =>
      0.5 -
      0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, (u - a) / (b - a))));
  [suspect, cop, shop, desk].forEach(
    (g, i) => (g.visible = i == [0, 0, 1, 2, 2, 1, 1, 3, 1, 2][id]),
  );
  cold.intensity = id == 0 || id == 1 || id == 7 ? 5 : 0;
  if (id < 2) {
    let l = k(0.51, 0.71);
    man.act(t, 0.1 + l * 0.27, l * 0.35);
    phone.position.x = 0.87 + 0.021 * Math.sin(55 * t) * l;
    glow.material.color.setHex(l > 0.1 ? 0x7fffff : 0x10202a);
    if (!id) view(-0.27 + u * 0.4, 2.62, 10.68 - u * 0.56, 0, 1.46, 1);
    else if (u < 0.36) {
      glow.material.color.setHex(0x62ccd1);
      phone.position.x = 0.87 + 0.024 * Math.sin(t * 54);
      view(1.3, 1.5, 4.64, 0.86, 0.08, 2.69);
    } else view(2.1 - u * 0.84, 2.51, 4.42, 0, 2.04, 0);
  }
  if (cop.visible) {
    let l = k(0.04, 0.48);
    cover.rotation.z = id == 2 ? l * 3.12 : id == 8 ? (1 - l) * 3.12 : 3.12;
    det.act(t, 0.39 - 0.31 * k(0.33, 0.65), -0.18 + 0.26 * u, id == 5 ? 1 : 0);
    det.arms[1].rotation.set(-0.09, 0.12 - 0.36 * l, 0);
    det.arms[0].rotation.y = 0.39 - 0.4 * l;
    det.arms[0].rotation.x = -0.81 * Math.sin(l * Math.PI);
    if (id == 2) view(-1.8 + u, 4.2 - u * 1.3, 6.94, 0, 1.24, 0.92);
    if (id == 5) view(-0.68 + u * 0.5, 1.94, 4.65 - u * 0.38, 0, 1.97, 0);
    if (id == 6) view(2.56 - u, 4.43, 4.2, 0, 1.01, 0.83);
    if (id == 8) view(0.3, 6.9, 2.45, 0, 0, 1.44);
  }
  if (shop.visible) {
    hand.visible = clerk.a.visible = id != 4;
    hand.position.set(
      0.19,
      0.04,
      4.4 - 1.85 * k(0.08, 0.48) + 0.52 * k(0.48, 0.79),
    );
    pack.visible = id != 4;
    pack.position.z = 1.46 + k(0.22, 0.79) * 0.87;
    clerk.act(t, 0.35 - 0.34 * k(0.52, 0.79), 0.3);
    clerk.arms[1].rotation.x = -0.16 * Math.sin(u * 3.14);
    view(
      -1.23 + 1.72 * u,
      2.54,
      7.7 - u * 1.24,
      -0.23,
      id == 9 ? 0.97 : 1.29,
      1.15,
    );
  }
  if (id == 7) {
    analyst.act(t, 0.14 + 0.15 * Math.sin(t * 2), -0.53);
    analyst.arms.forEach(
      (a, i) => (a.rotation.x = 0.028 * Math.sin(18 * t + i * 3)),
    );
    view(2.32 - 1.69 * u, 2.23, 5.55 + u * 0.86, 0, 1.65, 0.26);
  }
  renderer.render(scene, cam);
  return renderer.domElement.toDataURL("image/jpeg", 0.956).split(",")[1];
}
