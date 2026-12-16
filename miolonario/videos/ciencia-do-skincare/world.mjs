import * as THREE from './assets/runtime/three.module.js';
import { createSvgBillboard } from './svg-billboard.mjs';
import { svg } from './assets/runtime/project-data.mjs';

const pivot = {
  hipL:[130,329],kneeL:[130,392],footL:[132,446],
  hipR:[189,329],kneeR:[189,392],footR:[193,447],
  armL:[102,222],elbowL:[78,281],handL:[77,325],
  armR:[218,222],elbowR:[241,281],handR:[250,325],
  head:[159,202],eyeL:[132,131],eyeR:[185,131],
  browL:[131,113],browR:[186,113],mouth:[160,170],
};
const ballGeo = new THREE.SphereGeometry(1,16,12);
const boxGeo = new THREE.BoxGeometry(1,1,1);
const mats = new Map();
function mesh(g,color,geo,x,y,z,w,h,d,material='lambert'){
  const key=color+material;
  if(!mats.has(key)) mats.set(key,material==='basic'
    ? new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide})
    : new THREE.MeshLambertMaterial({color,side:THREE.DoubleSide}));
  const obj=new THREE.Mesh(geo,mats.get(key));
  obj.position.set(x,y,z); obj.scale.set(w,h,d); g.add(obj); return obj;
}
const cube=(g,c,x,y,z,w,h,d)=>mesh(g,c,boxGeo,x,y,z,w,h,d);
const ball=(g,c,x,y,z,w,h,d)=>mesh(g,c,ballGeo,x,y,z,w,h,d);
function light(scene,sky){
  scene.background=new THREE.Color(sky);
  scene.fog=new THREE.Fog(sky,13,32);
  scene.add(new THREE.HemisphereLight('#fff8e3','#a1c9c5',2.1));
  const key=new THREE.DirectionalLight('#fff3d4',2.1);
  key.position.set(-4,8,5);scene.add(key);
}
function plant(scene,x,z,s=1){
  const p=new THREE.Group();p.position.set(x,0,z);p.scale.setScalar(s);scene.add(p);
  cube(p,'#d6a175',0,.3,0,.65,.55,.65);
  cube(p,'#e5b98d',0,.59,0,.76,.12,.75);
  for(let i=0;i<9;i++){
    const a=i*2.399;
    const stem=ball(p,i%3?'#509a77':'#72ae7d',Math.cos(a)*.38,1.15+i*.12,Math.sin(a)*.26,.19,.48,.12);
    stem.rotation.z=Math.cos(a)*.34;
  }
}
function bathroom(){
  const s=new THREE.Scene(); light(s,'#d9f2ed');
  cube(s,'#e6e3d0',0,1,-2.3,12,8,.12);
  cube(s,'#f6e8d7',-3,1,0,.15,8,13);
  cube(s,'#d8eae4',0,-.12,0,12,.2,13);
  for(let i=0;i<9;i++) cube(s,'#a2cec5',-4+i,-.005,-.2,.012,.01,8);
  // Light wall with a true inset mirror plane, frame and room-depth reflection colour.
  cube(s,'#385c69',-.25,2.3,-2.14,2.9,3.0,.09);
  cube(s,'#9bd5d3',-.25,2.3,-2.07,2.67,2.77,.03);
  cube(s,'#e7f7eb',-.93,2.8,-2.025,.1,1.48,.012);
  cube(s,'#4a8490',-.25,1.08,-1.43,3.4,.10,1.5);
  cube(s,'#fff8e9',-.25,.91,-1.43,3.35,.25,1.45);
  ball(s,'#cee6df',-.25,1.11,-1.02,.64,.07,.37);
  ball(s,'#f8f5ea',-.25,1.10,-1.02,.48,.042,.26);
  const faucet=cube(s,'#448592',-.25,1.28,-1.59,.10,.33,.10);
  cube(s,'#448592',-.25,1.45,-1.39,.44,.075,.08);
  cube(s,'#80c7bc',1.05,1.24,-1.54,.25,.31,.2);
  cube(s,'#f6f7e9',1.05,1.44,-1.54,.21,.09,.19);
  cube(s,'#e5bc81',2.5,.43,-2,.86,.7,.81);
  plant(s,2.5,-2,.76);
  cube(s,'#fff8e5',2.67,3.2,-2.21,1.38,1.57,.05);
  cube(s,'#a5dbd7',2.67,3.2,-2.17,1.15,1.35,.02);
  return s;
}
function tree(scene,x,z,size=1){
  const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(size);scene.add(g);
  cube(g,'#996e53',0,1.1,0,.19,2.2,.19);
  for(let i=0;i<5;i++) ball(g,i%2?'#58a879':'#79c38a',Math.cos(i*2.4)*.42,2.45+(i%3)*.25,Math.sin(i*1.5)*.4,.68,.63,.55);
}
function street(){
  const s=new THREE.Scene();light(s,'#bceaf2');
  cube(s,'#d2dfcf',0,-.13,0,36,.26,35);
  cube(s,'#f5e4c8',0,-.01,0,2.65,.08,28);
  cube(s,'#9ed6d1',-3.2,1.6,-7,3.3,3.35,1.2);
  cube(s,'#f2d9ab',2.9,1.5,-8,3,3.15,1.2);
  for(const x of [-3.5,3.5])for(const z of [-6,-2,2,6])tree(s,x,z,.75+(z+6)*.02);
  cube(s,'#f4edda',-3.1,2.5,-6.35,1.2,1.1,.06);
  cube(s,'#83c7cb',-3.1,2.5,-6.30,1,1,.02);
  return s;
}
export function makeWorld(canvas){
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
  renderer.setSize(720,1280,false);
  renderer.setPixelRatio(1);
  const camera=new THREE.PerspectiveCamera(36,720/1280,.1,80);
  const sets={bath:bathroom(),street:street()};
  const rig=createSvgBillboard(svg,pivot,{height:2.16,sole:467,paddingX:115,resolution:1.35});
  const contact=ball(sets.bath,'#719e99',0,.009,.2,.58,.015,.32);
  const contactStreet=ball(sets.street,'#8caaa5',0,.009,.3,.53,.014,.30);
  return {
    rig,camera,
    paint(kind,t,pose='neutral'){
      const s=sets[kind];
      sets.bath.remove(rig.actor);sets.street.remove(rig.actor);s.add(rig.actor);
      rig.actor.visible=true;
      rig.actor.position.set(kind==='bath'?.10:Math.sin(t*.8)*.12,0,kind==='bath'?.32:.30);
      rig.actor.scale.setScalar(kind==='bath'?1:1.02);
      contact.visible=kind==='bath';contactStreet.visible=kind==='street';
      Object.keys(rig.joints).forEach(k=>rig.joints[k]=0);
      const q=rig.joints;
      if(pose==='wash'){q.head=10;q.armL=-39;q.elbowL=-34;q.armR=39;q.elbowR=34;q.handR=-7;q.handL=7;}
      if(pose==='apply'){q.armL=-50;q.elbowL=-39;q.handL=13;q.armR=36;q.elbowR=29;q.browL=-6;q.browR=-6;}
      if(pose==='think'){q.head=-7;q.armR=31;q.elbowR=-62;q.browL=-10;q.browR=11;q.mouth=-7;}
      if(pose==='walk'){
        const p=Math.sin(t*5);
        q.hipL=p*13;q.hipR=-p*13;q.kneeL=Math.max(0,-p)*13;q.kneeR=Math.max(0,p)*13;
        q.armL=-p*13;q.armR=p*13;q.head=p*2;
      }
      if(pose==='happy'){q.head=5;q.armL=-18;q.armR=19;q.browL=5;q.browR=5;q.mouth=8;}
      const z=kind==='bath'?5.95:7.1;
      camera.position.set(kind==='bath'?.65:1.2,2.2,z);
      camera.lookAt(...(kind==='bath'?[0,1.27,-.65]:[0,1.40,-.3]));
      camera.updateMatrixWorld();
      rig.drawFacing(camera);
      renderer.render(s,camera);
    },
    project(x,y,z){
      const p=new THREE.Vector3(x,y,z).project(camera);
      return [(p.x+1)*360,(1-p.y)*640];
    },
  };
}
