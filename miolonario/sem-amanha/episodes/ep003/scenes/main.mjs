import '../base/scenes/main.mjs'
import state from '../base/state.mjs'
import {T,V,pi,r,key,pulse,sin,cos,mat,box} from '../base/scenes/v04/kit.mjs'
import {walk,route} from '../base/scenes/move.mjs'
import {overlay} from './ui.mjs'
import {marks,lips,stop} from './cues.mjs'
window.done=false
const stage=window.resume(state)
const {world,cam,renderer,ctx,A,c,d,left,right,ending,g,lot}=stage
const {woman,device,enemies}=ending
box(lot,'d6a87e',17,1.5,64.38,7,3,.2)
box(lot,'244758',17,1.3,64.56,3.65,2.6,.16)
const start=cam.quaternion.clone(),initial=device.position.clone(),angle=device.quaternion.clone()
const [front,rear]=A.g.children.filter(o=>o.isGroup&&o.position.x<-.94)
const pos=(x,y,z)=>V(x,y-7.2,z)
function talk(id,t){
 for(const k in marks)if(k[0]===id){
   const i=Math.floor((t-marks[k])*30)
   if(i>=0&&i<lips[k].length)return .7*lips[k][i]+.3*(lips[k][i+1]||0)
 }
 return 0
}
function escape(t){
 const u=t+4079/30
 let m=route([[0,20.622,68.29],[8.29,20.47,68.49],[8.78,20.54,68.45],[11.9,23.82,67.22]],t)
 const yaw=key(t,[[0,-.807],[8.28,-.84],[8.91,1.93]])[0]
 woman.pose(u,m.x,-3.6,m.z,yaw,{...walk(woman,{...m,y:-3.6},yaw),lean:.19+.048*sin(2*u),nod:-.14+.08*sin(2.6*u),look:.12*sin(1.5*u)+.62*pulse(t,8.26,8.63,.19),reach:.65+.2*sin(1.8*u),talk:.45+.3*cos(4*u)})
 woman.bones.Head.rotateZ(.19)
 enemies.forEach((a,i)=>a.pose(u,13.38+i*2.14,-3.6,69.7+i*1.28-(i?.09:.008)*t,pi+.23*(i-1),{lean:.19,reach:.68+.14*sin(5*t+i)}))
 const b=route([[0,18.82,69.58],[9.35,18.82,69.58],[10.18,17.14,66.67],[10.64,16.3,65.32],[11.55,13.5,65.34],[12.21,13.44,66.92],[13,13.55,67.25],[14.14,14.53,67.29]],t)
 const face=key(t,[[0,1.57],[9.28,1.57],[9.65,3.62],[10.56,4.06],[10.86,4.71],[11.62,5.36],[12,6.32],[12.44,7.78],[13.6,7.78],[14.13,6.28]])[0]
 const sit=r(t,13.13,14.08)
 rear.rotation.y=1.16*pulse(t,12.29,14,.57)
 front.rotation.y=1.18*pulse(t,12.9,14.58,.57)
 A.door.rotation.y=-1.19*(1-r(t,10.85,11.43))
 d.pose(u,15.43,-3.449,68.1,.81*(1-r(t,9.8,11.32)),{sit:1,look:.36*sin(t),hands:[pos(15.61,1.08,68.58),pos(15.26,1.05,68.61)]})
 d.shadow.visible=false
 c.pose(u,b.x,-3.6+.15*sit,b.z,face,{...(t<12.2?walk(c,{...b,y:-3.6},face):{}),sit,lean:.38*pulse(t,12.5,13.88,.48),talk:talk('C',t),look:.13*sin(u*2.61),hands:t>12.07&&t<12.88?[null,rear.children[7].getWorldPosition(V())]:null})
 c.shadow.visible=!sit
 const run=pulse(t,9.51,12.51,.35)
 const [x,y,z]=key(t,[[0,19.38,1.614,69.477],[9.47,19.38,1.61,69.46],[10.34,17.48,1.58,66.46],[10.84,16.23,1.56,65.72],[11.77,13.03,1.54,65.68],[12.44,13.19,1.55,67.93],[12.78,13.39,1.52,68.04],[13.48,13.36,1.36,68.32],[13.97,13.7,1.16,68.3],[14.66,14.56,1.35,68.14]],false)
 const target=key(t,[[0,20.07,1.19,70.09],[.78,20.62,1.41,68.29],[5.5,20.47,1.41,68.49],[6.16,20.32,.84,68.8],[7,20.32,.84,68.8],[7.65,21,1.39,68.61],[8.24,21.15,1.04,68.45],[9.23,21.27,1.29,68.24],[9.91,16.08,1.1,67],[10.68,14.71,1.2,66.46],[11.42,13.9,1.16,67.24],[12.78,13.99,.85,68.02],[13.63,14.34,.89,68.21],[14.3,15.45,1.21,68.3],[15.24,14.6,1.24,71]])
 cam.position.set(x+.025*run*sin(12*t),y-3.6+.007*sin(4*t)+.04*run*sin(23*t),z)
 cam.lookAt(pos(...target));cam.quaternion.slerp(start,1-r(t,0,.5))
 cam.rotateZ(.008*sin(4*t)+run*.044*sin(t*12)-.15*pulse(t,13.2,14.03,.6))
 cam.updateMatrixWorld(true)
 device.visible=t<9.4
 device.show('on',38+Math.floor(t))
 if(t>=6.85)device.children[2].material=mat('!101921')
 const lift=pulse(t,.18,5.48,.68),throwing=r(t,7.15,7.58)
 device.position.copy(initial).add(V(lift*(.065*sin(t*2)-.025)+.13*throwing,-.159*lift+.033*throwing,-.11*lift-.21*throwing))
 device.quaternion.copy(angle);device.rotateZ(.13*lift*sin(t*2)-throwing)
 if(t>=7.58){
   const f=Math.min(1,(t-7.58)/.68)
   device.position.copy(cam.worldToLocal(pos(19.81+4.4*f,1.53*(1-f)+3*f*(1-f)+.03,69.34-2.22*f)))
   device.rotateX(11*f);device.rotateZ(8*f)
 }
 if(t<7.89){
   const h=r(t,7.58,7.89)
   right.place(V(.27,-.52,.04),t<7.58?device.position.clone().add(V(.055,-.064,-.035)):V(.18,-.04-.5*h,-.51),[1.2,.26,.56],.89*(1-h))
   const touch=pulse(t,6.13,6.86,.36)
   if(touch)left.place(V(-.24,-.45,0),device.position.clone().add(V(-.24+.216*touch,-.23+.145*touch,.087)),[.16,-.14,.5],.85)
 }
 if(run)for(const [i,arm] of [left,right].entries()){
   const k=i?1:-1,f=k*sin(12*t)
   arm.place(V(.21*k,-.41,0),V(.14*k,-.36+.12*f,-.32-.16*f),[.18,0,k*1.28],1)
 }
 if(t>12.51&&t<13.58){
   const reach=pulse(t,12.51,13.3,.27)
   right.place(V(.23,-.44,0),V(.21,-.41,-.2).lerp(cam.worldToLocal(front.children[7].getWorldPosition(V())),reach),[.2,0,.5],reach)
 }
}
import {cabin} from './cabin.mjs'
const {city,play}=cabin(stage,talk)
const props=A.g.children.at(-1)
let last
function place(o,parent){if(o.parent!==parent)parent.add(o)}
function frame(time){
 if(time>=stop+.36){overlay(ctx,time,stop);return}
 const t=Math.min(time,stop-1/30)
 left.a.visible=right.a.visible=device.visible=false
 cam.fov=73;cam.updateProjectionMatrix()
 const travel=t>=15.25
 for(const a of [c,d])for(const part of [a.root,a.shadow])place(part,travel?city:g)
 place(A.root,travel?city:lot)
 props.visible=travel
 if(!travel){
   A.root.position.set(15,0,68)
   escape(t)
   renderer.render(world,cam)
 }else{
   A.root.position.set(0,0,0)
   front.rotation.y=rear.rotation.y=A.door.rotation.y=0
   last=play(t)
   renderer.render(city,last.eye)
 }
 ctx.drawImage(renderer.domElement,0,0,720,1280)
 overlay(ctx,time,stop)
}
window.checkpoint=()=>{
 frame(stop-1/30)
 const {distance,remaining,eye,cell}=last
 const local=o=>[...o.position.toArray(),...o.quaternion.toArray(),...o.scale.toArray(),+o.visible]
 const poses=[]
 city.traverse(o=>poses.push(local(o)))
 return {episode:'ep003',frame:Math.round(stop*30)-1,fps:30,day:1,previousChoice:'B',choice:null,distance,remaining,camera:{xyz:eye.position.toArray(),pov:'lucas'},eye:local(eye),fov:eye.fov,cell:local(cell),poses}
}
window.resume=s=>{
 if(s.episode!=='ep003'||s.frame!==Math.round(stop*30)-1)throw Error('checkpoint')
 frame(s.frame/s.fps)
 return {...last,A,c,d,renderer,ctx}
}
window.renderEpisode=frame
window.capture=t=>{frame(t);return ctx.canvas.toDataURL('image/jpeg',.94)}
frame(window.episodeClock.t)
window.done=true
