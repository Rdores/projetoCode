import * as T from "./assets/runtime.mjs";
const canvas=document.querySelector("#world");
const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
renderer.setSize(720,1280,false);
renderer.outputColorSpace=T.SRGBColorSpace;
renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.52;
renderer.shadowMap.enabled=true;
const scene=new T.Scene();
scene.background=new T.Color(0x9bc4ca);
scene.add(new T.HemisphereLight(0xf8f4d9,0x556f73,2.15));
const sun=new T.DirectionalLight(0xffdfaa,3.0);
sun.position.set(-5,17,2);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
sun.shadow.camera.left=-20;sun.shadow.camera.right=20;
sun.shadow.camera.top=20;sun.shadow.camera.bottom=-20;
scene.add(sun);
const camera=new T.PerspectiveCamera(76,720/1280,.045,110);
scene.add(camera);
const mat=(hex,roughness=.85)=>new T.MeshStandardMaterial({color:hex,roughness});
const wall=mat(0xe9e2c5),tile=mat(0xbfc1a7),trim=mat(0x12655e),cyan=mat(0x55a5ad),
  dark=mat(0x244f5a),wood=mat(0xb77e4e),amber=mat(0xe6b668),red=mat(0xa74f43),
  glass=new T.MeshPhysicalMaterial({color:0x9be4e9,transparent:true,opacity:.42,
    roughness:.27,depthWrite:false,side:T.DoubleSide});
const cube=new T.BoxGeometry(1,1,1);
function box(name,x,y,z,w,h,d,m,parent=scene){
  const mesh=new T.Mesh(cube,m);mesh.name=name;
  mesh.position.set(x,y,z);mesh.scale.set(w,h,d);
  mesh.receiveShadow=true;mesh.castShadow=h>.3;
  parent.add(mesh);return mesh;
}
function sign(text,x,y,z,rotation=0){
  const c=document.createElement("canvas");c.width=512;c.height=150;
  const ctx=c.getContext("2d");ctx.fillStyle="#f9e8b8";ctx.fillRect(0,0,512,150);
  ctx.fillStyle="#174e54";ctx.font="bold 58px Arial";ctx.fillText(text,25,98);
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
  const p=new T.Mesh(new T.PlaneGeometry(1.55,.45),
    new T.MeshBasicMaterial({map:texture,side:T.DoubleSide}));
  p.position.set(x,y,z);p.rotation.y=rotation;scene.add(p);
}
// Bedroom and street are editorially separate environments; their cut points
// have intentional time ellipses. The 207→shelter path below is never cut.
box("H01 pale ochre bedroom floor",50,-.08,0,7,.16,8,mat(0xc8aa83));
box("H01 cream north wall",50,1.55,-4,7,3.2,.15,wall);
box("H01 warm west wall",46.5,1.55,0,.16,3.2,8,mat(0xb89875));
box("H01 bed",49,.39,0,2.2,.65,3.7,wood);
box("H01 linen mattress",49,.73,0,2.03,.19,3.35,mat(0xe8dbb6));
box("H01 blue cover",49,.85,.9,2.03,.12,1.5,cyan);
box("H01 bedside table",51.15,.52,-1.5,.65,1.03,.62,wood);
const homePhone=new T.Group();scene.add(homePhone);
box("Lucas phone shell",0,0,0,.115,.22,.015,mat(0x182b31),homePhone);
const phoneScreens=[];
for(const [message,sub] of [
  ["06:30","SEGUNDA-FEIRA"],["08:00","AULA · BLOCO C"]]){
  const screen=document.createElement("canvas");screen.width=256;screen.height=512;
  const c=screen.getContext("2d");c.fillStyle="#12303c";c.fillRect(0,0,256,512);
  c.fillStyle="#98c8b9";c.fillRect(16,21,224,7);
  c.fillStyle="#fff1d8";c.font="bold 61px Arial";c.fillText(message,28,222);
  c.font="bold 20px Arial";c.fillText(sub,25,282);
  c.fillStyle="#397073";c.fillRect(24,360,208,73);
  c.fillStyle="#fff1d8";c.font="19px Arial";
  c.fillText("NOTIFICAÇÕES",36,403);
  const texture=new T.CanvasTexture(screen);texture.colorSpace=T.SRGBColorSpace;
  const mesh=new T.Mesh(new T.PlaneGeometry(.105,.205),
    new T.MeshBasicMaterial({map:texture,side:T.DoubleSide}));
  mesh.position.z=.009;homePhone.add(mesh);phoneScreens.push(mesh);
}
box("H01 window frame",53.45,2.06,-1.1,.12,1.45,1.7,amber);
box("H01 glass",53.4,2.06,-1.1,.02,1.35,1.6,glass);
for(let i=0;i<5;i++){
  box("S01 colored storefront",95+i*3.7,1.7,15,3.4,3.4,.75,
    [amber,cyan,red,trim,wood][i]);
  box("S01 sidewalk",103,-.08,6,24,.15,20,tile);
  box("S01 street lane",103,-.12,-3,24,.10,7,mat(0x576c6e));
}
for(let i=0;i<6;i++){
  const x=94+i*4,z=12-(i%3)*3;
  box("S01 tree trunk",x,1.2,z,.12,2.4,.12,wood);
  const canopy=new T.Mesh(new T.IcosahedronGeometry(.85,1),mat(0x5b9f68));
  canopy.position.set(x,2.7,z);scene.add(canopy);
}
// Entrance terrace is level with U02 and shares its floor across z=-3.
// A parapet makes the drop to the ground-floor courtyard unambiguous.
box("U00 upper entry terrace",0,6.74,-6,8,.12,8,tile);
box("U00 parapet west",-4,7.25,-6,.14,1,8,wall);
box("U00 parapet south",0,7.25,-9.93,8,1,.14,wall);
box("U00 parapet east",4,7.25,-6,.14,1,8,wall);
for(const x of [-2.9,2.9]){
  box("U00 planted bed",x,6.95,-7.8,.75,.32,.7,wood);
  const green=new T.Mesh(new T.IcosahedronGeometry(.43,1),mat(0x518967));
  green.position.set(x,7.54,-7.8);scene.add(green);
}
sign("BLOCO C",1.9,9.28,-2.87,Math.PI);
// Persistent level 2 hallway. The 207 aperture replaces—not overlaps—the
// formerly solid east wall. Other rooms are closed and have no interiors.
box("U02 polished terrazzo",0,6.74,13,5.4,.12,32,tile);
box("U02 ceiling",0,10.24,13,5.4,.13,32,wall);
for(const [a,b] of [[-3,11.0],[12.2,29]])
  box("east wall with P207 opening",2.7,8.48,(a+b)/2,.15,3.35,b-a,wall);
