// Lightweight scene blocks; no external asset downloads. +Y up, meters.
export function createCampusRoom(T,{width=8,depth=7,height=3.1,doorWidth=1.2}={}){
 if(width<4||depth<3||height<2.5||doorWidth<=0||doorWidth>=width-1)throw Error("Invalid room dimensions");
 const root=new T.Group();root.name="campus-room-base";
 const geo=new T.BoxGeometry(1,1,1);
 const materials={floor:new T.MeshStandardMaterial({color:0x9c9b8e,roughness:.84}),wall:new T.MeshStandardMaterial({color:0xc6c8b8,roughness:.9}),trim:new T.MeshStandardMaterial({color:0x64716d,roughness:.9}),ceiling:new T.MeshStandardMaterial({color:0xd5d5ca,roughness:.9})};
 function box(name,x,y,z,w,h,d,mat){const m=new T.Mesh(geo,materials[mat]);m.name=name;m.position.set(x,y,z);m.scale.set(w,h,d);root.add(m);return m;}
 box("floor",0,-.08,0,width,.16,depth,"floor");
 box("ceiling",0,height+.06,0,width,.12,depth,"ceiling");
 box("left-wall",-width/2,height/2,0,.15,height,depth,"wall");
 box("right-wall",width/2,height/2,0,.15,height,depth,"wall");
 box("back-wall",0,height/2,-depth/2,width,height,.15,"wall");
 const side=(width-doorWidth)/2;
 for(const sign of [-1,1])box("front-wall-"+sign,sign*(doorWidth/2+side/2),height/2,depth/2,side,height,.15,"wall");
 box("door-header",0,(height+2.12)/2,depth/2,doorWidth,height-2.12,.15,"wall");
 for(const sign of [-1,1])box("baseboard-"+sign,sign*(width/2-.085),.08,0,.035,.16,depth,"trim");
 root.userData.layout={width,depth,height,anchors:{entry:[0,0,depth/2],front:[0,0,-depth/2+.8],camera:[0,1.65,depth/2-1]}};
 return root;
}
export function createCorridor(T,{length=14,width=2.6,height=3.1}={}){
 if(length<2||width<1.8||height<2.5)throw Error("Invalid corridor dimensions");
 const root=new T.Group();root.name="campus-corridor-base";
 const g=new T.BoxGeometry(1,1,1),wall=new T.MeshStandardMaterial({color:0xb8bcb0,roughness:.9}),floor=new T.MeshStandardMaterial({color:0x92948c,roughness:.85});
 const box=(x,y,z,w,h,d,m)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);a.scale.set(w,h,d);root.add(a);};
 box(0,-.08,0,width,.16,length,floor);box(0,height+.06,0,width,.12,length,wall);
 for(const s of [-1,1])box(s*width/2,height/2,0,.15,height,length,wall);
 root.userData.layout={length,width,height,anchors:{start:[0,0,-length/2],end:[0,0,length/2]}};return root;
}
