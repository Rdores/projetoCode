// Browser-level spatial diagnostic for the continuous-take prototype.
// Center-distance/swept-disc tests are necessary, not mesh-clipping proof.
import http from "node:http";
import {readFile,readdir} from "node:fs/promises";
import {homedir} from "node:os";
import {resolve,dirname,extname,join,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {createRequire} from "node:module";
const here=dirname(fileURLToPath(import.meta.url));
const require=createRequire(import.meta.url);
const puppeteer=require(resolve(here,"../../../library/pov-chase-rig/node_modules/puppeteer-core"));
const content={".html":"text/html",".mjs":"text/javascript",".js":"text/javascript",
  ".glb":"model/gltf-binary",".json":"application/json"};
const server=http.createServer(async(req,res)=>{
  const file=resolve(here,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname));
  if(file!==join(here,"index.html")&&!file.startsWith(here+sep)){
    res.writeHead(403);res.end();return;
  }
  try{
    const data=await readFile(file===here?join(here,"index.html"):file);
    res.writeHead(200,{"Content-Type":content[extname(file)]||"application/octet-stream"});
    res.end(data);
  }catch{res.writeHead(404);res.end();}
});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const chrome=join(homedir(),".cache/hyperframes/chrome/chrome-headless-shell");
let browser;
try{
  const versions=await readdir(chrome);
  browser=await puppeteer.launch({
    executablePath:process.env.HF_CHROME||join(chrome,versions.sort().at(-1),
      "chrome-headless-shell-linux64/chrome-headless-shell"),
    args:["--no-sandbox","--disable-dev-shm-usage","--enable-webgl",
      "--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]
  });
  const page=await browser.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/index.html`,
    {waitUntil:"domcontentloaded",timeout:60000});
  await page.waitForFunction(()=>Boolean(window.__v04World),{timeout:90000});
  const results=await page.evaluate(async(raysOnly)=>{
    const T=await import('./assets/runtime.mjs');
    const w=window.__v04World,subjects=["clara","dante","professor","stumbling student","pursuer"];
    const poses=[];
    const times=raysOnly?[25,29,35,40,42,43,44,45,46,48,83,84,85,86,87]:
      [...Array.from({length:307},(_,i)=>i/3),
      ...Array.from({length:101},(_,i)=>81+i/10)]
      .sort((a,b)=>a-b)
      .filter((t,i,arr)=>i===0||t-arr[i-1]>.00001);
    for(const t of times){
      w.seek(t,false);
      const p=Object.fromEntries(subjects.map(n=>[n,
        w.identities[n].model.position.toArray()]));
      const cam=w.camera.position.toArray();
      poses.push({t,p,cam});
    }
    const near=[],nearLucas=[],speed=[],vertical=[],rays=[],cameraClips=[];
    for(let i=1;i<poses.length;i++){
      const q=poses[i],prev=poses[i-1];
      // During the escape the group must remain in the same continuous space.
      if(q.t>=68&&q.t<=100){
        const d=Math.hypot(q.cam[0]-prev.cam[0],q.cam[1]-prev.cam[1],
          q.cam[2]-prev.cam[2]);
        if(d>(q.t-prev.t)*4.3+.04)speed.push({t:q.t,jumpMeters:d});
        if(q.t>91&&q.cam[1]<4.85)vertical.push({t:q.t,cameraY:q.cam[1]});
      }
      if(q.t>=68&&q.t<102){
        for(const name of subjects){
          const body=q.p[name], horizontal=Math.hypot(q.cam[0]-body[0],q.cam[2]-body[2]);
          if(horizontal<.58&&q.cam[1]-body[1]>-.15&&q.cam[1]-body[1]<2.1)
            nearLucas.push({t:q.t,character:name,distance:+horizontal.toFixed(3)});
        }
      }
      for(const [a,b] of [["clara","dante"],["clara","pursuer"],
        ["dante","pursuer"],["professor","stumbling student"]]){
        const A=q.p[a],B=q.p[b];
        const dx=A[0]-B[0],dz=A[2]-B[2],dy=Math.abs(A[1]-B[1]);
        if(!(a==="professor"&&b==="stumbling student"&&q.t>=66.5&&q.t<69.2)&&
          dy<1.35&&Math.hypot(dx,dz)<.62)
          near.push({t:q.t,pair:`${a}/${b}`,separation:+Math.hypot(dx,dz).toFixed(3)});
      }
    }
    for(const t of [40,42,43,44,45,46,78,83,84,85,86,87,88,89,98,101]){
      w.seek(t,false);const ray=new T.Raycaster();
      ray.setFromCamera(new T.Vector2(0,0),w.camera);
      const hits=ray.intersectObjects(w.scene.children,true).slice(0,3).map(hit=>{
          let owner=hit.object;
          while(owner.parent&&owner.parent!==w.scene)owner=owner.parent;
          return {mesh:hit.object.name,owner:owner.name,
            distance:+hit.distance.toFixed(2)};
        });
      rays.push({t,camera:w.camera.position.toArray(),hits});
      for(const hit of hits)
        if(subjects.includes(hit.owner)&&hit.distance<.45)
          cameraClips.push({t,...hit});
    }
    return {sampleCount:poses.length,first:poses[0],last:poses.at(-1),
      near:near.slice(0,40),nearCount:near.length,nearLucas:nearLucas.slice(0,40),
      nearLucasCount:nearLucas.length,rays,
       movementJumps:speed,lowCamera:vertical,cameraClips};
  },process.argv.includes('--rays'));
  console.log(JSON.stringify({results,pageErrors:errors,
    disclaimer:"sampled center-distance, not triangle collision or continuous sweep"},null,2));
  if(errors.length||results.movementJumps.length||results.lowCamera.length||
     results.nearCount||results.nearLucasCount||results.cameraClips.length)
    process.exitCode=1;
}finally{
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