box("P207 lintel",2.7,9.76,11.6,.16,.8,1.2,wall);
box("P207 jamb",2.7,8.14,11.03,.2,2.6,.1,dark);
box("P207 jamb",2.7,8.14,12.17,.2,2.6,.1,dark);
box("west corridor wall",-2.7,8.5,13,.16,3.35,32,wall);
for(let z=-1;z<29;z+=4){
  box("pilaster",2.57,8.5,z,.28,3.4,.22,wall);
  box("window opening frame",-2.59,9.06,z+1.6,.12,1.25,2.6,dark);
  box("daylit glazing",-2.49,9.06,z+1.6,.035,1.17,2.5,glass);
  box("tile joint",0,6.809,z,5.2,.008,.018,wall);
  const panel=box("warm ceiling light",0,10.14,z,1.6,.015,.2,
    new T.MeshBasicMaterial({color:0xffdd98}));
  panel.material.toneMapped=false;
}
for(let z=15;z<27;z+=4){
  box("closed room door",2.61,7.98,z,.045,2.28,1.12,dark);
  box("room door handle",2.54,8.03,z-.43,.045,.045,.14,amber);
}
sign("SALA 207",2.48,9.53,11.1,-Math.PI/2);
sign("ESCADA →",2.48,9.53,25,-Math.PI/2);
// Classroom contiguous with the door; central aisle x≈4.0 is unobstructed.
box("U207 floor",7.05,6.74,12,8.5,.12,10,tile);
box("U207 ceiling",7.05,10.24,12,8.5,.13,10,wall);
box("U207 north wall",7.05,8.5,17,8.5,3.35,.15,wall);
box("U207 south wall",7.05,8.5,7,8.5,3.35,.15,wall);
box("U207 east window sill",11.3,7.17,12,.16,.92,10,wall);
box("U207 east glazing",11.3,9.03,12,.06,2.1,10,glass);
box("teaching board",8.3,8.65,16.85,4.8,1.45,.055,trim);
box("board chalk strip",8.3,7.87,16.78,4.8,.08,.09,wood);
for(let z=8.3;z<15.2;z+=1.85){
  for(const x of [5.9,8.6,10.1]){
    box("student desk",x,7.54,z,1.05,.07,.7,wood);
    for(const dx of [-.42,.42])box("desk leg",x+dx,7.16,z,.045,.7,.045,dark);
    box("student chair",x,7.15,z-.55,.7,.1,.65,cyan);
    box("chair back",x,7.47,z-.85,.7,.65,.07,cyan);
  }
}
const classroomDoor=new T.Group();classroomDoor.position.set(2.71,6.8,12.15);scene.add(classroomDoor);
box("P207 leaf",-.03,1.14,-.56,.065,2.28,1.12,dark,classroomDoor);
box("P207 handle",-.12,1.12,-1.0,.13,.055,.06,amber,classroomDoor);
// Stair landing and 20 physically stepped treads: no hidden ramp.
const stairMat=mat(0x7c9b95);
box("stair top landing",-.45,6.72,29.1,4.4,.2,2.2,stairMat);
for(let flight=0;flight<2;flight++)for(let n=0;n<10;n++){
  const y=6.8-flight*1.7-(n+.5)*.17;
  const z=flight===0?30.45+n*.30:34.05-n*.30;
  const x=flight===0?-.95:-2.05;
  box(`E01 ${flight+1}:${n+1} tread`,x,y-.085,z,1.7,.17,.32,stairMat);
}
box("E01 turning platform",-1.5,5.04,33.9,3.4,.2,1.9,stairMat);
box("second-flight guard at open edge",-1.15,4.85,32.75,.055,.075,3.6,trim);
box("E01 shaft base",-2.15,3.34,32,6.7,.12,12,tile);
box("E01 enclosure west",-5.5,6.5,32,.12,7.0,12,wall);
box("E01 enclosure east",1.25,6.5,32,.12,7.0,12,wall);
box("E01 stair rear", -2.15,6.5,37.8,6.7,7.0,.13,wall);
box("E01 ceiling",-2.15,10.03,32,6.7,.13,12,wall);
box("E01 balustrade below landing",-1.55,4.65,33.9,3.3,.4,.08,trim);
box("E01 west handrail",-5.36,6.25,32,.075,.07,9,trim);
box("E01 rear colour stripe",-2.15,6.12,37.69,6.5,.33,.02,cyan);
sign("SAÍDA  ↓",-5.35,8.6,32,Math.PI/2);
for(const z of [30.2,32.3,34.5]){
  box("E01 luminaire",-1.5,9.86,z,1.3,.03,.18,
    new T.MeshBasicMaterial({color:0xffdfad}));
}
box("lower corridor floor",0,3.34,21.5,5.4,.12,17,tile);
box("lower east wall",2.7,5.05,21.5,.15,3.4,17,wall);
for(const [lo,hi] of [[13,17.4],[18.6,30]])
  box("lower west wall P1 opening",-2.7,5.05,(lo+hi)/2,.16,3.4,hi-lo,wall);
