import * as THREE from './assets/runtime/three.module.js';
import source from './assets/runtime/character.mjs';
import { createSvgBillboard } from './svg-billboard.mjs';

const canvas = document.querySelector('#stage-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
const scene = new THREE.Scene();
scene.background = new THREE.Color('#c7d9d8');
const camera = new THREE.PerspectiveCamera(37, canvas.width / canvas.height, 0.1, 40);
camera.position.set(1.65, 2.15, 6.7);

function box(color, size, position) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshLambertMaterial({ color }));
  mesh.position.set(...position);
  scene.add(mesh);
  return mesh;
}

box('#dec8a8', [14, 0.15, 15], [0, -0.075, 0]);
box('#97bbb8', [9, 5.8, 0.16], [1.66, 2.9, -3.8]);
box('#749e9b', [0.16, 5.8, 12], [-2.76, 2.9, 2.2]);
box('#e0e2cb', [9, 0.16, 0.12], [1.66, 0.08, -3.64]);
box('#e0e2cb', [0.12, 0.16, 12], [-2.63, 0.08, 2.2]);

// Recessed-looking editorial insets on both faces, and a low plinth at depth.
box('#7aa5a3', [0.54, 2.37, 0.08], [-2.24, 2.05, -3.65]);
box('#c6d6ca', [0.54, 2.37, 0.08], [-1.61, 2.05, -3.65]);
box('#afc9be', [0.08, 2.37, 1.15], [-2.63, 2.05, -2.63]);
box('#678e8a', [0.82, 0.36, 0.67], [1.22, 0.18, -2.69]);
box('#e2c391', [0.91, 0.10, 0.75], [1.22, 0.41, -2.69]);
for (const x of [-3, -1.7, 1.7, 3]) {
  box('#ceb494', [0.016, 0.002, 10.5], [x, 0.001, 1.7]);
}

scene.add(new THREE.HemisphereLight('#fff5db', '#b5c7c7', 1.75));
const key = new THREE.DirectionalLight('#fff1d5', 1.5);
key.position.set(3, 7, 4);
scene.add(key);

const shadow = new THREE.Mesh(
  new THREE.PlaneGeometry(1.25, 0.70),
  new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: `varying vec2 point;
      void main() { point = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec2 point;
      void main() { gl_FragColor = vec4(0.28, 0.22, 0.15, 0.25 * (1.0 - smoothstep(0.0, 1.0, length(point)))); }`,
  }),
);
shadow.rotation.x = -Math.PI / 2;
shadow.position.set(0, 0.007, 0.02);
scene.add(shadow);

const { actor, joints, drawFacing } = createSvgBillboard(source, {
  upperArmL: [155, 399], upperArmR: [357, 399],
  forearmL: [130, 481], forearmR: [382, 481],
  thighL: [218, 570], thighR: [294, 570],
  shinL: [218, 683], shinR: [294, 683],
}, { height: 2.65, sole: 829, paddingX: 104 });
scene.add(actor);

function paint() {
  camera.lookAt(-0.15, 1.30, -0.25);
  drawFacing(camera);
  renderer.render(scene, camera);
}

const timeline = gsap.timeline({ paused: true, onUpdate: paint });
timeline.to(camera.position, { x: 0.45, y: 2.00, z: 6.9, duration: 5, ease: 'sine.inOut' }, 0);
timeline.to(joints, {
  upperArmL: 30, forearmL: 18, upperArmR: -11, forearmR: -8,
  thighL: 13, shinL: 8, duration: 0.95, ease: 'sine.inOut',
}, 0.35);
timeline.to(joints, {
  upperArmL: 12, forearmL: 7, thighL: 0, shinL: 0,
  duration: 0.85, ease: 'sine.inOut',
}, 1.48);
timeline.to(joints, {
  upperArmR: -29, forearmR: -19, thighR: -14, shinR: -7,
  duration: 0.95, ease: 'sine.inOut',
}, 2.45);
timeline.to(joints, {
  upperArmL: 0, forearmL: 0, upperArmR: 0, forearmR: 0,
  thighR: 0, shinR: 0, duration: 0.95, ease: 'sine.inOut',
}, 3.60);
paint();
window.__timelines ??= {};
window.__timelines.worldstage = timeline;
