import {describe,buildCharacter} from "./characters.mjs";
// Original fictional wardrobe presets; visual only. One character rig, multiple roles.
function castPreset(id){
 const cast={
 lucas:{height:1.77,build:.97,skin:0xc68f68,hair:0x29211e,hairStyle:"curly",shirt:0x344f43,pants:0x283744},
 dante:{height:1.81,build:1.06,skin:0xd4a17d,hair:0x4c3022,hairStyle:"short",shirt:0x713b42,pants:0x353b43},
 clara:{height:1.66,build:.89,skin:0xd6a382,hair:0x513628,hairStyle:"long",shirt:0xc49a48,pants:0x4b4540}
 };if(!cast[id])throw Error("Unknown cast id");return {id,...cast[id]};
}

function rolePreset(role){
 const roles={civilian:{},military:{shirt:0x566147,pants:0x4c5642,hairStyle:"short"},security:{shirt:0x344451,pants:0x28333c},medical:{shirt:0x9caeb0,pants:0x758c91},infected:{skin:0x86937b,shirt:0x555b55,pants:0x424844},infected_small:{height:1.58,build:.83,skin:0x89937c,shirt:0x66645c},infected_large:{height:1.94,build:1.24,skin:0x77836c,shirt:0x54554b}};if(!Object.hasOwn(roles,role))throw Error("Unknown role");return {...roles[role]};
}

function camouflage(T,seed=17){
 const n=32,buf=new Uint8Array(n*n*4),colors=[[65,76,56],[92,101,71],[121,118,86],[48,55,45]];
 let h=seed>>>0;const rnd=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296};
 const blocks=Array.from({length:18},()=>({x:rnd()*n,y:rnd()*n,r:2+rnd()*6,c:colors[Math.floor(rnd()*colors.length)]}));
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let c=colors[1];for(const b of blocks){let dx=Math.min(Math.abs(x-b.x),n-Math.abs(x-b.x)),dy=Math.min(Math.abs(y-b.y),n-Math.abs(y-b.y));if(dx*dx+dy*dy<b.r*b.r)c=b.c;}let k=(y*n+x)*4;buf.set([...c,255],k);}
 const tex=new T.DataTexture(buf,n,n,T.RGBAFormat);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestFilter;tex.needsUpdate=true;return tex;
}

function dressCharacter(T,group,role,{seed=17,detail="near",shared=null}={}){
 if(role==="civilian"||role.startsWith("infected"))return group;
 const resources=shared??{};const box=resources.box??(resources.box=new T.BoxGeometry(1,1,1)),sphere=resources.sphere??(resources.sphere=new T.SphereGeometry(1,10,6));
 const cache=resources.materials??(resources.materials=new Map());const material=(key,color,texture=null)=>{if(!cache.has(key))cache.set(key,new T.MeshStandardMaterial({color,roughness:.88,...(texture?{map:texture}:{})}));return cache.get(key)};
 const add=(parent,name,geo,mat,x,y,z,sx,sy,sz)=>{let m=new T.Mesh(geo,mat);m.name=name;m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m};
 const torso=group.getObjectByName("torso"),head=group.getObjectByName("head"),b=group.userData.character?.build??1;
 if(!torso||!head)throw Error("Character joints not found");
 if(role==="military"){
 const tex=detail==="far"?null:(resources.camo??(resources.camo=camouflage(T,seed)));
 const cloth=material("camo-"+detail,tex?0xffffff:0x566147,tex);
 group.traverse(o=>{if(o.isMesh&&["shirt","sleeve","hips","thigh","shin","upperArm","forearm"].includes(o.name))o.material=cloth;});
 const vest=material("vest",0x444b39),helmet=material("helmet",0x626951);
 add(torso,"costume-vest",box,vest,0,.23,.07,.34*b,.30,.13);
 add(head,"costume-helmet",sphere,helmet,0,.23,-.01,.151,.084,.144);
 // Hide hair underneath helmet; no real unit insignia.
 head.traverse(o=>{if(o.name.startsWith("hair")||o.name==="back-hair")o.visible=false;});
 if(detail!=="far")for(let i=0;i<3;i++)add(torso,"costume-pocket",box,vest,(i-1)*.10*b,.19,.15,.075,.10,.035);
 }else if(role==="security"){
 const mat=material("security-badge",0xb0a681);add(torso,"fictional-badge",box,mat,.09,.32,.132,.045,.045,.012);
 }else if(role==="medical"){
 const mat=material("medical-tag",0xe1e4df);add(torso,"costume-id",box,mat,.09,.30,.132,.04,.055,.012);
 }
 return group;
}
export {castPreset,rolePreset,dressCharacter};
export function buildCast(T,id,options={}){return buildCharacter(T,describe(id,castPreset(id)),options);}
export function buildRole(T,id,role,options={}){return dressCharacter(T,buildCharacter(T,describe(id,rolePreset(role)),options),role,options);}