box("P1 lintel",-2.7,6.45,18,.16,.55,1.2,wall);
sign("APOIO",-.25,6.3,18,Math.PI/2);
// Shelter at level 1, window sees real ground-level pátio and street.
box("A01 floor",-6.84,3.34,17,8.3,.12,10,mat(0xb9aa86));
box("A01 ceiling",-6.84,6.84,17,8.3,.12,10,wall);
box("A01 west wall",-11,5.05,17,.15,3.4,10,wall);
box("P2 service door",-10.89,4.55,17.4,.08,2.25,1.0,dark);
sign("CIRCULAÇÃO B",-10.79,6.12,17.4,-Math.PI/2);
box("A01 south sill",-6.84,3.77,12,8.3,.86,.16,wall);
box("A01 south broad window",-6.84,5.16,12,5.5,1.85,.08,glass);
box("A01 south header",-6.84,6.42,12,8.3,.88,.16,wall);
box("A01 north wall",-6.84,5.05,22,8.3,3.4,.15,wall);
box("A01 worktable",-9.45,4.22,19.5,1.8,.1,.8,wood);
box("A01 cabinet",-10.3,4.48,21.25,1.2,2.15,.55,cyan);
const p1=new T.Group();p1.position.set(-2.72,3.4,18.6);scene.add(p1);
box("P1 solid leaf",-.57,1.13,-.025,1.15,2.26,.07,dark,p1);
box("P1 mechanical latch",-1.01,1.1,-.12,.12,.05,.05,amber,p1);
// A courtyard beneath A01, not a painted window backdrop.
box("courtyard walk",-7.5,-.07,1,25,.12,34,mat(0xb6bdb2));
box("street asphalt",-7.5,-.11,-20,35,.09,8,mat(0x4b6d71));
for(let i=0;i<8;i++){
  const x=-17+i*4;
  box("painted shopfront",x,1.8,-25,3.7,3.6,.7,
    [cyan,amber,red,trim][i%4]);
}
for(let i=0;i<12;i++){
  const x=-17+(i%6)*3.5,z=-4-Math.floor(i/6)*6;
  box("planter",x,.24,z,.9,.48,.9,wood);
  const stem=box("tree trunk",x,1.35,z,.12,2.2,.12,wood);
  const crown=new T.Mesh(new T.IcosahedronGeometry(.9,1),mat(0x4e9266));
  crown.position.set(x,2.6,z);scene.add(crown);
}
const loader=new T.GLTFLoader();
const load=src=>new Promise((ok,fail)=>loader.load(src,ok,undefined,fail));
const [female,male]=await Promise.all([load("assets/clara.glb"),load("assets/lucas.glb")]);
const identities={};
function dress(mesh,identity,tint){
  const geo=mesh.geometry.clone(),idx=geo.getIndex();
  const skin=geo.getAttribute("skinIndex"),weights=geo.getAttribute("skinWeight");
  if(!idx||!skin||!weights)return;
  const buckets=[[],[],[],[],[]];
  function category(v){
    let best=0,weight=0;
    for(let i=0;i<4;i++)if(weights.getComponent(v,i)>weight){
      weight=weights.getComponent(v,i);best=skin.getComponent(v,i);
    }
    const bone=mesh.skeleton.bones[best]?.name.toLowerCase()||"";
    if(/head|neck|jaw|eye|finger|thumb|hand/.test(bone))return 0;
    if(/foot|toe/.test(bone))return 4;
    if(/thigh|calf|pelvis/.test(bone))return 2;
    if(/lowerarm/.test(bone))return 3;
    return 1;
  }
  for(let i=0;i<idx.count;i+=3){
    const type=[category(idx.getX(i)),category(idx.getX(i+1)),
      category(idx.getX(i+2))].sort((a,b)=>a-b)[1];
    buckets[type].push(idx.getX(i),idx.getX(i+1),idx.getX(i+2));
  }
  geo.setIndex(buckets.flat());geo.clearGroups();
  let offset=0;
  for(let i=0;i<buckets.length;i++){
    geo.addGroup(offset,buckets[i].length,i);offset+=buckets[i].length;
  }
  mesh.geometry=geo;
  const original=Array.isArray(mesh.material)?mesh.material[0]:mesh.material;
  mesh.material=[
    original.clone(),mat(tint),mat(identity==="clara"?0x39474a:0x3d484c),
    mat(identity==="clara"?0xc2925a:0x697f79),mat(0x23393c,.48)
  ];
  if(identity==="pursuer")mesh.material[0].color.setHex(0x8eae92);
}
function character(name,asset,x,y,z,scale,tint){
  const model=T.cloneSkinned(asset.scene);
  model.name=name;model.position.set(x,y,z);model.scale.setScalar(scale);
  model.traverse(n=>{
    if(!n.isMesh)return;
    n.castShadow=true;
    if(n.isSkinnedMesh&&/superhero_/i.test(n.name)){
      dress(n,name,tint||0xc28d42);
    }else if(n.isSkinnedMesh){
      n.material=n.material.clone();
      if(/eyebrows/i.test(n.name))n.material.color.setHex(name==="clara"?0x513b2d:0x353a35);
    }
  });
  const head=model.getObjectByName("Head");
  if(head&&name==="clara"){
    const hair=mat(0x4e3429);
    const crown=new T.Mesh(new T.SphereGeometry(1,16,10,0,Math.PI*2,0,Math.PI*.54),hair);
    crown.scale.set(.15,.16,.15);crown.position.set(0,.115,-.02);head.add(crown);
    for(const side of [-1,1])for(let i=0;i<4;i++){
      const x=side*(.075+i*.018),z=-.10+i*.024;
      const strand=new T.CatmullRomCurve3([
        new T.Vector3(x,.12,z),new T.Vector3(x+side*.02,-.02,z-.03),
        new T.Vector3(x+side*.02,-.17,z-.065),
        new T.Vector3(x+side*.037,-.29,z-.04)
      ]);
      head.add(new T.Mesh(new T.TubeGeometry(strand,10,.012+i*.002,5,false),hair));
    }
  }
  scene.add(model);
  const mixer=new T.AnimationMixer(model);
  const run=asset.animations.find(a=>a.name==="Jog_Fwd_Loop")||asset.animations[0];
  if(run)mixer.clipAction(run).play();
  identities[name]={model,mixer,run};
  return model;
}
const clara=character("clara",female,7.1,6.8,12.9,.93);
const dante=character("dante",male,5.4,6.8,11.8,.97,0x35647b);
const professor=character("professor",male,8.1,6.8,15.5,.99,0x7a5a4e);
const student=character("stumbling student",male,1.8,6.8,11.6,.93,0x8a6b57);
const infected=character("pursuer",male,-1.7,6.8,7.5,.96,0x6a7565);
function attachPhone(actor){
  const hand=actor.getObjectByName("hand_r");
  if(!hand)throw Error(`Missing hand_r on ${actor.name}`);
  const phone=new T.Group();
  phone.position.set(.035,-.10,.075);
  phone.rotation.x=-.38;
  hand.add(phone);
  box("phone chassis",0,.02,0,.105,.2,.018,mat(0x1b3238,.46),phone);
  box("phone illuminated face",0,.02,.012,.091,.177,.006,
    new T.MeshBasicMaterial({color:0xc4f0e9,side:T.DoubleSide}),phone);
  box("phone call glyph",0,.025,.017,.04,.01,.002,trim,phone);
  return phone;
}
const claraPhone=attachPhone(clara),dantePhone=attachPhone(dante);
const extras=[];
for(let i=0;i<10;i++){
  const model=character(`crowd-${i}`,i%3?male:female,
    -15+(i%5)*3,0,-8+Math.floor(i/5)*5,.8+(i%3)*.07,
    [0x6393a1,0x7b9755,0xa86857][i%3]);
  extras.push(model);
}
// Minimal anatomical arms: asymmetrical cadence, sleeve belongs to Lucas.
const skin=mat(0xbb8866),sleeve=mat(0x344f43),arms=[];
function segment(group,a,b,r0,r1,m){
  const va=new T.Vector3(...a),vb=new T.Vector3(...b),delta=vb.clone().sub(va);
  const shape=new T.Mesh(new T.CylinderGeometry(r1,r0,delta.length(),10),m);
  shape.position.copy(va).add(vb).multiplyScalar(.5);
  shape.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
  group.add(shape);
}
for(const side of [-1,1]){
  const arm=new T.Group();arm.position.set(side*.31,-.76,-.1);
  camera.add(arm);arms.push(arm);
  segment(arm,[side*.18,-.48,.3],[side*.03,.06,-.44],.14,.095,sleeve);
  segment(arm,[side*.03,.06,-.44],[side*.015,.19,-.75],.09,.055,skin);
  const hand=new T.Mesh(new T.SphereGeometry(1,12,8),skin);
  hand.scale.set(.078,.039,.11);hand.position.set(side*.015,.2,-.83);arm.add(hand);
  for(let f=0;f<4;f++){
    const x=(f-1.5)*.03+side*.013;
    segment(arm,[x,.2,-.91],[x,.2,-.98],.013,.008,skin);
  }
  segment(arm,[side*.075,.19,-.83],[side*.09,.16,-.92],.018,.009,skin);
}
const E=(a,b,t)=>{const v=T.MathUtils.clamp((t-a)/(b-a),0,1);return v*v*(3-2*v)};
function path(t,keys){
  if(t<=keys[0][0])return keys[0].slice(1);
  for(let i=0;i<keys.length-1;i++){
    const a=keys[i],b=keys[i+1];
    if(t<=b[0]){
      const u=a[0]>=74&&b[0]<=96?
        T.MathUtils.clamp((t-a[0])/(b[0]-a[0]),0,1):E(a[0],b[0],t);
      return a.slice(1).map((p,j)=>T.MathUtils.lerp(p,b[j+1],u));
    }
  }
  return keys.at(-1).slice(1);
}
const lucasRoute=[
  [24,-1.75,8.45,-8],[28,-1.25,8.45,-5.4],
  [37,-.2,8.45,8],[40.5,0,8.45,10.9],
  [42,1.6,8.45,11.6],[43.4,3.2,8.45,11.6],
  [46,6.3,8.35,12.2],
  [69,6.3,8.35,12.2],[72,4.8,8.27,10.7],[74,0.5,8.47,10.8],
  [80,-.6,8.48,28.5],[84,-.85,6.81,33.3],[87,-2.15,6.67,33.8],
  [91,-2.0,5.05,29.5],[96,-1.0,5.05,18.0],
  [99,-4.2,5.05,18],[104,-6.7,5.05,13.5],[132,-6.7,5.05,13.5]
];
function body(model,keys,t,phase=0){
  const pos=path(t,keys);
  model.position.set(...pos);
  const ahead=path(t+.1,keys);
  const dx=ahead[0]-pos[0],dz=ahead[2]-pos[2];
  if(Math.hypot(dx,dz)>.001)model.rotation.y=Math.atan2(dx,dz);
  // A character who is evaluating / listening must not sprint in place.
  const moving=Math.hypot(dx,dz)> .006 ||
    Math.abs(ahead[1]-pos[1])>.006;
  identities[model.name]?.mixer.setTime(moving?
    (model.name==="stumbling student"&&t<68?t*.38+phase:
      t<60?t*.7+phase:t+phase):0);
  if(!moving)model.traverse(node=>{
    if(node.isSkinnedMesh)node.skeleton.pose();
  });
  if(!moving){
    const left=model.getObjectByName("upperarm_l");
    const right=model.getObjectByName("upperarm_r");
    if(left)left.rotation.z-=1.23+.08*Math.sin(t*.9+phase);
    if(right)right.rotation.z+=1.23+.08*Math.sin(t*.8+phase);
    const lForearm=model.getObjectByName("lowerarm_l");
    const rForearm=model.getObjectByName("lowerarm_r");
    if(lForearm)lForearm.rotation.z-=.16;
    if(rForearm)rForearm.rotation.z+=.16;
  }
  const head=model.getObjectByName("Head");
  if(head){
    let turn=0;
    if(model.name==="professor")turn=E(60,62,t)*-.55+E(66,68,t)*.25;
    if(model.name==="clara")turn=E(60.6,62,t)*-.45-E(71,73,t)*-.22;
    if(model.name==="dante")turn=E(59,61,t)*.35-E(70,72,t)*.55+
      .24*(E(113,114,t)-E(120,121,t));
    if(model.name==="clara"&&t>=111)turn=-.26+
      .25*(E(115,116,t)-E(118,119,t));
    head.rotation.y+=turn;
  }
  const arm=model.getObjectByName("upperarm_r");
  if(arm&&!moving){
    const lecture=model.name==="professor"&&t<60;
    const phone=model.name==="dante"&&t>=57&&t<64;
    arm.rotation.x+=(lecture?.16*Math.sin(t*1.2)+.12:phone?.38:0);
  }
  if(model.name==="stumbling student"&&t>=62&&t<71){
    const vulnerable=E(62,64,t)*(1-E(67.2,68,t));
    model.rotation.z+=vulnerable*.12*Math.sin(t*4.1);
    model.rotation.x+=vulnerable*.19;
    const attack=E(67.15,67.75,t)*(1-E(69,69.7,t));
    model.rotation.y=T.MathUtils.lerp(model.rotation.y,Math.PI/2,attack);
    const reach=model.getObjectByName("upperarm_r");
    if(reach)reach.rotation.x+=attack*.8;
  }
  if(model.name==="professor"&&t>=67.8&&t<72){
    const recoil=E(67.8,68.3,t)*(1-E(70.1,71.4,t));
    model.rotation.z-=recoil*.28;
    const brace=model.getObjectByName("upperarm_l");
    if(brace)brace.rotation.x+=recoil*.75;
  }
  if(model.name==="professor"&&t<62){
    const lectureFacing=Math.PI*(1-E(50,52,t)+E(55,57,t));
    model.rotation.y=T.MathUtils.lerp(lectureFacing,-Math.PI/2,E(60,62,t));
  }
  if(model.name==="clara"&&t>=111){
    const phone=model.getObjectByName("upperarm_r");
    if(phone)phone.rotation.x+=.82*(E(110.7,111.6,t)-
      .28*E(118.8,120.2,t));
  }
  if(model.name==="dante"&&t>=116&&t<119){
    const gesture=model.getObjectByName("upperarm_l");
    if(gesture)gesture.rotation.x+=.5*E(116.1,116.5,t)*
      (1-E(118.1,118.8,t));
  }
}
const claraRoute=[
  [0,-1.95,6.8,17],[32,-1.95,6.8,17],
  [38,-1.85,6.8,11.75],[39.5,3.7,6.8,11.65],
  [41,5.4,6.8,11.75],[44,6.8,6.8,12.6],
  [46,7.1,6.8,12.9],[66,7.6,6.8,14.1],
  [69,7.0,6.8,13.6],[72,5,6.8,11.7],[74,-.6,6.8,17],
  [80,-.5,6.8,29.8],[84,-2.1,5.1,33.9],[88,-2.25,3.4,31],
  [94,-.8,3.4,17],[97,-6.1,3.4,17.4],[102,-8.4,3.4,18],
  [132,-8.4,3.4,18]
];
const danteRoute=[
  [0,.85,6.8,-4.5],[25,.85,6.8,-4.5],
  [28,.8,6.8,-4.3],[32,.8,6.8,-2.5],
  [38,.3,6.8,7.8],[39.4,.6,6.8,10.9],
  [40.4,1.9,6.8,11.6],[41.3,3.4,6.8,11.6],
  [44,5,6.8,11.3],
  [46,5.4,6.8,11.8],[68,5.4,6.8,11.8],
  [72,2.9,6.8,10.8],[74,-.2,6.8,9.3],[80,-.55,6.8,26.1],
  [84,-.55,5.62,32.4],[86,-.55,5.08,33.65],
  [88,-2.2,4.05,31.6],[94,-.8,3.4,20],
  [96,-4.4,3.4,18],[99,-6.2,3.4,18],[132,-6.2,3.4,18]
];
function seek(t,draw=true){
  const segment=t<18?"home":t<22.5?"street":t<24?"title":
    t<46?"campus":t<74?"classroom":t<99?"flee":"shelter";
  const p=segment==="home"?
    [50,1.18+E(1,3,t)*.38,-.65+E(4,9,t)*.35]:
    segment==="street"?[100+.36*(t-18),1.64,2+(t-18)*.8]:
    segment==="title"?[104,1.64,6]:
    path(t,lucasRoute);
  camera.position.set(...p);
  const lookAhead=path(t+.22,lucasRoute),velocity=[
    lookAhead[0]-p[0],lookAhead[1]-p[1],lookAhead[2]-p[2]
  ];
  const length=Math.hypot(velocity[0],velocity[2]);
  const gaze=length>.05?
    [p[0]+velocity[0]/length*4.5,p[1]+velocity[1]*1.5-.13,
      p[2]+velocity[2]/length*4.5]:
    [p[0],p[1]-.1,p[2]+5];
  const claraAhead=path(t+.25,claraRoute);
  const stairAttention=E(81.5,83.5,t)*(1-E(86.7,88.6,t));
  const stairTarget=gaze.map((v,j)=>T.MathUtils.lerp(v,
    j===1?claraAhead[1]+1.25:claraAhead[j],stairAttention));
  const danteAhead=path(t+.16,danteRoute);
  const greeting=1-E(28.6,31.5,t);
  const campusTarget=gaze.map((v,j)=>T.MathUtils.lerp(v,
    j===1?danteAhead[1]+1.45:danteAhead[j],greeting));
  const target=segment==="classroom"?
    t<62?[8.1,8.4,15.5]:[3.1,8.0,11.5]:
    segment==="campus"&&t<31.5?campusTarget:
    segment==="flee"&&t>=81.5&&t<88.6?stairTarget:
    segment==="shelter"?
    t<111?[-7.3,4.25,4]:
      t<115?[-8.4,4.85,18]:
      t<117?[-6.2,4.85,18]:
      t<122?[-8.4,4.75,18]:
      t<128?[-3.1,5.0,18]:[-10.9,5.0,17.4]:
    segment==="home"?t<4?[51.15,.94,-1.5]:
      t<16?[53.35,1.85,-1.1]:[51.15,1.2,-1.5]:
    segment==="street"?[p[0]+.3,1.5,p[2]+6]:
    gaze;
  camera.lookAt(...target);
  const effort=E(67,76,t)*(1-E(99,109,t));
  camera.rotateZ(Math.sin(t*11.5)*.006*effort);
  const cadence=Math.sin(t*9.4);
  arms[0].rotation.x=effort*.24*cadence;
  arms[1].rotation.x=-effort*.23*cadence;
  arms.forEach(a=>a.visible=segment!=="title"&&segment!=="classroom");
  if(segment==="home"){
    const reach=E(.9,1.75,t)*(1-E(2.4,3.6,t));
    arms[1].rotation.x=.64*reach+.45*E(2.8,4,t);
    arms[1].rotation.y=-.23*reach;
    camera.updateMatrixWorld(true);
    const table=new T.Vector3(51.15,1.105,-1.5);
    const held=camera.localToWorld(new T.Vector3(.12,-.34,-.7));
    homePhone.position.copy(table).lerp(held,E(2.0,3.4,t));
    homePhone.quaternion.copy(camera.quaternion);
  }
  homePhone.visible=segment==="home";
  phoneScreens[0].visible=t<4.2;phoneScreens[1].visible=t>=4.2;
  body(clara,claraRoute,t,.13);body(dante,danteRoute,t,.05);
  body(professor,[[0,8.1,6.8,15.5],[62,8.1,6.8,15.5],
    [67,3.65,6.8,11.9],[70,4.25,6.8,12.8],
    [132,4.25,6.8,12.8]],t,.27);
  body(student,[[0,-1.8,6.8,14],[60,-1.8,6.8,14],
    [62,-1.55,6.8,11.6],[64,2.75,6.8,11.6],
    [68,3.3,6.8,11.8],
    [71,3.15,6.8,11.7],[74,2,6.8,11.7],
    [81,-1.65,6.8,21],[132,-1.65,6.8,21]],t,.54);
  body(infected,[[0,-1.7,6.8,7.5],[72,-1.7,6.8,7.5],
    [80,-1.6,6.8,23],[89,-.65,6.8,29.6],
    [93,-.6,5.05,33.7],[100,-2.15,3.4,30.8],
    [108,-1.0,3.4,18.7],[132,-1,3.4,18.7]],t,.8);
  p1.rotation.y=(1-E(98,99.3,t))*-Math.PI*.52;
  classroomDoor.rotation.y=-Math.PI*.57;
  claraPhone.visible=t>=111;
  dantePhone.visible=t>=57&&t<64;
  for(let i=0;i<extras.length;i++){
    const model=extras[i];
    const x=-15+i%5*3,z=-8+Math.floor(i/5)*5;
    const start=97+i%5*.65+(i>=6?2.1:0);
    const dx=i%2?3.8:-2.7;
    body(model,[[0,x,0,z],[start,x,0,z],
      [start+5,x+dx,0,z+8+(i%3)*1.1],
      [start+13,x+dx*1.5,0,z+18+(i%3)*1.1],
      [134,x+dx*1.5,0,z+18+(i%3)*1.1]],t,i*.35);
  }
  if(draw)renderer.render(scene,camera);
  else scene.updateMatrixWorld(true);
}
window.__v04World={seek,scene,camera,renderer,identities};
seek(0);
