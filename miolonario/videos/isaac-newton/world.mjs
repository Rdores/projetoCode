import * as THREE from './assets/runtime/three.module.js';
import { createSvgBillboard } from './svg-billboard.mjs';
import { svg } from './assets/runtime/project-data.mjs';

const joints = {
  hipL:[128,332], kneeL:[131,393], footL:[131,444],
  hipR:[190,332], kneeR:[189,393], footR:[189,444],
  armL:[103,221], elbowL:[79,281], handL:[77,326],
  armR:[216,220], elbowR:[238,282], handR:[249,325],
  head:[154,200], eyeL:[132,129], eyeR:[183,129],
  browL:[131,112], browR:[185,111], mouth:[159,166],
};
const sphere = new THREE.SphereGeometry(1, 18, 12);
const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
const materials = new Map();

function solid(parent, color, geometry, position, scale) {
  if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color }));
  const mesh = new THREE.Mesh(geometry, materials.get(color));
  mesh.position.set(...position);
  mesh.scale.set(...scale);
  parent.add(mesh);
  return mesh;
}

const ball = (p,c,x,y,z,w,h,d) => solid(p,c,sphere,[x,y,z],[w,h,d]);
const box = (p,c,x,y,z,w,h,d) => solid(p,c,boxGeometry,[x,y,z],[w,h,d]);

function shadow(parent, x, z, width, depth) {
  ball(parent,'#4d8951',x,0.013,z,width,0.009,depth);
}

function tree(parent, x, z, size, autumn = false) {
  const tree = new THREE.Group();
  parent.add(tree);
  tree.position.set(x,0,z);
  tree.scale.setScalar(size);
  shadow(tree,0,0,1.5,0.68);
  const trunk = new THREE.CylinderGeometry(0.19,0.32,3.4,10);
  solid(tree,'#855139',trunk,[0,1.67,0],[1,1,1]).rotation.z = -0.10;
  solid(tree,'#9e6541',trunk,[0.53,2.55,0],[0.66,0.57,0.67]).rotation.z = -0.9;
  solid(tree,'#855139',trunk,[-0.49,2.62,-0.04],[0.61,0.58,0.71]).rotation.z = 0.75;
  const colors = autumn ? ['#ee9e39','#eebd4d','#d7763b'] : ['#319454','#6aba46','#a9d75b'];
  for (const [index, x, y, z, w, h] of [
    [0,-1.05,3.55,0,1.04,0.78],[1,0.07,3.94,-0.17,1.3,0.97],[0,1.04,3.67,-0.2,1.02,0.79],
    [1,0.75,4.29,0.1,0.72,0.71],[2,-0.35,4.46,0.12,0.93,0.74],
  ]) ball(tree,colors[index],x,y,z,w,h,0.83);
}

function house(p,x,z,w=2.4, height=2.15, college=false) {
  const g = new THREE.Group();
  g.position.set(x,0,z);
  p.add(g);
  const trim = college ? '#916646' : '#64473e';
  box(g,college?'#e8b272':'#f2d59a',0,height/2,0,w,height,1.55);
  const roof = new THREE.Shape();
  roof.moveTo(-w*0.56,0); roof.lineTo(0,0.78); roof.lineTo(w*0.56,0); roof.closePath();
  const roofMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(roof,{depth:1.76,bevelEnabled:false}),
    new THREE.MeshLambertMaterial({color:college?'#2d6461':'#994f3b'}));
  roofMesh.position.set(0,height,-0.88);
  g.add(roofMesh);
  box(g,trim,-w*0.31,height+0.48,-0.27,0.25,0.93,0.26);
  for (const x of [-w*0.43,w*0.43]) box(g,trim,x,height/2,0.79,0.096,height,0.07);
  box(g,trim,0,height*0.59,0.8,w,0.085,0.08);
  for (const x of [-w*0.28,w*0.28]) {
    box(g,'#453a39',x,height*0.74,0.81,0.47,0.52,0.08);
    box(g,'#89c1bb',x,height*0.74,0.86,0.37,0.40,0.03);
    box(g,trim,x,height*0.74,0.88,0.036,0.4,0.03);
    box(g,trim,x,height*0.74,0.88,0.38,0.036,0.04);
  }
  const leaves = [];
  box(g,'#324348',0,0.59,0.8,0.87,1.19,0.10);
  for (const side of [-1,1]) {
    const hinge = new THREE.Group();
    hinge.position.set(side*0.41,0,0.89);
    g.add(hinge);
    box(hinge,trim,-side*0.205,0.57,0,0.411,1.14,0.07);
    for (let row=0; row<3; row++) box(hinge,'#c98d57',-side*0.20,0.25+row*0.33,0.047,0.3,0.034,0.035);
    leaves.push(hinge);
  }
  return leaves;
}

