import * as THREE from './assets/runtime/three.module.js';
import { createSvgBillboard } from './svg-billboard.mjs';
import { svg } from './assets/runtime/project-data.mjs';

const pivots = {
  hipL:[128,332], kneeL:[131,393], footL:[131,444],
  hipR:[190,332], kneeR:[189,393], footR:[189,444],
  armL:[103,221], elbowL:[79,281], handL:[77,326],
  armR:[216,220], elbowR:[238,282], handR:[249,325],
  head:[154,200], eyeL:[132,129], eyeR:[183,129],
  browL:[131,112], browR:[185,111], mouth:[159,166],
};
const materials=new Map();
const sphere=new THREE.SphereGeometry(1,16,12);
const cube=new THREE.BoxGeometry(1,1,1);
function mesh(parent,color,geo,x,y,z,w,h,d) {
  if(!materials.has(color)) materials.set(color,new THREE.MeshLambertMaterial({color}));
  const object=new THREE.Mesh(geo,materials.get(color));
  object.position.set(x,y,z); object.scale.set(w,h,d); parent.add(object); return object;
}
const box=(p,c,x,y,z,w,h,d)=>mesh(p,c,cube,x,y,z,w,h,d);
const ball=(p,c,x,y,z,w,h,d)=>mesh(p,c,sphere,x,y,z,w,h,d);
export function makeWorld(canvas) {
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
  renderer.setSize(720,1280,false);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene();
  scene.background=new THREE.Color('#9ae0e1');
  scene.fog=new THREE.Fog('#9ae0e1',20,49);
  scene.add(new THREE.HemisphereLight('#fff4cb','#6b9290',2.1));
  const sun=new THREE.DirectionalLight('#fff5d9',2.2); sun.position.set(-4,9,7); scene.add(sun);
  box(scene,'#e3bd84',0,-.15,0,70,.24,25);
  box(scene,'#82b9b1',0,-.022,1.2,70,.02,4.9);
  box(scene,'#f8dc9e',0,-.008,4.2,70,.02,1.1);
  for(let i=0;i<15;i++) {
    const x=-32+i*5.3, z=-8-(i%3)*2.1, height=3.3+(i*7%5)*.72;
    box(scene,i%3?'#edd3a4':'#eeab83',x,height/2-.03,z,3.1,height,2.5);
    box(scene,i%3?'#df986b':'#5eaaa3',x,height+.08,z,.9,.34,2.75);
    for(let row=0;row<3;row++) for(let col=-1;col<=1;col++)
      box(scene,'#4d8389',x+col*.89,1.1+row*.87,z+1.28,.42,.5,.04);
  }
  // A tangible obstacle with sides, mortar, raised brick pattern, and a contact shadow.
  const wall=new THREE.Group(); scene.add(wall); wall.position.set(1.65,0,0);
  box(wall,'#284b5c',0,1.77,0,.84,3.7,3.0);
  box(wall,'#db775c',-.03,1.77,1.54,.93,3.58,.11);
  box(wall,'#f2ab78',-.03,3.55,0,1.12,.23,3.25);
  box(wall,'#415b60',-.03,.15,1.67,1.2,.3,.5);
  for(let row=0;row<11;row++) for(let col=0;col<2;col++) {
    const shift=row%2?.14:-.14;
    box(wall,row%3?'#ed9c72':'#f1ae7b',-.32+col*.52+shift,.38+row*.3,1.608,.45,.255,.025);
  }
  ball(scene,'#679c91',1.6,.012,1.38,1,.012,.34);
  const runner=createSvgBillboard(svg,pivots,{height:2.13,sole:467,paddingX:112,resolution:1.3});
  runner.actor.position.set(-1.3,0,1.75); scene.add(runner.actor);
  ball(scene,'#60968d',-1.3,-.006,1.75,.39,.01,.19);
  const camera=new THREE.PerspectiveCamera(35,720/1280,.1,85);
  return {
    scene,camera,runner,wall,
    paint(x,z,y,cam=[0,2.45,10],target=[0,1.53,0]) {
      runner.actor.position.set(x,y,z);
      camera.position.set(cam[0],cam[1],cam[2]+4); camera.lookAt(...target); camera.updateMatrixWorld();
      runner.drawFacing(camera); renderer.render(scene,camera);
    },
  };
}
