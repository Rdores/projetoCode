import * as THREE from './assets/runtime/vendor/three.module.min.js';

const point = (x, y, z) => new THREE.Vector3(x, y, z);
const matte = (color, roughness = 0.64, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });
const light = (color) => new THREE.MeshBasicMaterial({ color });

function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(x, y, z);
  parent.add(object);
  return object;
}

function slab(parent, w, h, d, r, material, x, y, z, bevel = 0.035) {
  const shape = new THREE.Shape();
  const a = w / 2;
  const b = h / 2;
  shape.moveTo(-a + r, -b);
  shape.lineTo(a - r, -b); shape.quadraticCurveTo(a, -b, a, -b + r);
  shape.lineTo(a, b - r); shape.quadraticCurveTo(a, b, a - r, b);
  shape.lineTo(-a + r, b); shape.quadraticCurveTo(-a, b, -a, b - r);
  shape.lineTo(-a, -b + r); shape.quadraticCurveTo(-a, -b, -a + r, -b);
  return mesh(parent, new THREE.ExtrudeGeometry(shape, {
    depth: d, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 10
  }), material, x, y, z);
}

function decal(parent, w, h, x, y, z, paint, resolution = 128) {
  const canvas = Object.assign(document.createElement('canvas'), { width: resolution, height: resolution });
  const ctx = canvas.getContext('2d');
  ctx.scale(resolution / 128, resolution / 128);
  paint(ctx);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return mesh(parent, new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }), x, y, z);
}

function phoneModel(parent) {
  const body = new THREE.Group();
  parent.add(body);
  const shell = matte(0x192d50, 0.38);
  const chamfer = matte(0x5e759c, 0.32, 0.18);
  const face = matte(0x304a73, 0.42);
  const inset = matte(0x101d32);
  const keys = matte(0xcad4e1, 0.52, 0.16);
  const lcd = light(0xb5ce76);
  const hull = new THREE.Shape();
  hull.moveTo(-0.52, -1.81);
  hull.quadraticCurveTo(-0.79, -1.75, -0.79, -1.46);
  hull.bezierCurveTo(-0.76, -0.57, -0.83, 0.81, -0.84, 1.41);
  hull.quadraticCurveTo(-0.85, 1.88, -0.46, 1.95);
  hull.quadraticCurveTo(0, 2.01, 0.46, 1.95);
  hull.quadraticCurveTo(0.85, 1.88, 0.84, 1.41);
  hull.bezierCurveTo(0.83, 0.81, 0.76, -0.57, 0.79, -1.46);
  hull.quadraticCurveTo(0.79, -1.75, 0.52, -1.81);
  hull.quadraticCurveTo(0, -1.90, -0.52, -1.81);

  const molding = (depth, bevel, material, z, scale = 1) => {
    const edge = mesh(body, new THREE.ExtrudeGeometry(hull, {
      depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 18
    }), material, 0, 0, z);
    edge.scale.set(scale, scale, 1);
  };
  molding(0.44, 0.11, shell, -0.35);
  molding(0.085, 0.07, chamfer, 0.115, 0.98);
  molding(0.067, 0.07, face, 0.222, 0.925);

  slab(body, 0.52, 0.064, 0.017, 0.03, inset, 0, 1.65, 0.356, 0.005);
  slab(body, 1.25, 0.90, 0.036, 0.17, inset, 0, 0.79, 0.357);
  slab(body, 1.06, 0.63, 0.022, 0.055, lcd, 0, 0.79, 0.422, 0.013);
  decal(body, 1.04, 0.62, 0, 0.79, 0.458, (ctx) => {
    ctx.fillStyle = '#324523';
    ctx.font = 'bold 27px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('NOKIA', 64, 83);
    ctx.fillRect(95, 13, 19, 10);
    ctx.fillRect(115, 16, 3, 4);
    for (let n = 0; n < 4; n++) ctx.fillRect(12 + n * 6, 24 - n * 3, 4, 4 + n * 3);
  }, 256);

  slab(body, 0.64, 0.15, 0.033, 0.071, keys, 0, 0.075, 0.362, 0.026);
  slab(body, 0.27, 0.13, 0.033, 0.06, keys, -0.50, -0.085, 0.351, 0.022);
  slab(body, 0.27, 0.13, 0.033, 0.06, keys, 0.50, -0.085, 0.351, 0.022);
  for (const [index, key] of [...'123456789*0#'].entries()) {
    const column = index % 3 - 1;
    const x = column * 0.455;
    const y = -0.30 - Math.floor(index / 3) * 0.30 - Math.abs(column) * 0.05;
    slab(body, 0.325, 0.17, 0.044, 0.078, keys, x, y, 0.344, 0.024).rotation.z = column * 0.15;
    decal(body, 0.23, 0.15, x, y, 0.416, (ctx) => {
      ctx.font = 'bold 76px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#182747';
      ctx.fillText(key, 64, 91);
    });
  }
  return body;
}

function shadow(parent, w, h, x, z, opacity) {
  const canvas = Object.assign(document.createElement('canvas'), { width: 128, height: 128 });
  const ctx = canvas.getContext('2d');
  const fade = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, `rgba(51,43,91,${opacity})`);
  fade.addColorStop(1, 'rgba(51,43,91,0)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 128, 128);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  mesh(parent, new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }), x, -2.65, z).rotation.x = -Math.PI / 2;
}

