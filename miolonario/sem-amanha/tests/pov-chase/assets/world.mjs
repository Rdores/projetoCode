import * as T from "./runtime.mjs";

// A single straight corridor, +Z travel. All evaluation is from absolute time.
export const GEOMETRY={
  width:5.4,length:32,lucasX:-.83,claraX:-.38,infectedX:-2.03,
  claraLead:3.9,infectedLead:.9,lucasSpeed:2.8,claraSpeed:2.8,infectedSpeed:3.15,
  bodyRadius:.30,wallClearance:.19
};
const ease=(a,b,t)=>{let u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const color=(c,rough=.88)=>new T.MeshStandardMaterial({color:c,roughness:rough,metalness:.02});

function architecture(scene){
  const stone=color(0xb9c8c0),rib=color(0xd5dfd5),tiles=[color(0x777f77),color(0x909689)],
    trim=color(0x1d615b,.52),plaster=color(0xc9d4cd),windowFrame=color(0x374845,.48),
    door=color(0x315964,.55),glass=new T.MeshPhysicalMaterial({
      color:0x9ac7cc,roughness:.2,metalness:.12,transparent:true,opacity:.38,
      side:T.DoubleSide,depthWrite:false
    });
  const box=(name,x,y,z,w,h,d,m)=>{
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.name=name;
    mesh.position.set(x,y,z);mesh.receiveShadow=true;scene.add(mesh);return mesh;
  };
  const floor=box("terrazzo floor",0,-.07,12,5.4,.14,32,stone);
  floor.material=tiles[0];
  box("ceiling",0,3.47,12,5.4,.13,32,plaster);
  for(const side of [-1,1]){
    const x=side*2.7;
    box(`${side} wall`,x,1.67,12,.14,3.4,32,plaster);
    box(`${side} baseboard`,side*2.61,.13,12,.045,.25,32,trim);
    box(`${side} handrail`,side*2.56,1.03,12,.07,.085,32,trim);
    for(let z=-2;z<=26;z+=4){
      box("structural pilaster",side*2.55,1.71,z,.19,3.42,.26,rib);
      if(side===1){
        box("classroom door frame",2.55,1.24,z+1.75,.08,2.48,1.38,windowFrame);
        box("classroom door",2.49,1.18,z+1.75,.055,2.36,1.16,door);
        box("door window",2.44,1.65,z+1.75,.025,.57,.42,glass);
        box("door handle",2.39,1.12,z+1.34,.075,.045,.18,rib);
      }else{
        box("window reveal", -2.60,2.18,z+1.62,.12,1.48,2.8,windowFrame);
        box("glass pane",-2.56,2.18,z+1.62,.04,1.33,2.66,glass);
        box("mullion",-2.51,2.18,z+1.62,.045,1.40,.05,windowFrame);
        box("sun stripe",-2.49,2.98,z+1.62,.045,.04,2.76,rib);
      }
      box("floor seam",0,.009,z,5.1,.007,.02,rib);
      for(let col=-2;col<=2;col++){
        box("floor joint",col*.98,.012,z+1.86,.015,.006,3.65,tiles[1]);
      }
    }
  }
  const sign=(text,z,left=true)=>{
    const canvas=document.createElement("canvas");canvas.width=512;canvas.height=160;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#e8e1c5";ctx.fillRect(0,0,512,160);
    ctx.fillStyle="#1d4949";ctx.font="bold 55px Arial";
    ctx.fillText(text,28,99);
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
    const m=new T.Mesh(new T.PlaneGeometry(1.52,.46),
      new T.MeshBasicMaterial({map:texture,side:T.DoubleSide}));
    m.position.set(left?-2.495:2.495,2.67,z);
    m.rotation.y=left?Math.PI/2:-Math.PI/2;scene.add(m);
  };
  sign("BLOCO C  →",3,false);sign("SALA 207",11,false);
  sign("SAÍDA  →",20,true);
  for(let z=-1;z<=25;z+=4){
    box("luminaire bezel",0,3.39,z,1.95,.05,.34,windowFrame);
    const panel=box("luminaire",0,3.36,z,1.80,.012,.24,
      new T.MeshBasicMaterial({color:z<12?0xffe2b8:0xdcf4ed}));
    panel.material.toneMapped=false;
  }
  box("emergency cabinet",2.35,.9,16,.35,1.55,.9,color(0x9f443a));
  box("emergency pictogram",2.14,1.46,16,.03,.36,.48,color(0xf1d8b8));
  const daylight=new T.DirectionalLight(0xffddb2,3.2);daylight.position.set(-4,8,8);scene.add(daylight);
  scene.add(new T.HemisphereLight(0xcbe7e5,0x475b5d,2.4));
  const pool=new T.PointLight(0x7ee3d1,19,8,2);pool.position.set(1.9,2.8,15);scene.add(pool);
  scene.background=new T.Color(0x7a9e9a);
}

function classify(mesh,{pov=false,infected=false}={}){
  if(!mesh.isSkinnedMesh)return;
  const geo=mesh.geometry.clone();
  const idx=geo.getIndex(),skin=geo.getAttribute("skinIndex"),weights=geo.getAttribute("skinWeight");
  if(!idx||!skin||!weights)return;
  const buckets=[[],[],[],[],[]];
  const boneName=i=>mesh.skeleton.bones[i]?.name?.toLowerCase()||"";
  const segment=v=>{
    let best=0,weight=0;
    for(let k=0;k<4;k++)if(weights.getComponent(v,k)>weight){
      weight=weights.getComponent(v,k);best=skin.getComponent(v,k);
    }
    const n=boneName(best);
    if(pov&&!/upperarm|lowerarm|finger|thumb|hand/.test(n))return 5;
    if(/head|neck|jaw|eye|finger|thumb|hand/.test(n))return 0;
    if(/foot|toe/.test(n))return 4;
    if(/thigh|calf|pelvis/.test(n))return 2;
    if(/lowerarm/.test(n))return infected?0:3;
    return 1;
  };
  for(let i=0;i<idx.count;i+=3){
    const a=idx.getX(i),b=idx.getX(i+1),c=idx.getX(i+2);
    const types=[segment(a),segment(b),segment(c)];
    const kind=types.sort((x,y)=>x-y)[1];
    if(kind<5&&(!pov||kind===0||kind===1||kind===3))
      buckets[kind].push(a,b,c);
  }
  const combined=buckets.flat();
  geo.setIndex(combined);
  geo.clearGroups();let offset=0;
  for(let k=0;k<buckets.length;k++){geo.addGroup(offset,buckets[k].length,k);offset+=buckets[k].length;}
  mesh.geometry=geo;
  const original=Array.isArray(mesh.material)?mesh.material[0]:mesh.material;
  mesh.material=[
    original.clone(),
    color(infected?0x4f5851:0xb88341),
    color(infected?0x3c4944:0x374343),
    color(infected?0x626c62:0xc19053),
    color(0x222e30,.54)
  ];
  if(infected)mesh.material[0].color.setHex(0x8fba99);
  mesh.castShadow=!pov;
}

function styleCharacter(root,kind){
  const pov=kind==="lucas",infected=kind==="infected";
  root.traverse(node=>{
    if(node.isSkinnedMesh){
      if(pov)node.visible=false;
      else if(/superhero_/i.test(node.name))classify(node,{infected});
      else {
        node.material=node.material.clone();
        if(/Eyebrows/.test(node.name))node.material.color.setHex(infected?0x384a40:0x513b2d);
      }
    }
    else if(node.isMesh){
      if(pov){node.visible=false;return;}
      node.material=node.material.clone();
      if(/hair/i.test(node.name))node.material.color.setHex(infected?0x3b4c43:0x5e4432);
      node.castShadow=!pov;
    }
  });
  const head=root.getObjectByName("Head");
  if(head&&!pov&&!infected){
    const locks=color(0x513b2d,.82);
    const skull=new T.Mesh(new T.SphereGeometry(1,20,12,0,Math.PI*2,0,Math.PI*.52),locks);
    skull.scale.set(.148,.16,.14);
    skull.position.set(0,.115,-.018);
    head.add(skull);
    for(const side of [-1,1]){
      for(let i=0;i<4;i++){
        const x=side*(.078+i*.016),z=-.09+i*.024;
        const line=new T.CatmullRomCurve3([
          new T.Vector3(x,.13,z),
          new T.Vector3(x+side*.02,-.005,z-.045),
          new T.Vector3(x+side*.016,-.16,z-.062),
          new T.Vector3(x+side*.042,-.29,z-.05)
        ]);
        head.add(new T.Mesh(new T.TubeGeometry(line,10,.011+i*.002,5,false),locks));
      }
    }
  }
  return root;
}

function makePOVArms(camera){
  // Shoulder-to-finger foreground is attached to Lucas's moving camera
  // rather than torn from the skin-weighted torso geometry.
  const sleeve=color(0x344f43,.94),skin=color(0xc68f68,.96),cuff=color(0x233c34,.86);
  const between=(group,name,a,b,r0,r1,material)=>{
    const va=new T.Vector3(...a),vb=new T.Vector3(...b),delta=new T.Vector3().subVectors(vb,va);
    const mesh=new T.Mesh(new T.CylinderGeometry(r1,r0,delta.length(),12,1),material);
    mesh.name=name;mesh.position.copy(va).add(vb).multiplyScalar(.5);
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
    group.add(mesh);
  };
  const arms=[];
  for(const side of [-1,1]){
    const pivot=new T.Group();pivot.name=`Lucas POV ${side<0?"left":"right"} arm`;
    pivot.position.set(side*.29,-.78,-.08);camera.add(pivot);arms.push(pivot);
    between(pivot,"sleeve from off-frame",[side*.21,-.50,.28],[side*.035,.08,-.47],.13,.098,sleeve);
    between(pivot,"wrist cuff",[side*.035,.075,-.47],[side*.028,.12,-.55],.105,.085,cuff);
    between(pivot,"anatomical forearm",[side*.028,.12,-.54],[side*.013,.20,-.78],.086,.059,skin);
    const palm=new T.Mesh(new T.SphereGeometry(1,12,8),skin);
    palm.name="palm";palm.position.set(side*.01,.208,-.84);
    palm.scale.set(.071,.032,.094);pivot.add(palm);
    for(let finger=0;finger<4;finger++){
      const x=side*.01+(finger-1.5)*.029;
      between(pivot,"finger "+finger,[x,.214,-.89],
        [x+(finger-1.5)*.003,.215,-.958+(finger===0||finger===3?.01:0)],
        .012,.007,skin);
    }
    between(pivot,"thumb",[side*.075,.19,-.83],[side*.088,.16,-.925],.018,.011,skin);
  }
  return arms;
}

export async function createWorld(canvas){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true,
    powerPreference:"high-performance"});
  renderer.setPixelRatio(1);renderer.setSize(720,1280,false);
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.45;
  const scene=new T.Scene();architecture(scene);
  const camera=new T.PerspectiveCamera(74,720/1280,.045,80);
  scene.add(camera);
  const arms=makePOVArms(camera);
  const loader=new T.GLTFLoader();
  const [f,m]=await Promise.all([
    loader.loadAsync("assets/rig/clara.glb"),
    loader.loadAsync("assets/rig/lucas.glb")
  ]);
  // Match centimetre-independent model scale to each persistent identity.
  const height=root=>{
    root.updateMatrixWorld(true);
    const bbox=new T.Box3().setFromObject(root);
    return bbox.max.y-bbox.min.y;
  };
  const realClara=height(f.scene),realLucas=height(m.scene);
  const clara=styleCharacter(f.scene,"clara");
  const infected=styleCharacter(T.cloneSkinned(m.scene),"infected");
  const lucas=styleCharacter(m.scene,"lucas");
  for(const group of [clara,lucas,infected])scene.add(group);
  const realInfected=realLucas;
  clara.scale.setScalar(1.66/realClara);
  lucas.scale.setScalar(1.77/realLucas);
  infected.scale.setScalar(1.75/realInfected);
  // The Quaternius armature faces +Z in this exported mesh. All three run +Z.
  const facing=0;
  for(const group of [clara,lucas,infected])group.rotation.y=facing;
  const runClip=f.animations.find(a=>a.name==="Sprint_Loop");
  const maleRun=m.animations.find(a=>a.name==="Sprint_Loop");
  if(!runClip||!maleRun)throw Error("Rigged sprint clip missing");
  const mixers=[new T.AnimationMixer(clara),new T.AnimationMixer(lucas),new T.AnimationMixer(infected)];
  mixers[0].clipAction(runClip).play();
  mixers[1].clipAction(maleRun).play();
  mixers[2].clipAction(maleRun).play();
  // SetTime is absolute and idempotent: snapshot 4→0→2 returns identical poses.
  function renderAt(time){
    const t=Math.max(0,Math.min(5,time));
    mixers[0].setTime(t+.13);mixers[1].setTime(t+.05);mixers[2].setTime(t+.32);
    const move=GEOMETRY.lucasSpeed*t;
    clara.position.set(GEOMETRY.claraX,0,GEOMETRY.claraLead+GEOMETRY.claraSpeed*t);
    lucas.position.set(GEOMETRY.lucasX,0,move);
    // A measured lateral lane change reveals the pursuer without teleporting
    // it or panning the camera 180 degrees.
    infected.position.set(GEOMETRY.infectedX+.38*ease(.22,1.75,t),0,
      GEOMETRY.infectedLead+GEOMETRY.infectedSpeed*t);
    const glance=ease(1.25,1.92,t)*(1-ease(2.84,3.65,t));
    const head=clara.getObjectByName("Head"),spine=clara.getObjectByName("spine_03");
    if(head)head.rotation.y=-glance*1.35;
    if(spine)spine.rotation.y=-glance*.55;
    const bob=Math.sin(2*Math.PI*t/.667)*.025;
    camera.position.set(GEOMETRY.lucasX,1.66+bob,move-.22);
    const yaw=.04+.18*ease(.6,1.60,t)-.14*ease(3.2,4.15,t);
    // PerspectiveCamera's local forward is -Z, while travel is +Z.
    camera.rotation.set(-.13+Math.sin(2*Math.PI*t/.667)*.009,
      Math.PI+yaw,Math.sin(2*Math.PI*t/.667)*.005,"YXZ");
    const cadence=Math.sin(t*2*Math.PI/.667);
    arms[0].rotation.x=.19*cadence;
    arms[1].rotation.x=-.19*cadence-.12*ease(3.45,4.1,t)*(1-ease(4.5,4.9,t));
    renderer.render(scene,camera);
  }
  renderAt(0);
  function measureAt(t){
    renderAt(t);
    return Object.fromEntries([["clara",clara],["lucas",lucas],["infected",infected]]
      .map(([name,group])=>{
        group.updateMatrixWorld(true);
        const bounds=new T.Box3().setFromObject(group,true);
        const feet=["foot_l","foot_r"].map(n=>{
          const bone=group.getObjectByName(n);
          return bone?.getWorldPosition(new T.Vector3()).toArray()||null;
        });
        return [name,{center:group.position.toArray(),
          min:bounds.min.toArray(),max:bounds.max.toArray(),feet}];
      }));
  }
  return {renderAt,scene,camera,renderer,clara,lucas,infected,
    measureAt,
    measurements:{sourceClaraHeight:realClara,sourceLucasHeight:realLucas,sourceInfectedHeight:realInfected}};
}
