// Rebuild the CC0 Quaternius self-contained characters with in-place jog and
// sprint clips. Usage: node build.mjs <extracted-pack-root>
// SOURCE is the directory containing the unmodified "Universal Base
// Characters[Standard]" and "Universal Animation Library[Standard]" folders.
import {NodeIO} from "@gltf-transform/core";
import {resolve, join, dirname} from "node:path";
import {mkdir,readFile,copyFile,access} from "node:fs/promises";
import {fileURLToPath} from "node:url";

const source=resolve(process.argv[2]||"");
if(!process.argv[2])throw Error("Pass the directory containing the extracted Quaternius zips");
const base=join(source,"Universal Base Characters[Standard]","Base Characters","Godot - UE");
const run=join(source,"Universal Animation Library[Standard]","Unreal-Godot","UAL1_Standard.glb");
const io=new NodeIO();
const locomotion=await io.read(run);
const out=dirname(fileURLToPath(import.meta.url));
await mkdir(join(out,"models"),{recursive:true});
for(const [sex,name] of [["Female","clara"],["Male","lucas"]]){
  // The Standard archive refers to a few texture aliases that it omits.
  const sourceGLTF=join(base,`Superhero_${sex}_FullBody.gltf`);
  for(const image of JSON.parse(await readFile(sourceGLTF,"utf8")).images||[]){
    if(!image.uri)continue;
    const destination=join(base,image.uri);
    try{await access(destination);}catch{
      const original=destination.replace(/_png(?=\.png$)/,"");
      await copyFile(original,destination);
    }
  }
  const document=await io.read(sourceGLTF);
  const targetRoot=document.getRoot();
  const bones=new Map(targetRoot.listNodes().map(node=>[node.getName(),node]));
  const buffer=targetRoot.listBuffers()[0];
  for(const clip of locomotion.getRoot().listAnimations().filter(a=>["Jog_Fwd_Loop","Sprint_Loop"].includes(a.getName()))){
    const target=document.createAnimation(clip.getName());
    const cloned=new Map();
    for(const channel of clip.listChannels()){
      const bone=bones.get(channel.getTargetNode()?.getName());
      if(!bone)continue;
      const old=channel.getSampler();
      if(!cloned.has(old)){
        const copy=(accessor,label)=>document.createAccessor(label)
          .setType(accessor.getType())
          .setArray(accessor.getArray().slice())
          .setBuffer(buffer);
        const sampler=document.createAnimationSampler()
          .setInput(copy(old.getInput(),`${clip.getName()} time`))
          .setOutput(copy(old.getOutput(),`${clip.getName()} ${bone.getName()}`))
          .setInterpolation(old.getInterpolation());
        target.addSampler(sampler);
        cloned.set(old,sampler);
      }
      target.addChannel(document.createAnimationChannel()
        .setTargetNode(bone).setTargetPath(channel.getTargetPath())
        .setSampler(cloned.get(old)));
    }
    if(!target.listChannels().length||target.listSamplers().length!==cloned.size)
      throw Error(`No valid animation transferred for ${name}: ${clip.getName()}`);
    console.log(name,clip.getName(),target.listChannels().length,"channels");
  }
  const path=join(out,"models",`${name}-rig-v1.glb`);
  await io.write(path,document);
  console.log(path);
}
