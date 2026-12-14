// Three.js narrative stage: all state is a pure function of absolute composition time.
import * as T from './styleframe/assets/runtime/three.module.js';
import {buildCast,buildRole} from './styleframe/engine/wardrobe.mjs';
import {crowd,buildCharacter,poseCharacter} from './styleframe/engine/characters.mjs';

const shots=window.__EP001_SHOTS;
if(!Array.isArray(shots)) throw Error('Measured shot schedule is required');
const canvas=document.querySelector('#world');
const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
renderer.setSize(720,1280,false);
renderer.setPixelRatio(1);
renderer.outputColorSpace=T.SRGBColorSpace;
renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.45;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFShadowMap;
const camera=new T.PerspectiveCamera(64,720/1280,.07,100);
const scenes={};
const material=(color,roughness=.83,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const stone=material(0xc8c9bf),floorMat=material(0x9eaa9e),rim=material(0x506763),
  glazing=material(0x7c999b,.26,.18),road=material(0x485452),
  brass=material(0x9c8261,.53,.18),wood=material(0x786b55),coal=material(0x293332),
  light=material(0xe5dcc6),blood=material(0x723f3c),red=material(0x9f4a3c);
const unit=new T.BoxGeometry(1,1,1);
function box(scene,x,y,z,w,h,d,mat,name='set'){
  const o=new T.Mesh(unit,mat);o.position.set(x,y,z);o.scale.set(w,h,d);
  o.name=name;o.castShadow=h>.4;o.receiveShadow=true;scene.add(o);return o;
}
function lighting(scene,{day=true}={}){
  scene.background=new T.Color(day?0xa9c3c1:0x788e89);
  scene.fog=new T.Fog(day?0xa9c3c1:0x788e89,21,58);
  scene.add(new T.HemisphereLight(day?0xecf3e6:0xc1d9d6,0x4b5553,day?2.2:1.5));
  const sun=new T.DirectionalLight(day?0xffecd2:0xd7ebee,day?2.2:1.6);
  sun.position.set(-7,14,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  sun.shadow.camera.left=-16;sun.shadow.camera.right=16;
  sun.shadow.camera.top=16;sun.shadow.camera.bottom=-16;
  sun.shadow.camera.near=.1;sun.shadow.camera.far=65;sun.shadow.bias=-.0004;
  scene.add(sun);
  const practical=new T.PointLight(0xffe2ae,day?0.5:1.7,12);practical.position.set(1,2.85,-3);
  scene.add(practical);
}
function room(scene,{w=7,d=8,window=true,windowWidth=2,sillHeight=1.1,front=false}={}){
  box(scene,0,-.1,0,w,.2,d,floorMat,'floor');
  box(scene,0,3.3,0,w,.18,d,stone,'ceiling');
  for(const side of [-1,1])box(scene,side*w/2,1.6,0,.16,3.2,d,stone,'wall');
  if(window){
    const wing=(w-windowWidth)/2;
    for(const side of [-1,1])box(scene,side*(windowWidth/2+wing/2),1.55,-d/2,wing,3.1,.2,stone,'window-wall');
    box(scene,0,2.95,-d/2,windowWidth, .5,.2,stone,'window-header');
    box(scene,0,sillHeight/2,-d/2,windowWidth,sillHeight,.2,stone,'window-sill');
    box(scene,0,1.7,-d/2,windowWidth,.075,.14,brass,'window-rail');
  }else box(scene,0,1.6,-d/2,w,3.2,.18,stone,'back-wall');
  if(front)box(scene,0,1.6,d/2,w,3.2,.16,stone,'front-wall');
}
function handset(scene,x,y,z,scale=.23){
  const grp=new T.Group();grp.position.set(x,y,z);grp.scale.setScalar(scale);scene.add(grp);
  box(grp,0,0,0,.79,1.52,.1,coal,'phone');
  const screen=document.createElement('canvas');screen.width=256;screen.height=512;
  const ctx=screen.getContext('2d');
  ctx.fillStyle='#182c32';ctx.fillRect(0,0,256,512);
  ctx.fillStyle='#f1eee4';ctx.textAlign='center';ctx.font='bold 68px Arial';
  ctx.fillText('06:30',128,210);ctx.font='25px Arial';ctx.fillText('SEGUNDA-FEIRA',128,258);
  const texture=new T.CanvasTexture(screen);texture.colorSpace=T.SRGBColorSpace;
  box(grp,0,0,.061,.71,1.4,.01,new T.MeshBasicMaterial({map:texture}),'screen');
  return grp;
}
function hand(scene){
  const g=new T.Group();scene.add(g);
  const skin=material(0xc68f68),cloth=material(0x344f43);
  const seg=new T.SphereGeometry(1,12,8);
  function ell(x,y,z,a,b,c,m){const o=new T.Mesh(seg,m);o.position.set(x,y,z);o.scale.set(a,b,c);g.add(o);return o}
  ell(-.39,.63,3.45,.18,.32,.2,cloth);
  ell(-.37,.88,3.34,.12,.17,.095,skin);
  for(let i=0;i<4;i++)ell(-.45+i*.05,1.02,3.27,.026,.085,.035,skin);
  ell(.42,.52,3.44,.16,.28,.2,cloth);
  ell(.42,.75,3.35,.115,.15,.09,skin);
  // Only the leading hand is in frame; the off hand stays out of POV composition.
  for(const hidden of g.children.slice(6))hidden.visible=false;
  g.scale.setScalar(.42);
  return g;
}
function addPerson(scene,id,x,z,detail='near',type='civilian'){
  const g=type==='civilian'?(id==='dante'||id==='clara'?buildCast(T,id,{detail}):buildCharacter(T,id,{detail})):buildRole(T,id,type,{detail});
  if(id==='clara'){
    const arm=g.getObjectByName('armR');
    box(arm,.02,-.39,.14,.10,.19,.025,coal,'clara-phone');
    box(arm,.02,-.39,.156,.084,.16,.008,glazing,'clara-phone-screen');
  }
  g.position.set(x,0,z);scene.add(g);return g;
}
function extras(scene,id,n,positions,kind='civilian'){
  const specs=crowd(id,n);
  return specs.map((person,i)=>{
    const [x,z]=positions(i);
    const role=kind==='infected'?(i%6===0?'infected_large':i%4===0?'infected_small':'infected'):'civilian';
    const g=addPerson(scene,person,x,z,'far',role);
    if(kind==='infected'){
      const colors=[0x5b625b,0x6a5956,0x555960,0x71675b,0x586b65];
      const shirt=g.getObjectByName('shirt');
      if(shirt)shirt.material.color.setHex(colors[i%colors.length]);
    }
    g.rotation.y=(i%5-2)*.33;return g;
  });
}
function car(scene,x,z,c=material(0x56626a)){
  box(scene,x,.40,z,1.85,.6,3.7,c,'car-body');
  box(scene,x,1.02,z-.2,1.52,.65,1.85,glazing,'car-cabin');
  for(const side of [-1,1])for(const ax of [-1,1]){
    const wheel=new T.Mesh(new T.CylinderGeometry(.28,.28,.12,9),coal);
    wheel.rotation.z=Math.PI/2;wheel.position.set(x+side*.94,.28,z+ax*1.23);
    scene.add(wheel);
  }
  for(const side of [-1,1])box(scene,x+side*.67,.42,z-1.89,.27,.16,.04,light,'headlight');
}
function city(scene,{chaos=false,court=false}={}){
  box(scene,0,-.2,-13,31,.3,68,road,'road');
  for(const side of [-1,1]){
    box(scene,side*8,-.04,-13,9,.15,68,floorMat,'sidewalk');
    for(let i=0;i<7;i++){
      const z=-7-i*7;
      const height=6+(i%3)*3;
      box(scene,side*(12+i%2),height/2,z,6,height,5,i%2?stone:rim,'building');
      for(let level=0;level<Math.floor(height/2);level++){
        box(scene,side*(8.85+i%2),1.4+level*1.9,z,.08,.8,2.8,glazing,'building-windows');
      }
    }
  }
  for(let i=0;i<12;i++)box(scene,0,-.037,4-i*4,.13,.012,1.6,light,'road-marking');
  if(chaos){
    car(scene,-2.1,-7,material(0x597178));car(scene,1.5,-14,material(0x917565));
    car(scene,-.8,-22,material(0x54595e));
    // Uneven, occluding pillars of smoke, still composed of 3D translucent volumes.
    const smoke=material(0x68736d);smoke.transparent=true;smoke.opacity=.52;
    for(let i=0;i<6;i++){
      const cloud=new T.Mesh(new T.IcosahedronGeometry(1,1),smoke);
      cloud.position.set(1.7+i*.16,2+i*.85,-27-i*.5);
      cloud.scale.set(1.5+i*.35,.95+i*.4,1);scene.add(cloud);
    }
    const infected=extras(scene,'ep001-city-threat',court?32:24,i=>[(i%6-2.5)*1.18,-10-Math.floor(i/6)*3.2],'infected');
    scenes[scene.userData.key].people=infected;
  }else{
    car(scene,-1,-11);car(scene,1.8,-25,material(0x987a64));
    scenes[scene.userData.key].people=extras(scene,'ep001-morning-pedestrians',10,i=>[(i%2?-1:1)*(5.7+i%3),-3-Math.floor(i/2)*5]);
  }
}
function setup(key,day=true){
  const scene=new T.Scene();scene.userData.key=key;
  scenes[key]={scene,people:[],actors:{}};lighting(scene,{day});return scene;
}
{
  const s=setup('home');
  room(s,{w:6,d:7,window:true});
  box(s,-2,.32,-2,2.4,.54,3,wood,'bed-frame');
  box(s,-2,.68,-2,2.18,.27,2.8,light,'bed');
  box(s,.95,.8,-1.35,1.1,1.4,.8,wood,'nightstand');
  handset(s,.95,1.56,-1.1,.36);
  box(s,2.25,1.55,-1.8,.5,3,1.7,wood,'wardrobe');
  scenes.home.hand=hand(s);
}
{
  const s=setup('street');city(s);
  const ambulance=new T.Group();s.add(ambulance);
  car(ambulance,1,-5,light);ambulance.name='ambulance';
  box(ambulance,1,1.36,-5,1.3,.5,2.4,light,'ambulance-roof');
  box(ambulance,1,1.67,-5,.78,.19,.7,red,'ambulance-beacon');
  scenes.street.ambulance=ambulance;
  scenes.street.hand=hand(s);
}
{
  const s=setup('campus');
  box(s,0,-.14,-3,28,.22,34,floorMat,'paving');
  for(let i=-9;i<=10;i++) box(s,0,-.025,i*1.3,28,.012,.03,rim,'paving-joint');
  box(s,0,4.2,-15,19,8.4,3,stone,'university');
  box(s,0,1.65,-13.3,3.4,3.3,.15,glazing,'entrance');
  box(s,0,3.3,-13,5.2,.24,3,rim,'entry-lintel');
  for(const sign of [-1,1]){
    box(s,sign*2.6,1.6,-13,1.25,3.2,2.6,rim,'entry-pillar');
    box(s,sign*5,1.65,-13.35,1.4,1.7,.07,glazing,'entry-window');
    box(s,sign*1.8,.36,-3.8,1.9,.7,.8,wood,'bench');
  }
  for(let level=0;level<2;level++)for(let i=-4;i<=4;i++)
    box(s,i*1.9,4.1+level*1.7,-13.45,1.2,1.1,.07,glazing,'upper-window');
  scenes.campus.actors.dante=addPerson(s,'dante',.52,-2.2);
  scenes.campus.actors.clara=addPerson(s,'clara',-1.65,-8.5);
  scenes.campus.people=extras(s,'ep001-campus-entry',10,i=>[(i%2?-1:1)*(2.5+i%3),-8-Math.floor(i/2)*2]);
  scenes.campus.hand=hand(s);
}
{
  const s=setup('classroom',false);room(s,{w:9,d:11,window:false});
  box(s,0,1.5,5.5,9,3.1,.16,stone,'front-wall');
  box(s,-2.5,1.15,-5.4,1.45,2.3,.12,wood,'classroom-door');
  box(s,0,1.85,-5.36,3.8,1.4,.06,rim,'blackboard');
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){
    const x=(c-1)*2.6,z=1.7-r*2.0;
    box(s,x,.77,z,1.5,.10,.7,wood,'student-desk');
    box(s,x,.4,z+.6,.55,.77,.55,coal,'student-chair');
  }
  scenes.classroom.actors.dante=addPerson(s,'dante',.92,-1.6);
  const chair=box(scenes.classroom.actors.dante.getObjectByName('armR'),
    .1,-.48,.24,.56,.07,.52,wood,'raised-chair-seat');
  chair.rotation.x=.36;chair.visible=false;
  const chairback=box(scenes.classroom.actors.dante.getObjectByName('armR'),
    .1,-.72,.48,.56,.55,.07,wood,'raised-chair-back');
  chairback.visible=false;
  scenes.classroom.actors.clara=addPerson(s,'clara',-1.7,-2.5);
  scenes.classroom.actors.infected=addPerson(s,'ep001-classroom-infected',-2.45,-5,'near','infected');
  scenes.classroom.people=extras(s,'ep001-classroom-students',6,i=>[(i%2?2.2:3.6),-1.5-Math.floor(i/2)*1.5]);
  scenes.classroom.hand=hand(s);
}
{
  const s=setup('corridor',false);
  box(s,0,-.13,-9,5.1,.2,35,floorMat,'floor');
  box(s,0,3.2,-9,5.1,.15,35,stone,'ceiling');
  for(const sign of [-1,1]){
    box(s,sign*2.55,1.62,-9,.16,3.25,35,stone,'corridor-wall');
    for(let i=0;i<7;i++){
      box(s,sign*2.49,1.55,3-i*4,.04,2,.95,wood,'corridor-door');
      box(s,sign*2.43,1.1,3-i*4,.06,.06,.09,brass,'door-handle');
    }
  }
  box(s,.75,.26,-3,1,.52,.65,wood,'dropped-backpack');
  box(s,-.75,.015,-5,.49,.012,.31,blood,'small-stain');
  scenes.corridor.people=extras(s,'ep001-corridor-infected',10,i=>[(i%3-1)*.83,-7-i*1.9],'infected');
  scenes.corridor.actors.dante=addPerson(s,'dante',-.75,-2.9);
  scenes.corridor.actors.clara=addPerson(s,'clara',.8,-3.6);
  scenes.corridor.hand=hand(s);
}
{
  const s=setup('shelter',false);
  // Rear window reveals city; front wall has main and service exits on distinct sides.
  room(s,{w:9,d:10,window:true,windowWidth:4.2,sillHeight:.45});
  box(s,0,1.6,5,4.8,3.2,.16,stone,'front-wall-middle');
  for(const sign of [-1,1])box(s,sign*4.18,1.6,5,.64,3.2,.16,stone,'front-wall-edge');
  box(s,-3.1,1.55,5,1.4,3.1,.16,wood,'main-door');
  box(s,3.1,1.55,5,1.35,3.1,.16,rim,'service-door');
  box(s,-2.25,1.05,4.84,.11,.07,.12,brass,'main-handle');
  box(s,2.35,1.05,4.84,.11,.07,.12,brass,'service-handle');
  box(s,0,3.1,5,9,.3,.2,stone,'front-header');
  box(s,-2,.78,-2.5,1.65,.11,.75,wood,'table');
  box(s,2.3,.48,-1.9,.7,.9,.7,wood,'chair');
  scenes.shelter.actors.dante=addPerson(s,'dante',-1,-2.6);
  scenes.shelter.actors.clara=addPerson(s,'clara',1.35,-3);
  scenes.shelter.hand=hand(s);
  // Outside the window; POV perspective changes reveal city then the dense courtyard.
  for(let i=0;i<8;i++){
    const z=-13-i*5,x=(i%2?-1:1)*(4+i%3);
    box(s,x,2.5+(i%3),z,4,5+2*(i%3),3,i%2?rim:stone,'city-building');
  }
  car(s,-1,-13,material(0x747d82));car(s,1.7,-23,material(0x7d6659));
  scenes.shelter.people=extras(s,'ep001-courtyard-infected',32,i=>[(i%8-3.5)*.69,-7.8-Math.floor(i/8)*1.48],'infected');
  scenes.shelter.runners=extras(s,'ep001-city-runners',5,i=>[(i-2)*1.35,-15-i*2.2]);
}

const v=new T.Vector3(),point=new T.Vector3();
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
function at(x,y,z,lx,ly,lz){
  camera.position.set(x,y,z);
  camera.lookAt(point.set(lx,ly,lz));
}
function renderTime(t){
  const shot=shots.find((s,i)=>t>=s.start && (t<s.end || i===shots.length-1))||shots[0];
  const local=clamp(t-shot.start,0,shot.end-shot.start);
  const span=Math.max(.1,shot.end-shot.start),p=local/span;
  const entry=scenes[shot.world],scene=entry.scene;
  for(const [i,g] of entry.people.entries()){
    g.visible=!(shot.world==='shelter'&&shot.name==='city');
    const threat=shot.world==='corridor'||(shot.world==='shelter'&&shot.name==='courtyard');
    const state=threat?(i%4===0?'run':'walk'):(shot.world==='classroom'?'idle':i%4===0?'walk':'idle');
    poseCharacter(g,local,state,i*1.9);
    // Absolute, bounded motion with offset phase; no state accumulation on seeks.
    const original=g.userData.origin??(g.userData.origin=[g.position.x,g.position.z]);
    g.position.x=original[0]+Math.sin(local*(threat?1.7:.65)+i)*.14;
    g.position.z=original[1]+(threat?Math.min(2.2,local*.43):Math.sin(local*.7+i)*.22);
    g.rotation.z=threat?Math.sin(local*3+i)*.12:0;
    if(shot.name==='courtyard'){
      const rise=ease(local/1.35);
      g.getObjectByName('pelvis').position.y=.91-.32*(1-rise);
      g.rotation.x=.14*(1-rise);
    }else{
      g.getObjectByName('pelvis').position.y=.91;
      g.rotation.x=0;
    }
  }
  if(entry.runners) for(const [i,g] of entry.runners.entries()){
    g.visible=shot.name==='city';
    poseCharacter(g,local,'run',i*1.6);
    const original=g.userData.origin??(g.userData.origin=[g.position.x,g.position.z]);
    g.position.x=original[0]+(i%2?-1:1)*ease(p)*1.6;
    g.position.z=original[1]+ease(p)*3;
  }
  for(const [id,g] of Object.entries(entry.actors)){
    const action=shot.name==='attack'||shot.name==='escape'||shot.name==='door';
    poseCharacter(g,local,action?'run':'idle',id==='dante'?1.1:2.8);
    g.getObjectByName('head').rotation.y=(id==='dante'?-1:1)*.18
      + (shot.name==='door'?Math.sin(local*1.5)*.24:0);
    g.getObjectByName('armR').rotation.x=action?-.68:shot.name==='phones'?-.55:-.16;
    const speaking=shot.dialogue?.some(d=>d.character===id&&t>=d.start&&t<d.end);
    const mouth=g.getObjectByName('mouth');
    if(mouth)mouth.scale.y=speaking?.011+.015*Math.abs(Math.sin(t*17)):.007;
    const blink=Math.sin(t*2.9+(id==='dante'?1:id==='clara'?2:3))>.985?.15:1;
    g.traverse(o=>{if(o.name==='eye')o.scale.y=.016*blink});
    const rise=speaking?.08*Math.sin(t*3.2):0;
    g.getObjectByName('head').rotation.z=rise;
    if(id==='dante'&&shot.name==='attack')
      g.getObjectByName('armR').rotation.x=-1.6+.7*ease(local/span);
    if(id==='clara'&&shot.name==='attack'){
      const standing=ease((local-1.2)/1.7);
      g.position.y=-.38*(1-standing);
      g.rotation.z=.18*(1-standing);
    }
  }
  if(shot.world==='classroom'){
    for(const name of ['raised-chair-seat','raised-chair-back'])
      entry.actors.dante.getObjectByName(name).visible=shot.name==='attack';
  }
  const b=Math.sin(local*2.3)*.015,walking=shot.name==='walk'||shot.name==='escape';
  const step=walking?Math.sin(local*(shot.name==='escape'?13:8))*.043:0;
  if(shot.world==='campus'){
    const d=entry.actors.dante,c=entry.actors.clara;
    if(shot.name==='entrance'){
      d.position.set(1.35,-.34,-3.8);
      for(const side of ['L','R']){d.getObjectByName('leg'+side).rotation.x=-1.15;d.getObjectByName('knee'+side).rotation.x=1.42}
    }else{
      d.position.set(.55,0,-2.2);
      for(const side of ['L','R']){d.getObjectByName('leg'+side).rotation.x=0;d.getObjectByName('knee'+side).rotation.x=0}
    }
    c.position.set(-1.2+1.9*ease(p),0,-5.2);
  }
  camera.fov=shot.name==='choice'?78:64;
  camera.updateProjectionMatrix();
  switch(shot.name){
    case 'wake':
      at(.47,1.59+step, .65+1.15*ease(p),.95,1.55,-1.08);break;
    case 'street':
      at(-.55,1.65+b+step,3.4, .2,1.55,-14);
      entry.ambulance.position.z=-7*ease(p);break;
    case 'title':
      at(0,1.65,2,0,1.5,-8);break;
    case 'entrance':
      at(0,1.65+b,2.2,1.28,1.33,-3.8);break;
    case 'walk':
      at(.18,1.66+step,1.8-3*ease(p),-.2,1.5,-9);break;
    case 'classroom':
      at(.15,1.64+b,3.7,-.55,1.5,-3.8);break;
    case 'attack':
      entry.actors.infected.position.z=-4.7+2.1*ease(p);
      entry.actors.infected.rotation.z=.12+Math.sin(local*5)*.15;
      entry.actors.infected.getObjectByName('armL').rotation.x=-.9-.25*Math.sin(local*7);
      at(.1,1.67+Math.sin(local*5)*.035,2.8,-2.2+.55*ease(p),1.5,-3.8);break;
    case 'escape':
      at(Math.sin(local*9)*.055,1.65+step,4-5.2*ease(p),0,1.5,-12);break;
    case 'shelter':
      at(.1,1.64+b,1.8,-1,1.52,-2.6);break;
    case 'city':
      at(.05,1.65+b,-1.3,0,1.15,-18);break;
    case 'courtyard':
      at(.02,1.65+b,-1.25,0,.42-1.1*ease(p),-10);break;
    case 'phones':
      at(.3,1.62+b,1.5,1.45,1.35,-3);break;
    case 'alert':
      at(.25,1.63,1.4,1.25,1.45,-3);break;
    case 'door':
      at(0,1.65+b,1.2,-2.7+1.2*ease(p),1.65,4.8);break;
    case 'choice':
      at(0,1.64,-3.2,0,1.6,5);break;
    default: at(0,1.65,2,0,1.5,-7);
  }
  if(entry.hand){
    // The hand is shown only when it touches the alarm. A detached floating
    // hand during the wide city reveal is worse than a clean first-person shot.
    entry.hand.visible=shot.name==='wake'&&local<1.75;
    if(entry.hand.visible){
      entry.hand.position.set(1.054,1.18,-1.85-.50*ease(local/1.4));
      const screen=scene.getObjectByName('screen');
      if(screen)screen.visible=local<1.35;
    }
  }
  if(shot.name==='door'){
    const main=scene.getObjectByName('main-door');
    main.rotation.y=Math.sin(local*10)*.028*ease(p);
  }else if(shot.world==='shelter'){
    scene.getObjectByName('main-door').rotation.y=0;
  }
  renderer.render(scene,camera);
}
window.addEventListener('hf-seek',e=>renderTime(e.detail.time));
renderTime(0);
