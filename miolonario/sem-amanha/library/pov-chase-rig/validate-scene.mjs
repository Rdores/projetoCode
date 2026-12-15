// Measure all 150 actual rig poses in a browser (world bounds, foot heights,
// wall clearance, inter-body overlap) instead of only testing center points.
import http from "node:http";
import {readFile,readdir} from "node:fs/promises";
import {homedir} from "node:os";
import {join,dirname,extname,resolve,sep} from "node:path";
import {fileURLToPath} from "node:url";
import puppeteer from "puppeteer-core";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..","..","tests","pov-chase");
const mime={".html":"text/html",".mjs":"text/javascript",".js":"text/javascript",
  ".glb":"model/gltf-binary",".wav":"audio/wav",".png":"image/png",".json":"application/json"};
const server=http.createServer(async(request,response)=>{
  const filename=resolve(root,"."+decodeURIComponent(new URL(request.url,"http://localhost").pathname));
  if(!filename.startsWith(root+sep)&&filename!==join(root,"index.html")){
    response.writeHead(403);response.end();return;
  }
  try{
    const bytes=await readFile(filename===root?join(root,"index.html"):filename);
    response.writeHead(200,{"Content-Type":mime[extname(filename)]||"application/octet-stream"});
    response.end(bytes);
  }catch{response.writeHead(404);response.end();}
});
await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
const parent=join(homedir(),".cache/hyperframes/chrome/chrome-headless-shell");
const versions=await readdir(parent);
const executable=process.env.HF_CHROME||join(parent,versions.sort().at(-1),
  "chrome-headless-shell-linux64","chrome-headless-shell");
let browser;
try{
  browser=await puppeteer.launch({executablePath:executable,args:[
    "--no-sandbox","--disable-dev-shm-usage","--enable-webgl",
    "--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"
  ]});
  const page=await browser.newPage();
  const errors=[];
  page.on("pageerror",error=>errors.push(String(error)));
  await page.goto(`http://127.0.0.1:${server.address().port}/index.html`,
    {waitUntil:"networkidle0",timeout:60000});
  await page.waitForFunction(()=>window.__povWorld||window.__povLoadError,{timeout:30000});
  const result=await page.evaluate(()=>{
    if(window.__povLoadError)throw Error(window.__povLoadError);
    const samples=Array.from({length:150},(_,frame)=>{
      const t=frame/30,m=window.__povWorld.measureAt(t);
      const intersect=(a,b)=>
        a.min[0]<b.max[0]&&b.min[0]<a.max[0]&&
        a.min[2]<b.max[2]&&b.min[2]<a.max[2];
      const contacts=[];
      for(const [a,b] of [["clara","infected"],["clara","lucas"],["infected","lucas"]])
        if(intersect(m[a],m[b]))contacts.push(`${a}/${b}`);
      for(const [name,box] of Object.entries(m)){
        if(box.min[0]<-2.62||box.max[0]>2.62)contacts.push(`${name}/wall`);
        if(box.min[1]<-.07)contacts.push(`${name}/floor penetration`);
      }
      return {frame,t,contacts,feet:Object.fromEntries(
        Object.entries(m).map(([n,v])=>[n,v.feet])),
        minY:Object.fromEntries(Object.entries(m).map(([n,v])=>[n,v.min[1]])),
        x:Object.fromEntries(Object.entries(m).map(([n,v])=>[n,[v.min[0],v.max[0]]]))};
    });
    const violations=samples.flatMap(s=>s.contacts.map(name=>({frame:s.frame,contact:name})));
    const footMin=Object.fromEntries(["clara","infected"].map(name=>[name,
      Math.min(...samples.map(s=>Math.min(...s.feet[name].map(p=>p[1]))))]));
    const plantedSpeed=Object.fromEntries(["clara","infected"].map(name=>{
      const values=[];
      for(let i=0;i<samples.length-1;i++)
        for(let foot=0;foot<2;foot++){
          const current=samples[i].feet[name][foot],next=samples[i+1].feet[name][foot];
          if(current[1]<.18&&next[1]<.18)
            values.push(Math.hypot(next[0]-current[0],next[2]-current[2])*30);
        }
      return [name,{contactPairs:values.length,
        medianMS:values.sort((a,b)=>a-b)[Math.floor(values.length/2)]??null,
        maximumMS:values.at(-1)??null}];
    }));
    return {frames:samples.length,violations,footMin,
      plantedSpeed,
      boundingX:{clara:[Math.min(...samples.map(s=>s.x.clara[0])),
        Math.max(...samples.map(s=>s.x.clara[1]))],
        infected:[Math.min(...samples.map(s=>s.x.infected[0])),
          Math.max(...samples.map(s=>s.x.infected[1]))]}};
  });
  if(errors.length)result.pageErrors=errors;
  console.log(JSON.stringify(result,null,2));
  if(result.violations.length||errors.length)process.exitCode=1;
}finally{
  await browser?.close();await new Promise(ok=>server.close(ok));
}
