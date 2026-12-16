import {timing,words} from './assets/runtime/project-data.mjs';
import {makeWorld} from './world.mjs';
import {draw,drawCaptions} from './ink.mjs';

const W=makeWorld(document.querySelector('#world'));
const ink=document.querySelector('#ink').getContext('2d');
const captions=document.querySelector('#captions').getContext('2d');
const groups=[];
for(let i=0;i<words.length;){
  const group=[words[i++]];
  while(i<words.length&&group.length<3&&words[i].start-group.at(-1).end<.35)
    group.push(words[i++]);
  groups.push(group);
}
const clock={time:0};
function paint(){
  const t=clock.time;
  const index=Math.max(0,timing.scenes.findLastIndex(scene=>scene.start<=t));
  const scene=timing.scenes[index];
  const p=(t-scene.start)/(scene.end-scene.start);
  let kind=null,pose='neutral';
  if(index===0){kind='bath';pose=p<.19?'think':p<.66?'wash':'happy'}
  else if(index===1&&p<.22){kind='bath';pose='think'}
  else if(index===4&&p<.23){kind='bath';pose='happy'}
  else if(index===5&&p<.15){kind='bath';pose='happy'}
  else if(index===6&&p<.19){kind='bath';pose='think'}
  else if(index===8&&p<.17){kind='bath';pose='apply'}
  else if(index===9){kind='street';pose='walk'}
  else if(index===11&&p<.25){kind='street';pose='apply'}
  else if(index===12){kind=p<.54?'bath':'bath';pose=p<.54?'happy':p<.75?'think':'apply'}
  if(kind)W.paint(kind,t,pose);
  draw(ink,t,index,scene,W);
  drawCaptions(captions,t,groups);
}
const timeline=gsap.timeline({paused:true,onUpdate:paint});
timeline.to(clock,{time:timing.duration,duration:timing.duration,ease:'none'});
paint();
window.__timelines??={};
window.__timelines.skincare=timeline;
