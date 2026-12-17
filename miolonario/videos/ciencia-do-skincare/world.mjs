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
  const tap=cube(s,'#80c7bc',-.25,1.51,-1.59,.34,.055,.15);
  const stream=ball(s,'#66d6e9',-.25,1.16,-1.36,.045,.34,.045);
  s.userData={tap,stream};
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
function science(){
  const s=new THREE.Scene();light(s,'#d9ece8');
  const sphere=new THREE.SphereGeometry(1,28,20);
  const material=(color,opacity=1)=>new THREE.MeshPhysicalMaterial({
    color,roughness:.33,metalness:.07,transparent:opacity<1,opacity,depthWrite:opacity===1,
    clearcoat:.45,side:THREE.DoubleSide});
  const red=material('#e76761'),white=material('#fff8e8'),carbon=material('#ad987c'),
    blue=material('#42bfd1'),cloud=material('#7ebbdc',.14);
  const group=new THREE.Group();s.add(group);
  const bead=(parent,mat,x,y,z,r)=>{const m=new THREE.Mesh(sphere,mat);
    m.position.set(x,y,z);m.scale.setScalar(r);parent.add(m);return m};
  const bond=(parent,a,b,r=.055,mat=carbon)=>{const d=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
    const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),12),mat);
    m.position.copy(new THREE.Vector3(...a).add(new THREE.Vector3(...b)).multiplyScalar(.5));
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());parent.add(m);return m};
  const water=new THREE.Group();group.add(water);
  const angle=104.5*Math.PI/180, h1=[-Math.sin(angle/2)*.83,-Math.cos(angle/2)*.83,.11],
    h2=[Math.sin(angle/2)*.83,-Math.cos(angle/2)*.83,-.11];
  bead(water,red,0,0,0,.38);
  for(const h of [h1,h2]){bond(water,[0,0,0],h,.09,white);bead(water,white,...h,.23)}
  const electron=bead(water,cloud,0,.10,0,.67);
  electron.scale.set(.73,.64,.68);
  for(let i=0;i<6;i++){
    const copy=water.clone(true);copy.position.set(Math.cos(i*2.4)*2.1,Math.sin(i*2.4)*2.2,
      -.5-(i%3)*.4);copy.scale.setScalar(.48);group.add(copy);
  }
  const chain=new THREE.Group();group.add(chain);
  for(let i=0;i<11;i++){
    const pt=[(i-5)*.37,Math.sin(i*2.5)*.22,Math.cos(i*1.9)*.22];
    bead(chain,carbon,...pt,.23);if(i)bond(chain,[(i-6)*.37,Math.sin((i-1)*2.5)*.22,Math.cos((i-1)*1.9)*.22],pt,.09);
  }
  const glycerin=new THREE.Group();group.add(glycerin);
  for(let i=0;i<3;i++){
    const x=(i-1)*.8,y=(i%2)*.14;
    bead(glycerin,carbon,x,y,0,.24);
    if(i)bond(glycerin,[x-.8,(i-1)%2*.14,0],[x,y,0],.085);
    bond(glycerin,[x,y,0],[x,y-.66,.13],.068);
    bead(glycerin,red,x,y-.66,.13,.20);
    bond(glycerin,[x,y-.66,.13],[x+.23,y-.88,.13],.045,white);
    bead(glycerin,white,x+.23,y-.88,.13,.12);
    const w=water.clone(true);w.position.set(x-.22,y-1.65,.4);w.scale.setScalar(.35);glycerin.add(w);
  }
  const dna=new THREE.Group();group.add(dna);
  for(let i=0;i<28;i++){
    const y=(i-13.5)*.19,a=i*.42;
    const left=[Math.sin(a)*.92,y,Math.cos(a)*.44],right=[-left[0],y,-left[2]];
    bead(dna,i%3===0?blue:red,...left,.13);
    bead(dna,i%3===0?white:blue,...right,.13);
    bond(dna,left,right,.045,i%2?carbon:blue);
    if(i){
      const prev=(i-1)*.42,py=y-.19;
      bond(dna,[Math.sin(prev)*.92,py,Math.cos(prev)*.44],left,.065,blue);
      bond(dna,[-Math.sin(prev)*.92,py,-Math.cos(prev)*.44],right,.065,red);
    }
  }
  s.userData={group,water,chain,glycerin,dna};return s;
}
export function makeWorld(canvas){
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
  renderer.setSize(1080,1920,false);
  renderer.setPixelRatio(1);
  const camera=new THREE.PerspectiveCamera(36,720/1280,.1,80);
   const sets={bath:bathroom(),street:street(),science:science()};
  const rig=createSvgBillboard(svg,pivot,{height:2.16,sole:467,paddingX:115,resolution:4});
  const contact=ball(sets.bath,'#719e99',0,.009,.2,.58,.015,.32);
  const contactStreet=ball(sets.street,'#8caaa5',0,.009,.3,.53,.014,.30);
  return {
    rig,camera,
     paint(kind,t,pose='neutral',phase=0){
       const s=sets[kind];
      sets.bath.remove(rig.actor);sets.street.remove(rig.actor);s.add(rig.actor);
      rig.actor.visible=true;
       const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
       const pulse=(a,b,c)=>ease((phase-a)/(b-a))*(1-ease((phase-b)/(c-b)));
       const opening=kind==='bath'&&t<14.2;
       const walk=opening?pulse(.13,.34,.51):pose==='walk'?1:0;
       const step=Math.sin(t*8)*walk;
       rig.actor.position.set(kind==='bath'?(opening?-.55+.65*ease((phase-.13)/.38):.10):Math.sin(t*.8)*.12,
         Math.abs(step)*.035+(opening?-.11*(1-ease(phase/.17)):0),kind==='bath'?.32:.30);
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
       if(opening){
         const tap=pulse(.29,.41,.56), rinse=pulse(.43,.59,.77),thought=pulse(.72,.84,1.04);
         const face=ease((phase-.50)/.16);
         q.hipL=step*22;q.hipR=-step*22;
         q.kneeL=Math.max(0,-step)*28;q.kneeR=Math.max(0,step)*28;
         q.armL=-step*17-28*tap-145*rinse;
         q.armR=step*17+52*tap+145*rinse+27*thought;
         q.elbowL=-10*rinse;q.elbowR=-38*tap+10*rinse-42*thought;
         q.handL=15*rinse;q.handR=-16*rinse;
         q.head=-8*(1-ease(phase/.19))+15*rinse-10*thought+4*face;
         q.eyeL=-7*rinse+3*thought;q.eyeR=-7*rinse+3*thought;
         q.browL=8*face-12*thought;q.browR=8*face+10*thought;
         q.mouth=9*face-17*thought;
         s.userData.tap.rotation.z=.7*tap;
         s.userData.stream.visible=phase>.40&&phase<.75;
         s.userData.stream.scale.y=.22+.16*Math.abs(Math.sin(t*18));
       }
       q.head+=Math.sin(t*2.4)*1.3;q.browL+=Math.sin(t*3)*1.2;
       q.browR+=Math.sin(t*3+.4)*1.2;
       q.eyeL+=Math.sin(t*1.7)*.6;q.eyeR+=Math.sin(t*1.7)*.6;
      const z=kind==='bath'?5.95:7.1;
       camera.position.set(kind==='bath'?.65+Math.sin(t*.42)*.07:1.2,2.2+Math.sin(t*.55)*.035,z);
      camera.lookAt(...(kind==='bath'?[0,1.27,-.65]:[0,1.40,-.3]));
      camera.updateMatrixWorld();
      rig.drawFacing(camera);
      renderer.render(s,camera);
    },
     project(x,y,z){
      const p=new THREE.Vector3(x,y,z).project(camera);
       return [(p.x+1)*360,(1-p.y)*640];
     },
     paintScience(mode,t,p){
       const s=sets.science,{water,chain,glycerin,dna}=s.userData;
       water.visible=mode==='water';chain.visible=mode==='chain';
       glycerin.visible=mode==='glycerin';dna.visible=mode==='dna';
       for(let i=1;i<7;i++)s.userData.group.children[i].visible=mode==='water'&&p>.52;
       if(mode==='water'){
         water.scale.setScalar(1.45+.13*Math.sin(t*.8));
         water.rotation.y=Math.sin(t*.7)*.36;
         for(let i=1;i<7;i++){
           const w=s.userData.group.children[i];
           w.position.x=Math.cos(i*2.4+t*.28)*2.2;
           w.position.y=Math.sin(i*2.4+t*.28)*2.3;
           w.rotation.y=t*.43+i;
         }
       }
       if(mode==='chain'){chain.scale.setScalar(1.7);chain.rotation.y=t*.45}
       if(mode==='glycerin'){
         glycerin.scale.setScalar(1.38);glycerin.rotation.y=Math.sin(t*.66)*.42;
         glycerin.children.filter(c=>c.type==='Group').forEach((w,i)=>{
           w.position.y=(i%2)*.14-1.65+.18*Math.sin(t*1.7+i);
         });
       }
       if(mode==='dna'){dna.scale.setScalar(.94);dna.rotation.y=t*.27;dna.rotation.z=Math.sin(t*.6)*.11}
       camera.position.set(Math.sin(t*.32)*.25,.12,mode==='dna'?9.5:mode==='glycerin'?9.2:7.7);
       camera.lookAt(0,0,0);camera.updateMatrixWorld();
       renderer.render(s,camera);
     },
   };
}
