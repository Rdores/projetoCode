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
  sin,
  cos,
  cl,
  phone,
  ink,
  red,
  yellow,
  milk,
} from "./kit.mjs";
const [m, f] = await Promise.all(
  ["lucas", "clara"].map((n) =>
    new T.GLTFLoader().loadAsync("assets/" + n + ".glb"),
  ),
);
const skins = ["b96946", "f2ab75", "995236", "cb8259", "8c4a38", "f4be87"],
  colors = [
    "c43a32",
    "e89625",
    "3487c6",
    "198766",
    "903e67",
    "2d4264",
    "e8744e",
    "7259ad",
  ];
function tailor(mesh, woman, skin, shirt, pants) {
  let geo = mesh.geometry.clone(),
    a = geo.attributes.position,
    colors = [];
  for (let i = 0; i < a.count; i++) {
    let x = Math.abs(a.getX(i)),
      y = a.getY(i),
      k = woman ? 0.96 : 1,
      arm = x > (woman ? 0.236 : 0.282) && y > 1.277;
    let c = arm
      ? x > (woman ? 0.56 : 0.61)
        ? skin
        : shirt
      : y > 1.516 * k && x < 0.109
        ? skin
        : y > 1.024 * k
          ? shirt
          : y > 0.145
            ? pants
            : "222433";
    colors.push(...mat(c).color.toArray());
  } // The hem follows a constant plane instead of triangular bone-weight patches.
  for (let i = 0; i < a.count; i++) {
    let y = a.getY(i),
      hem = 1.024 * (woman ? 0.96 : 1);
    if (Math.abs(y - hem) < 0.055) a.setY(i, hem + 0.19 * (y - hem));
  }
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  mesh.geometry = geo;
  mesh.material = new T.MeshLambertMaterial({
    vertexColors: true,
    flatShading: true,
  });
  mesh.frustumCulled = false;
}
const wp = (o) => o.getWorldPosition(V()),
  wq = (o) => o.getWorldQuaternion(new T.Quaternion());
