import {T,V,pi,H,group,box,gem,rod,sign,shade,ink,milk,yellow,green,cos,sin,r,cl} from '../base/scenes/v04/kit.mjs'
import {car,tree,facade} from '../base/scenes/v04/campus.mjs'
import {actor} from '../base/scenes/v04/cast.mjs'

// Local +Z follows the car. Integrate velocity once at the film's frame rate.
const path=[0]
for(let i=1;i<=5400;i++){
 const t=i/30
 path.push(path.at(-1)+(8.2-2.3*r(t,42,57)-1.8*r(t,90,112)-3.98*r(t,143,161))*r(t,15.25,19)/30)
}
export function avenue(scene){
 const end=path[5147]+9.2
 const road=group(scene),districts=[]
 box(road,'646574',0,-.14,0,260,.25,300)
 for(let i=0;i<9;i++){
   const b=group(road)
   districts.push(b)
   for(let k of [-1,1]){
     const side=group(b,k*11,0,0);side.rotation.y=k<0?pi:0
     box(side,'d9c3a2',-3.86,.06,0,4,.16,22)
     box(side,milk,-5.88,.083,0,.18,.19,22)
     box(side,'eae1c4',-6.45,0,0,.1,.014,22)
     for(let j=-1;j<=1;j++){
       const n=(i*5+j+2+k)%12
       facade(side,0,j*6,n)
       box(side,'bc623f',0,6.24+3*(n%4),j*6,5.8,.27,5.7)
       box(side,'4f7489',.53,6.74+3*(n%4),j*6,1.27,1,1.27)
       box(side,'e2af82',8,7+(n%4),j*7,9,14+(n%4)*2,7)
       box(side,'7b97a3',19,10+(n%5),j*10,8,20+(n%5)*2,9)
     }
     tree(side,-4.7,6-i%4,.94+.1*(i%3))
     rod(side,ink,[-5,.1,-7],[-5,7,-7],.09)
     rod(side,ink,[-5,6.6,-7],[-7,7,-7],.073)
     box(side,milk,-7,6.95,-7,.93,.15,.29)
     for(let j=0;j<3;j++)rod(side,ink,[-5,5.3+j*.26,-7],[-5,5.3+j*.26,23],.015)
     if((i+k)%3!==0)car(side,-7.1,0,[milk,'206479','51998a','b89655'][i%4],i===4&&k===1).rotation.y=.11*k
     for(let j=0;j<4;j++)box(b,yellow,k*.108,0,j*5-7,.074,.013,3)
   }
   for(let j=-6;j<=6;j++)box(b,milk,j*.68,0,11.65,.34,.012,1.94)
   box(b,'e4d9be',0,.003,10,8,.01,.14)
   if(i%2){
     rod(b,ink,[-5.3,4.94,10],[1,4.94,10],.066)
     box(b,ink,0,4.42,10,.55,1.41,.35)
     for(let j=0;j<3;j++)gem(b,j===0?'!ff482e':'463942',0,4.82-j*.41,9.81,.19,.19,.07)
   }
 }
 const cross=group(road),other=car(cross,0,0,'b16433')
 other.rotation.y=H
 const rescue=group(road),helper=actor(rescue,6),injured=actor(rescue,5,true)
 const store=group(road),owner=actor(store,3)
 const gate=group(store)
 for(let i=0;i<17;i++)box(gate,'4a6c75',0,.087+i*.14,0,.09,.131,4.45)
 const smoke=Array.from({length:17},(_,i)=>gem(road,i%2?'675e65':'83787a',0,0,0,1,1,1))
 const fork=group(road)
 for(const k of [-1,1]){
   const branch=group(fork,k*.6,0,0)
   branch.rotation.y=k*.375
   for(let i=0;i<10;i++){
     box(branch,milk,0,.024,3.1+6*i,.15,.018,3.5)
     box(branch,'f6cb57',k*4.6,.028,3+6*i,.12,.017,5.98)
     tree(branch,k*6,5.5+i*6,1.11)
     if(i>1&&i%3===1)car(branch,k*2.3,4+i*6,i===1?'427e82':milk)
   }
   sign(fork,k===1?'↖  CENTRO':'GINÁSIO  ↗',k*1.48,3.13,.04,2.92,.82,pi,'145650')
   box(fork,'e9e2c7',k*1.48,3.13,.075,2.98,.9,.04)
   rod(fork,ink,[k*1.12,0,.2],[k*1.12,3.6,.2],.064)
   if(k===1)for(let j=0;j<48;j++)box(fork,'aac45c',0,.07,j+.5,1.25+.77*j,.16,1)
   for(let i=0;i<4;i++)box(fork,i%2?ink:yellow,k*.26,.43+i*.3,0,.51,.31,.21).rotation.z=k*.51
 }
 tree(fork,0,5,1.34)
 const passing=car(fork,0,12,'b66c4d')
 return t=>{
   const distance=path[Math.round(t*30)],remaining=end-distance
   fork.position.z=remaining;fork.visible=remaining<105
   passing.position.set(-4.9-.52*(t-159),0,12+1.35*(t-159));passing.rotation.y=-.375
   districts.forEach((b,i)=>{
     const z=((i*30-distance+98)%270+270)%270-98
     b.position.z=z;b.visible=z<remaining-13&&z<108&&z>-74
   })
   cross.position.z=45-distance;cross.visible=t<25;other.position.x=2+4.8*(t-21.05)
   rescue.position.set(-5.65,0,31-distance);rescue.visible=t<28
   if(rescue.visible){
     helper.pose(t,-.28,.14,0,0,{lean:.72+.1*sin(t*4),reach:.51})
     injured.pose(t,-.15,.14,.62,pi,{sit:1,lean:.38,reach:.3})
   }
   store.position.set(7.38,0,60-distance);store.rotation.y=pi;store.visible=t<31
   if(store.visible){
     let h=1.6-1.56*r(t,22.4,25.3)
     gate.position.y=h
     owner.pose(t,.43,.14,.53,-H,{lean:.14+.52*r(t,23,25),reach:.4,gesture:cl(h-.6)})
   }
   smoke.forEach((p,i)=>{
     const f=(t*.15+i/17)%1
     p.visible=t<39
     p.position.set(4.5+f*7+sin(i*3)*1.4,1+f*18,96-distance+cos(i)*1.28)
     p.scale.setScalar(.78+f*3.7)
   })
   return {distance,remaining}
 }
}
