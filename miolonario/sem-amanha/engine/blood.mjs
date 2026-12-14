// Sem Amanhã: efeitos fictícios estilizados, não gráficos. Three.js injetado pelo chamador.
function rng(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return ()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^(h>>>15),1|h);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;}}

function createBloodPuddle(T,{seed="puddle",radius=.12,color=0x65151b}={}){
 const r=rng(seed),n=24,vertices=[0,.002,0],indices=[];
 for(let i=0;i<n;i++){let a=i*2*Math.PI/n,k=radius*(.78+r()*.22);vertices.push(Math.cos(a)*k,.002,Math.sin(a)*k*.72);indices.push(0,1+(i+1)%n,1+i);}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();return new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.7,side:T.DoubleSide}));
}

function createBloodBurst(T,{seed="burst",count=16,duration=.48,origin=[0,0,0],direction=[0,0,1],intensity=.65}={}){
 count=Math.min(36,Math.max(1,Math.floor(count)));duration=Math.max(.1,Math.min(.8,duration));intensity=Math.max(0,Math.min(1,intensity));
 const r=rng(seed),g=new T.SphereGeometry(1,7,5),m=new T.MeshStandardMaterial({color:0x761923,roughness:.66}),mesh=new T.InstancedMesh(g,m,count),dummy=new T.Object3D(),dir=new T.Vector3(...direction).normalize();
 const particles=Array.from({length:count},()=>({x:(dir.x+(r()-.5)*.7)*intensity,y:(dir.y+.25+r()*.65)*intensity,z:(dir.z+(r()-.5)*.7)*intensity,s:.004+r()*.012,delay:r()*.055}));
 mesh.frustumCulled=false;
 function seek(t){mesh.visible=t>=0&&t<=duration;if(!mesh.visible)return;for(let i=0;i<count;i++){const p=particles[i],a=Math.max(0,t-p.delay),s=t<p.delay?0:p.s*Math.max(0,1-a/duration);dummy.position.set(origin[0]+p.x*a,origin[1]+p.y*a-1.8*a*a,origin[2]+p.z*a);dummy.scale.set(s,s*1.4,s);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);}mesh.instanceMatrix.needsUpdate=true;}
 seek(-1);return {mesh,seek,dispose(){g.dispose();m.dispose();}};
}

function spawnStylizedHit(T,options={}){return createBloodBurst(T,options);}
export {createBloodPuddle,createBloodBurst,spawnStylizedHit};
