import {T,V,group,box,oval,rod,sign,paper,phone,light,ink,pi,H,sin,cos,r,pulse,key,aim} from '../base/scenes/v04/kit.mjs'
import {actor} from '../base/scenes/v04/cast.mjs'
import {arm} from '../base/scenes/v04/arms.mjs'
import {mobile} from '../base/scenes/phones.mjs'
import {avenue} from './avenida.mjs'
export function cabin({A,c,d},talk){
 const city=new T.Scene(),eye=new T.PerspectiveCamera(73,9/16,.014,100)
 city.add(eye);light(city)
 city.fog.density=.021
 const road=avenue(city),lucas=actor(city,0)
 const palm=arm(eye,1),own=mobile(eye),cell=mobile(city)
 const props=group(A.g)
 const belt=rod(props,'30313b',[-.84,1.39,-.14],[-.1,.62,.21],.027)
 const display=sign(props,'FM   96.3',0,.93,.802,.3,.078,pi,'0b1a27','8cf9dd')
 for(let k of [-1,1])oval(props,'8a98a5',k*.193,.93,.828,.027,.027,.024)
 const fuel=sign(props,'E  ▏  RESERVA',.44,1.084,.946,.31,.062,pi,'292332','ffb233')
 for(let i=0;i<8;i++)box(props,'1e2630',-.63+i*.05,.956,.843,.025,.069,.03)
 const seen=paper(480,960,p=>{
   p.fillStyle='#102632';p.fillRect(0,0,480,960)
   p.textAlign='center'
   for(const [s,y,size,color] of [['Recentes',124,52,'#9ce5db'],['Mãe',318,79,'#fff2da'],['Chamada efetuada',418,41,'#ffb395'],['09:16',478,35,'#aec9cc'],['Chamada efetuada',615,41,'#ffb395'],['09:15',675,35,'#aec9cc'],['Sem retorno',846,42,'#ffedca']]){
     p.font=`bold ${size}px Arial`;p.fillStyle=color;p.fillText(s,240,y)
   }
 })
 own.children[2].material=seen
 const message=paper(480,960,p=>{
   p.fillStyle='#102832';p.fillRect(0,0,480,960)
   p.textAlign='center';p.font='bold 73px Arial';p.fillStyle='#fff1c9';p.fillText('Mãe',240,291)
   p.fillStyle='#8cf2be'
   for(let i=0;i<33;i++){const h=20+86*Math.abs(sin(43*i));p.fillRect(45+12*i,464-h/2,8,h)}
   p.font='bold 40px Arial';p.fillText('Áudio  ·  0:10',240,658)
 })
 function play(t){
   let motion=road(t)
   const ext=t>=20&&t<37.25
   const sun=city.children.find(a=>a.isDirectionalLight)
   sun.intensity=2.33+.52*sin(t*1.61)+.19*cos(3.51*t)
   const rearView=(t>=49.7&&t<52.5)||(t>=60.66&&t<68.55)||(t>=70.8&&t<77.3)||(t>=79.22&&t<84.93)||(t>=87&&t<92.92)||(t>=97.11&&t<100.8)||(t>=108.91&&t<111.38)||(t>=132.48&&t<137.31)||(t>=143.19&&t<147.8)||(t>=150.44&&t<152.9)||(t>=155.81&&t<158.31)||(t>=165.22&&t<166.76)||t>=18.46&&t<20
   const driver=(t>=38.05&&t<45.87)||(t>=48&&t<49.7)||(t>=68.55&&t<70.8)||(t>=77.3&&t<79.22)||(t>=84.93&&t<87)||(t>=104.61&&t<108.91)||(t>=111.38&&t<113.98)||(t>=127.77&&t<132.48)||(t>=147.8&&t<150.44)||(t>=152.9&&t<155.81)||(t>=166.76&&t<168.43)
   const radio=pulse(t,117,117.92,.47)
   const glance=pulse(t,38.36,38.97,.35)+pulse(t,43.7,44.12,.28)+pulse(t,105.75,106.39,.31)+pulse(t,148.1,148.59,.28)+pulse(t,166.66,167.6,.31)
   const nod=pulse(t,84.94,85.17,.24)
   const chuckle=pulse(t,48.29,48.78,.2)
   const dVoice=talk('D',t)
   d.pose(t,.43,.151,.1,-.064,{sit:1,lean:.053+.11*radio+.067*chuckle,nod:.03*sin(t*3)+.12*nod+.075*dVoice+.092*chuckle,look:-.07-.64*glance-.31*radio+.054*sin(t),talk:dVoice+.39*chuckle,smile:chuckle||t>85&&t<86.34?1:0,hands:[V(.608,1.075+.023*sin(t),.631),V(.261,1.06-.02*sin(t),.62).lerp(V(.17,.934,.79),radio)]})
   d.shadow.visible=false
   const leaned=pulse(t,143,158.33,.89)+.41*pulse(t,60,84,.83)
   const read=pulse(t,18,38)+pulse(t,86.75,91.07)+pulse(t,101.39,111.2)+pulse(t,132.17,142.66)
   const listen=pulse(t,91.14,96.5)+pulse(t,143,147.8)
   const cp=V(-.016,.881+.18*read+.014*sin(t*2),-.31+.05*leaned)
   cell.position.copy(cp);cell.rotation.set(-.23,.17+.14*sin(t),-.08,'YXZ')
   cell.visible=t>=18.5
   if(t<132.63)cell.show((t>88.04&&t<89.21)||t>=90.35?'fail':'dial')
   else cell.children[2].material=message
   const cv=talk('C',t)
   c.pose(t,-.035,.225,-.726+.095*leaned,.02,{sit:1,lean:.089+.13*leaned+.053*read,nod:.06+.36*read+.08*cv+.043*sin(3*t),look:-.15+.15*read+.45*listen+.09*sin(t*1.6),talk:cv,gesture:.36*pulse(t,73.63,74.3),hands:cell.visible?[null,cp.clone().add(V(-.046,-.063,.009))]:null})
   c.shadow.visible=false
   if(ext){lucas.pose(t,-.43,.15,.08,0,{sit:1,lean:.09,nod:.2});lucas.shadow.visible=false}else lucas.hide()
   belt.visible=t>16.46
   aim(belt,V(-.835,1.39,-.14),V(-.71,1.21,.35).lerp(V(-.12,.62,.21),r(t,16.4,17.35)))
   display.visible=t>117.71;fuel.visible=t>=110
   const handset=pulse(t,92.5,96.17,.55)+pulse(t,158.13,160.37,.5)
   const empty=pulse(t,15.41,17.36,.52)+pulse(t,45.81,47.4,.54)+pulse(t,52.57,56.9,.56)+pulse(t,101,103.58,.58)
   palm.a.visible=own.visible=false
   let fov=72,target=V(0,1.32,7)
   eye.position.set(-.43,1.349,.16)
   if(ext){
     const [x,y,z,ty,tz,f]=key(t,[[20,-3.43,1.62,-5.2,1,.14,51],[23.4,-2.6,3.64,-7,1.14,.41,55],[26,2.94,7,-7.71,1.45,1.28,59],[31,4.9,14.66,-11.3,1,6,49],[35.26,1.71,16.4,-12,1.3,7,49],[35.27,-2.32,1.09,-5.54,.85,-.32,57],[37.25,-1.67,1.17,-4.7,.84,-.05,61]])
     eye.position.set(x,y,z);target.set(0,ty,tz);fov=f
     if(t<21.45){eye.position.set(-2.63,1.9,-6.55);target.set(-2.28,1.12,1.6);fov=77}
     else if(t>=22.86&&t<25.07){eye.position.set(3.87,2.36,-7.7);target.set(3.06,1.17,2.4);fov=76}
   }else if(rearView){
     eye.position.set(.007,1.365,.108)
     target.set(-.022,1.275-.168*read,-.649)
     fov=55+4*sin(t*.77)
   }else if(driver){
     eye.position.set(-.395,1.333,.279)
     target.set(.431,1.253+.025*sin(t*1.52),.116+.043*cos(.84*t))
     fov=60+4*cos(t*.72)
   }else if(t>=113.98&&t<119.9){
     eye.position.set(-.178,1.314,.34)
     target.set(.443-.42*r(t,116.8,117.6),1.063-.14*r(t,116.8,117.6),.906)
     fov=42+7*r(t,116.5,118)
   }else{
     const search=key(t,[[15,0],[37,0],[113,0],[120,0],[127,.7],[132,0],[160,0],[168.43,2.2],[169.3,1.62],[170.41,-2.07],[171.58,0]])[0]
     target.set(search,1.11+1.21*r(t,142,161),7)
     target.y-=empty*2.6+handset*1.28
     if(t<18.46)target.y-=6.8*(1-r(t,17,18.43))
     if(t>159)fov=71
     if(empty)palm.place(V(.25,-.43,.07),V(.03,-.52+.435*empty,-.31),[.11,-.21,2.96+.24*sin(t*3)],.28+.19*sin(t*5))
     if(handset){
       own.visible=true;own.position.set(.015,-.47+.45*handset,-.286)
       own.rotation.set(-.14,.82*pulse(t,95.25,95.92,.3),.04*sin(t))
       palm.place(V(.26,-.48,.04),own.position.clone().add(V(.054,-.072,-.034)),[1.2,.26,.56],.88)
     }
   }
   eye.position.y+=.005*sin(3.46*t)+.002*sin(t*16)
   eye.fov=fov;eye.updateProjectionMatrix()
   eye.lookAt(target);eye.rotateZ(.008*sin(t*1.84))
   return {...motion,city,eye,cell,own}
 }
 return {city,play}
}