function modules(scene) {
  const graphite = matte(0x3d3972, 0.45);
  const porcelain = matte(0xbbb4ec, 0.42, 0.14);
  const emitter = light(0x6829ec);
  const pins = matte(0xe4d7ff, 0.48, 0.25);

  const rack = new THREE.Group();
  rack.position.set(-3.95, -0.23, -1.08);
  rack.rotation.y = 0.22;
  scene.add(rack);
  for (let n = 0; n < 4; n++) {
    const y = n * 0.32 - 0.40;
    slab(rack, 1.58, 0.235, 0.68, 0.06, n % 2 ? graphite : porcelain, 0, y, 0);
    for (let dot = 0; dot < 3; dot++) {
      mesh(rack, new THREE.SphereGeometry(0.023, 10, 6), emitter, -0.53 + dot * 0.10, y, 0.724);
    }
    slab(rack, 0.49, 0.035, 0.01, 0.014, n % 2 ? porcelain : graphite, 0.31, y, 0.72, 0.002);
  }

  const core = new THREE.Group();
  core.position.set(3.35, 0.85, -1.18);
  core.rotation.set(0.12, -0.23, Math.PI / 4);
  scene.add(core);
  slab(core, 1.22, 1.22, 0.42, 0.13, graphite, 0, 0, 0);
  slab(core, 1.04, 1.04, 0.08, 0.10, porcelain, 0, 0, 0.47);
  slab(core, 0.78, 0.78, 0.043, 0.07, graphite, 0, 0, 0.58);
  for (let n = 0; n < 4; n++) {
    const run = n * 0.16 - 0.24;
    for (const side of [-1, 1]) {
      mesh(core, new THREE.BoxGeometry(0.15, 0.065, 0.055), pins, 0.675 * side, run, 0.15);
      mesh(core, new THREE.BoxGeometry(0.065, 0.15, 0.055), pins, run, 0.675 * side, 0.15);
    }
  }
  const crystal = mesh(core, new THREE.OctahedronGeometry(0.28), emitter, 0, 0, 0.74);
  const memory = new THREE.Group();
  memory.position.set(3.62, -1.24, 0.25);
  memory.rotation.set(-0.17, -0.24, -0.12);
  scene.add(memory);
  slab(memory, 1.23, 0.53, 0.36, 0.10, graphite, 0, 0, 0);
  for (let n = 0; n < 3; n++) {
    slab(memory, 0.23, 0.29, 0.045, 0.038, porcelain, -0.34 + n * 0.34, 0, 0.4);
  }
  return { crystal };
}

export function makeWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(1280, 720, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xffffff);
  scene.fog = new THREE.Fog(0xffffff, 36, 95);
  const camera = new THREE.PerspectiveCamera(34, 1280 / 720, 0.1, 350);
  scene.add(new THREE.HemisphereLight(0xcfdbff, 0xffddbd, 2.15));
  for (const [color, power, position] of [
    [0xfff0db, 2.75, [-4, 7, 5]], [0x9995ff, 2.9, [4, 1, -4]], [0xf1f5ff, 0.9, [5, -3, 6]]
  ]) {
    const source = new THREE.DirectionalLight(color, power);
    source.position.set(...position);
    scene.add(source);
  }
  const phone = phoneModel(scene);
  const { crystal } = modules(scene);
  shadow(scene, 4.4, 3.7, 0, 0, 0.27);
  shadow(scene, 3.1, 3.2, -3.75, -1, 0.19);
  shadow(scene, 3.8, 3.5, 3.5, -0.1, 0.20);

  const routes = [
    [[-0.38, -1.46, -0.17], [-1.36, -2.15, 0.18], [-2.55, -1.65, 0.56], [-3.46, -0.53, -0.54]],
    [[0.23, -1.56, -0.12], [1.62, -1.94, 0.19], [2.43, -0.34, -0.65], [3.03, 0.55, -0.87]],
    [[0.52, -1.29, -0.17], [1.54, -1.44, 0.38], [2.55, -1.86, 0.79], [3.55, -1.48, 0.56]]
  ];
  const sheath = matte(0x5845ad, 0.38);
  const halo = new THREE.MeshBasicMaterial({
    color: 0xb58bff, transparent: true, opacity: 0.19, depthWrite: false
  });
  const spark = light(0x6829f0);
  const hot = light(0xfff4ff);
  const bead = new THREE.SphereGeometry(0.067, 12, 8);
  const paths = routes.map((route) => {
    const path = new THREE.CatmullRomCurve3(route.map((xyz) => point(...xyz)));
    mesh(scene, new THREE.TubeGeometry(path, 56, 0.018, 8, false), sheath);
    mesh(scene, new THREE.TubeGeometry(path, 56, 0.045, 8, false), halo);
    const pulses = Array.from({ length: 2 }, () => {
      const pulse = mesh(scene, bead, spark);
      mesh(pulse, bead, hot, 0, 0, 0.053).scale.setScalar(0.65);
      return pulse;
    });
    return { path, pulses };
  });

  return (shot) => {
    camera.position.set(shot.x, shot.y, shot.z);
    camera.lookAt(0, shot.aim, 0);
    phone.rotation.set(-0.06, shot.turn, -0.115);
    crystal.rotation.y = shot.time * 1.3;
    paths.forEach(({ path, pulses }, index) => {
      pulses.forEach((pulse, lane) => {
        const phase = (shot.time - 3.58) * 1.2 - index * 0.075 - lane * 0.43;
        const progress = phase % 1;
        pulse.visible = phase >= 0;
        if (pulse.visible) pulse.position.copy(path.getPointAt(progress));
      });
    });
    renderer.render(scene, camera);
  };
}