function ground(scene, color) {
  scene.background = new THREE.Color(color);
  scene.fog = new THREE.Fog(color,11,33);
  box(scene,'#92c66a',0,-0.11,0,65,0.21,60);
  scene.add(new THREE.HemisphereLight('#fff2cf','#88b7b7',2.13));
  const key = new THREE.DirectionalLight('#fff0cc',1.6);
  key.position.set(-4,7,6);
  scene.add(key);
  for (let i=0;i<13;i++) {
    ball(scene,i%2?'#7fba76':'#5f9d69',-20+i*3.3,-0.9,-12-(i%3)*2,4.1,2.5+(i%4)*0.45,3.4);
  }
  for (let i=0;i<27;i++) {
    const x = Math.sin(i*23.832)*8;
    const z = Math.cos(i*87.13)*6;
    if (Math.abs(x)<1.1) continue;
    for (let blade=0; blade<3; blade++) {
      const grass = ball(scene,blade===0?'#527d46':'#68a353',x+blade*0.066,0.075,z,0.022,0.12,0.027);
      grass.rotation.z=(blade-1)*0.27;
    }
  }
}

function actor(scene, x, z, height, kind = 'newton') {
  let source = svg;
  if (kind === 'child') {
    source = source.replaceAll('#bd633b','#48928a').replaceAll('#a45132','#337878')
      .replace('M88 120Q72 73 110 47Q153 15 201 44Q241 56 235 112Q249 151 231 173Q241 192 218 211Q194 217 182 187L123 173Q119 208 97 211Q74 210 79 191Q60 180 76 161Q66 141 88 120Z',
        'M85 124Q71 75 110 47Q153 15 201 44Q241 56 235 112L224 156Q204 176 186 174L111 159Q76 151 85 124Z')
      .replace('M92 152Q111 173 90 191M225 151Q208 177 220 191','M92 137L94 147M225 140L221 150');
  }
  if (kind === 'mother') {
    source = source.replaceAll('#bd633b','#792d53').replaceAll('#a45132','#58264e')
      .replace('<g id="head">','<path fill="#793053" d="M116 294H204L241 451Q162 470 85 451Z"/><g id="head">')
      .replace('<g id="browL">','<path fill="#fff0cb" d="M87 117Q74 72 113 45Q162 22 202 55Q218 66 224 96Q204 93 186 76Q168 57 144 69Q113 83 95 120Z"/><g id="browL">');
  }
  const rig = createSvgBillboard(source,joints,{height,sole:467,paddingX:98,resolution:1.35});
  rig.actor.position.set(x,0,z);
  scene.add(rig.actor);
  shadow(scene,x,z,height*0.25,height*0.16);
  return rig;
}

export function makeWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
  renderer.setSize(720,1280,false);
  const camera = new THREE.PerspectiveCamera(36,720/1280,0.1,75);
  const orchard = new THREE.Scene();
  ground(orchard,'#95dfda');
  tree(orchard,-1.23,-0.34,1.1);
  for (const n of [-6,-3.5,2.5,5]) tree(orchard,n,-4-Math.abs(n)*0.53,0.73);
  ball(orchard,'#a19b73',-0.18,0.19,-0.14,0.63,0.29,0.34);
  const seated = actor(orchard,-0.22,0.28,2.25);
  for (const [x,z] of [[1.25,-0.4],[0.8,-1.6],[-2.2,0.7]]) ball(orchard,'#fdcf56',x,0.085,z,0.08,0.065,0.08);

  const village = new THREE.Scene();
  ground(village,'#a7e3df');
  box(village,'#e3bd84',-0.25,0.01,0,1.8,0.02,10);
  house(village,-0.25,-1.42,2.75,2.4);
  house(village,2.63,-4.9,2.15,1.91);
  house(village,-3.12,-4,2.25,2.03);
  tree(village,2,-2.6,0.64,true);
  const child = actor(village,-0.75,0.85,1.39,'child');
  const mother = actor(village,0.43,0.38,2.05,'mother');

  const campus = new THREE.Scene();
  ground(campus,'#92dbdf');
  box(campus,'#dcb581',0,0.01,0,3.6,0.022,12);
  const gate = house(campus,0,-0.99,3.35,2.8,true);
  for (const x of [-3,3]) {
    house(campus,x,-2.8,2.6,2.4,true);
    tree(campus,x*1.7,-2,0.83,true);
  }
  const student = actor(campus,-0.75,0.66,2.05);
  const returnee = actor(orchard,0.39,0.45,2.25);

  return {
    camera, orchard, seated, village, child, mother, campus, gate, student, returnee,
    project(x,y,z) {
      const point = new THREE.Vector3(x,y,z).project(camera);
      return [(point.x+1)*360,(1-point.y)*640];
    },
    paint(scene, actors, position, target) {
      camera.position.set(...position);
      camera.lookAt(...target);
      camera.updateMatrixWorld();
      for (const rig of actors) rig.drawFacing(camera);
      renderer.render(scene,camera);
    },
  };
}
