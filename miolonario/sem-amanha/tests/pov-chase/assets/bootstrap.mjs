import {createWorld} from "./world.mjs";
try{
const world=await createWorld(document.getElementById("picture"));
window.__povWorld=world;
world.renderAt(window.__timelines["pov-chase"]?.time()||0);
}catch(error){
  window.__povLoadError=String(error?.stack||error);
  console.error(error);
}
