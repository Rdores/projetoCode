import {mkdir, readFile, writeFile, copyFile, stat} from "node:fs/promises";
import {dirname, join, resolve, extname} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import {crowd} from "./characters.mjs";
const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),"..","library");
const valid=s=>{if(typeof s!=="string"||! /^[a-z0-9][a-z0-9_-]{0,79}$/.test(s))throw Error("Invalid id: "+s);return s};
const kinds=new Set(["characters","infected","vehicles","locations","props","crowds"]);
async function immutable(path,content){
 await mkdir(dirname(path),{recursive:true});
 try{await writeFile(path,content,{flag:"wx"});}
 catch(e){if(e.code!=="EEXIST")throw e;const old=await readFile(path);if(!old.equals(Buffer.from(content)))throw Error("Identity conflict; create a new revision: "+path);}
}
const json=x=>JSON.stringify(x,null,2)+"\n";
async function register(kind,id,rev,file,metadata={}){
 if(!kinds.has(kind))throw Error("Unknown asset kind");
 valid(id);valid(rev);
 if(extname(file).toLowerCase()!==".glb")throw Error("Use a self-contained GLB");
 const bytes=await readFile(file);
 if(bytes.length<12||bytes.toString("ascii",0,4)!=="glTF"||bytes.readUInt32LE(4)!==2||bytes.readUInt32LE(8)!==bytes.length)throw Error("Invalid GLB v2 header");
 const hash=createHash("sha256").update(bytes).digest("hex");
 const dir=join(ROOT,kind,id,rev);
 const data={schema:1,kind,id,revision:rev,model:"model.glb",sha256:hash,metadata};
 await immutable(join(dir,"manifest.json"),json(data));
 await immutable(join(dir,"model.glb"),bytes);
 return data;
}
async function saveCrowd(id,count){
 valid(id);const data={schema:1,id,generator:"characters-v1",members:crowd(id,count)};
 await immutable(join(ROOT,"crowds",id,"v1","manifest.json"),json(data));return data;
}
async function saveScene(episode,scene,file){
 valid(episode);valid(scene);
 const data=JSON.parse(await readFile(file,"utf8"));
 if(!Array.isArray(data.assets))throw Error("Expected assets array");
 for(const a of data.assets){
 if(!kinds.has(a.kind))throw Error("Unknown kind");
 const base=join(ROOT,a.kind,valid(a.id),valid(a.revision));
 const manifest=JSON.parse(await readFile(join(base,"manifest.json"),"utf8"));
 if(manifest.model){const b=await readFile(join(base,manifest.model));if(createHash("sha256").update(b).digest("hex")!==manifest.sha256)throw Error("Asset checksum mismatch: "+a.id);}
 }
 await immutable(join(ROOT,"scenes",episode,scene+".json"),json({schema:1,...data,episode,scene}));return {episode,scene,assets:data.assets.length};
}
const [op,...args]=process.argv.slice(2);
try{
 let out;
 if(op==="register")out=await register(args[0],args[1],args[2],args[3],args[4]?JSON.parse(await readFile(args[4],"utf8")):{});
 else if(op==="crowd")out=await saveCrowd(args[0],Number(args[1]));
 else if(op==="scene")out=await saveScene(args[0],args[1],args[2]);
 else throw Error("Usage: register KIND ID REV FILE.glb [metadata.json] | crowd ID COUNT | scene EPISODE SCENE scene.json");
 console.log(json(out));
}catch(e){console.error(e.message);process.exitCode=1;}