function point(b, v) {
  let q = wq(b),
    u = V(0, 1, 0).applyQuaternion(q);
  b.quaternion
    .copy(wq(b.parent).invert())
    .multiply(new T.Quaternion().setFromUnitVectors(u, v.normalize()))
    .multiply(q);
  b.updateMatrixWorld(true);
}
function bend(a, b, c, to, pole) {
  let start = wp(a),
    v = to.clone().sub(start),
    d = v.length(),
    l = wp(b).distanceTo(start),
    j = wp(c).distanceTo(wp(b));
  v.normalize();
  let h = Math.min(l, (d * d + l * l - j * j) / (2 * Math.max(d, 0.01)));
  pole.addScaledVector(v, -v.dot(pole)).normalize();
  point(
    a,
    v
      .multiplyScalar(h)
      .addScaledVector(pole, Math.sqrt(Math.max(0, l * l - h * h))),
  );
  point(b, to.clone().sub(wp(b)));
}
export function actor(g, id, woman = false, bad = false) {
  let src = woman ? f : m,
    root = group(g),
    rig = add(root, T.cloneSkinned(src.scene)),
    bones = {},
    base = [],
    skin = bad
      ? "ac987b"
      : id === 0
        ? "c68058"
        : id === 1
          ? "efad78"
          : skins[id % 6],
    shirt = bad ? "68454c" : id === 2 ? "b8d7e1" : colors[id % 8],
    hair = id === 2 ? "655f60" : id % 3 ? "452425" : "201d2a";
  let scale = woman ? 0.945 : id === 0 ? 0.99 : 1 - 0.025 * (id % 4);
  rig.scale.setScalar(scale);
  rig.traverse((n) => {
    if (n.isSkinnedMesh) {
      if (/superhero/i.test(n.name))
        tailor(
          n,
          woman,
          skin,
          shirt,
          id === 1 ? "284569" : id % 3 ? "2f3346" : "192d40",
        );
      else n.visible = false;
    }
    if (n.isBone) {
      bones[n.name] = n;
      base.push([n, n.position.clone(), n.quaternion.clone()]);
    }
  });
  let head = bones.Head;
  let face = group(head, 0, woman ? 0.007 : 0, woman ? -0.009 : 0);
  let mouth = oval(face, "4c1821", 0, 0.035, 0.103, 0.024, 0.004, 0.006),
    teeth = oval(face, "fff1d4", 0, 0.039, 0.108, 0.018, 0.002, 0.004);
  let eyes = [],
    brows = [];
  for (let side of [-1, 1]) {
    let eye = group(face, side * 0.039, 0.098, 0.091);
    eye.rotation.y = side * 0.27;
    oval(eye, "fff5eb", 0, 0, 0, 0.019, 0.009, 0.006);
    oval(eye, bad ? "852d19" : "271f27", 0, 0, 0.005, 0.008, 0.009, 0.005);
    oval(eye, "!fffedb", -0.002, 0.003, 0.009, 0.002, 0.002, 0.002);
    eyes.push(eye);
    let brow = oval(
      face,
      hair,
      side * 0.039,
      0.118,
      0.091,
      0.027,
      0.005,
      0.006,
    );
    brow.rotation.y = side * 0.22;
    brows.push(brow);
    if (id == 2) {
      box(face, ink, side * 0.038, 0.109, 0.115, 0.067, 0.006, 0.009);
      box(face, ink, side * 0.038, 0.081, 0.115, 0.064, 0.004, 0.009);
      box(face, ink, side * 0.07, 0.095, 0.115, 0.005, 0.032, 0.009);
    }
    if (woman) {
      oval(face, hair, side * 0.092, 0.029, -0.05, 0.041, 0.19, 0.089);
      oval(face, yellow, side * 0.092, 0.05, 0.04, 0.009, 0.016, 0.009);
    }
  }
  oval(face, hair, 0, 0.15, -0.026, 0.114, 0.094, 0.134);
  oval(face, hair, 0, 0.088, -0.062, 0.11, 0.121, 0.084);
  for (let i = -2; i <= 2; i++) {
    let lock = gem(
      face,
      hair,
      i * 0.034,
      0.178 + sin(i + id) * 0.012,
      0.055,
      0.06,
      0.055 + 0.01 * (id % 3),
      0.071,
    );
    lock.rotation.z = 0.42;
  }
  if (woman) oval(face, hair, 0, -0.027, -0.118, 0.1, 0.231, 0.074);
  if (id === 0) {
    let hood = oval(
      bones.spine_03,
      "97252d",
      0,
      0.14,
      -0.115,
      0.184,
      0.105,
      0.095,
    );
    hood.rotation.x = 0.35;
    for (let a of [-1, 1])
      rod(
        bones.spine_03,
        milk,
        [a * 0.06, 0.16, 0.078],
        [a * 0.04, 0.027, 0.119],
        0.005,
      );
  }
  if (id === 2) box(bones.spine_03, ink, 0, 0.046, 0.117, 0.038, 0.181, 0.017);
  if (id === 1) {
    oval(bones.spine_03, "c66a20", 0, 0.16, 0, 0.119, 0.042, 0.105);
    oval(face, hair, 0, 0.228, -0.091, 0.09, 0.085, 0.092);
  }
  let shadow = shade(g, 0, 0, 0, 1.1, 0.75),
    mixer = new T.AnimationMixer(rig),
    act = mixer.clipAction(src.animations.find((a) => a.name == "Sprint_Loop"));
  act.play();
  let feet = ["l", "r"].map((side) => {
    let foot = bones["foot_" + side];
    return [foot, wq(foot), wp(foot).y - wp(root).y + 0.009];
  });
  let prop = id <= 1 ? phone(g) : null;
  function pose(t, x, y, z, yaw, o = {}) {
    root.visible = shadow.visible = true;
    let {
      run = 0,
      cycle = 0,
      sit = 0,
      look = 0,
      nod = 0,
      talk = 0,
      lean = 0,
      reach = 0,
      gesture = 0,
    } = o;
    for (let [n, p, q] of base) {
      n.position.copy(p);
      n.quaternion.copy(q);
    }
    root.position.set(x, y, z);
    root.rotation.y = yaw;
    shadow.position.set(x, y + 0.016, z);
    let breath = sin(t * (t > 67 ? 5 : 2.6) + id * 3);
    rig.position.y =
      -sit * 0.46 -
      0.014 +
      0.007 * breath -
      0.067 * run -
      (o.stairs ? 0.117 : 0);
    act.weight = run;
    mixer.setTime(0.492);
    mixer.setTime((((cycle % 1) + 1) % 1) * act.getClip().duration);
    if (!run)
      for (let [n, p, q] of base) {
        n.position.copy(p);
        n.quaternion.copy(q);
      }
    bones.spine_03.rotateX(0.018 * breath + lean);
    head.rotateY(look + 0.039 * sin(t * 2 + id));
    head.rotateX(nod + 0.025 * breath);
    let blink = Math.abs(((t + id * 0.7) % 3.47) - 1.7);
    eyes.forEach((e, i) => {
      e.children[1].position.x = 0.003 * Math.sin(t * 2.17 + id);
      e.children[2].position.x = e.children[1].position.x - 0.002;
      e.scale.y = cl(blink * 18) + 0.02;
      brows[i].rotation.z =
        (i ? 1 : -1) * (o.smile ? -0.13 : 0.22) + talk * 0.07;
      brows[i].position.y = 0.118 + 0.007 * talk;
    });
    mouth.scale.y = 0.003 + 0.012 * talk;
    mouth.scale.x = 0.019 + 0.009 * (o.smile || 0) + 0.005 * talk;
    teeth.visible = talk > 0.18;
    root.updateMatrixWorld(true);
    let local = (x, y, z) => root.localToWorld(V(x, y, z));
    for (let i = 0; i < 2; i++) {
      let side = i ? "r" : "l",
        k = i ? -1 : 1;
      let [foot, q, h] = feet[i],
        u = bones["upperarm_" + side],
        a = bones["lowerarm_" + side],
        hand = bones["hand_" + side];
      let target = o.hands?.[i];
      if (run < 0.95 || target) {
        let wave = sin(2 * pi * cycle) * k * run;
        let end =
          target ||
          local(
            k * (woman ? 0.205 : 0.25),
            (0.96 +
              0.16 * run +
              reach * 0.35 +
              (!i ? gesture * 0.44 : 0) -
              sit * 0.13) *
              scale,
            0.025 +
              sit * 0.34 +
              reach * 0.41 +
              (!i ? gesture * 0.37 : 0) +
              wave * 0.34,
          );
        bend(u, a, hand, end, local(k * 0.33, 0.89, -0.24).sub(wp(u)));
        if (!target) point(hand, wp(hand).sub(wp(a)));
        else
          point(
            hand,
            o.phone && i == 0
              ? V(0.01, 0.119, -0.067)
              : target.clone().sub(wp(a)),
          );
      }
      let toe = o.feet?.[i] || local(k * 0.105, h, 0.35 * sit - 0.055);
      bend(
        bones["thigh_" + side],
        bones["calf_" + side],
        foot,
        toe,
        V(sin(yaw), 0, cos(yaw)),
      );
      foot.quaternion
        .copy(wq(foot.parent).invert())
        .multiply(root.quaternion)
        .multiply(q);
    }
    if (prop) {
      prop.visible = !!o.phone;
      if (prop.visible) {
        prop.screen(o.phone);
        prop.position.copy(wp(bones.hand_l)).add(V(...o.offset));
        prop.rotation.set(...o.rot, "YXZ");
      }
    }
  }
  return {
    pose,
    root,
    bones,
    rig,
    prop,
    shadow,
    feet,
    hide() {
      root.visible = shadow.visible = false;
      if (prop) prop.visible = false;
    },
  };
}
