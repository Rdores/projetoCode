// Prototype procedural 3D. Three.js is injected by the caller; +Y up, +Z front, meters.
function seedOf(s){let h=2166136261;for(const c of String(s)){h=Math.imul(h^c.charCodeAt(0),16777619)}return h>>>0}

function rng(seed){let x=seedOf(seed);return ()=>{x=(x+0x6D2B79F5)|0;let t=Math.imul(x^(x>>>15),1|x);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296}}

function describe(id,options={}){const r=rng(id),pick=a=>a[Math.floor(r()*a.length)];return {schema:1,id:String(id),height:Math.round((1.52+r()*.42)*100)/100,build:.85+r()*.3,skin:pick([0xe2b38b,0xb9815d,0x85543c,0x5e3827,0xf1c8a8]),hair:pick([0x241b18,0x4c3022,0x92643a,0x171719]),hairStyle:pick(["short","curly","long","bald"]),shirt:pick([0x647c86,0x89534d,0x456b51,0xd3ae6e,0x50545d,0xb9b4a3]),pants:pick([0x283744,0x4b4540,0x314b54]),...options,id:String(id),schema:1}}

function crowd(id,count,options={}){if(!Number.isInteger(count)||count<0||count>500)throw Error("count must be 0..500");return Array.from({length:count},(_,i)=>describe(`${id}-${String(i+1).padStart(3,"0")}`,options))}

function buildCharacter(T,d,{detail="near"}={}) {
 const group=new T.Group();group.name=d.id;group.userData.character={...d};const mats=new Map();
 const mat=c=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.88}));return mats.get(c)};
 const geo=new T.SphereGeometry(1,detail==="far"?6:12,detail==="far"?4:8);
 const ell=(parent,name,x,y,z,sx,sy,sz,c)=>{const m=new T.Mesh(geo,mat(c));m.name=name;m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m};
 const joint=(parent,name,x,y,z)=>{const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g};
 const b=d.build,skin=d.skin,shirt=d.shirt,pants=d.pants;
 const pelvis=joint(group,"pelvis",0,.91,0);
 ell(pelvis,"hips",0,0,0,.17*b,.13,.115,pants);
 const torso=joint(pelvis,"torso",0,.11,0);
 ell(torso,"shirt",0,.22,0,.205*b,.30,.13,shirt);
 ell(torso,"neck",0,.52,0,.058,.085,.056,skin);
 const head=joint(torso,"head",0,.60,0);
 ell(head,"face",0,.105,0,.12,.155,.115,skin);
 ell(head,"jaw",0,.037,.022,.087,.078,.088,skin);
 ell(head,"nose",0,.10,.114,.026,.041,.035,skin);
 for(const s of [-1,1]){
 ell(head,"ear",s*.119,.10,0,.024,.039,.024,skin);
 if(detail!=="far"){ell(head,"eye",s*.044,.13,.100,.027,.016,.017,0xe7e2d6);ell(head,"pupil",s*.044,.13,.115,.010,.011,.006,0x242323);ell(head,"brow",s*.044,.159,.104,.032,.008,.009,d.hair)}
 }
 ell(head,"mouth",0,.045,.104,.037,.007,.009,0x754e42);
 if(d.hairStyle!=="bald"){
 ell(head,"hair-base",0,.215,-.015,.124,.075,.115,d.hair);
  if(d.hairStyle==="long"){
   ell(head,"back-hair",0,.035,-.065,.145,.30,.095,d.hair);
   for(const side of [-1,1]){
    ell(head,"face-framing-hair",side*.115,.047,.065,.044,.21,.058,d.hair);
    ell(head,"shoulder-hair",side*.12,-.10,-.015,.055,.16,.073,d.hair);
   }
   ell(head,"fringe",0,.218,.074,.108,.040,.064,d.hair);
  }
 const r=rng(d.id+":hair"),n=detail==="far"?0:d.hairStyle==="curly"?26:12;
 for(let i=0;i<n;i++){const a=r()*Math.PI*2,rad=Math.sqrt(r())*.096;let m=ell(head,"hair-lock",Math.cos(a)*rad,.23+r()*.028,Math.sin(a)*rad-.012,.026+r()*.024,.021+r()*.029,.028+r()*.025,d.hair);m.rotation.z=r()-.5;}
 }
 for(const s of [-1,1]){
 const side=s<0?"L":"R";
 const arm=joint(torso,"arm"+side,s*.20*b,.41,0);ell(arm,"sleeve",s*.028,-.065,0,.081,.119,.078,shirt);ell(arm,"upperArm",s*.036,-.16,0,.052,.13,.052,skin);
  const elbow=joint(arm,"elbow"+side,s*.04,-.25,0);ell(elbow,"forearm",0,-.115,0,.046,.13,.046,skin);ell(elbow,"hand",0,-.245,0,.044,.061,.032,skin);
  if(detail!=="far")for(let finger=0;finger<4;finger++)
   ell(elbow,"finger",-.032+finger*.021,-.299,0,.009,.030-(finger===3?.007:0),.012,skin);
  arm.rotation.z=s*.12;
 const leg=joint(pelvis,"leg"+side,s*.095*b,-.025,0);ell(leg,"thigh",0,-.20,0,.082,.225,.09,pants);const knee=joint(leg,"knee"+side,0,-.41,0);ell(knee,"shin",0,-.19,0,.063,.21,.067,pants);ell(knee,"shoe",0,-.41,.045,.074,.064,.126,0x292927);
 }
 group.scale.setScalar(d.height/1.80);return group;
}

function poseCharacter(g,t,state="idle",phase=0){const get=n=>g.getObjectByName(n),w=state==="run"?10:5,amp=state==="run"?.8:state==="walk"?.45:0;for(const [i,side] of ["L","R"].entries()){let x=Math.sin(t*w+phase+i*Math.PI);get("arm"+side).rotation.x=-x*amp;get("leg"+side).rotation.x=x*amp;get("knee"+side).rotation.x=Math.max(0,-x)*amp;get("elbow"+side).rotation.x=-amp*.35;}get("head").rotation.y=Math.sin(t*1.4+phase)*.06;g.rotation.z=state==="down"?Math.PI/2:0;g.position.y=state==="down"?.14:0;}
export {describe,crowd,buildCharacter,poseCharacter};
