const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const mix=(a,b,t)=>a+(b-a)*t;
export function limb(root,target,a,b,bend=1){
 if(![...root,...target,a,b,bend].every(Number.isFinite)||a<=0||b<=0||Math.abs(bend)!==1)throw Error('Invalid limb');
 const dx=target[0]-root[0],dy=target[1]-root[1],raw=Math.hypot(dx,dy);
 const d=clamp(raw,Math.abs(a-b)+1e-7,a+b-1e-7),ux=raw?dx/raw:0,uy=raw?dy/raw:1;
 const along=(a*a-b*b+d*d)/(2*d),side=Math.sqrt(Math.max(0,a*a-along*along))*bend;
 return {joint:[root[0]+ux*along-uy*side,root[1]+uy*along+ux*side],end:[root[0]+ux*d,root[1]+uy*d],reachable:Math.abs(raw-d)<1e-5};
}
// World-space feet: stance foot stays fixed while root advances.
export function gait(t,{speed=80,period=1,ground=0,lift=14,direction=1,run=false}={}){
 if(![t,speed,period,ground,lift,direction].every(Number.isFinite)||period<=0||speed<0||lift<0||Math.abs(direction)!==1)throw Error('Invalid gait');
 const stride=speed*period,stance=run?.38:.6;
 function foot(offset){
  const q=t/period+offset,k=Math.floor(q),p=q-k;
  const start=(k-offset)*stride;
  const u=clamp((p-stance)/(1-stance),0,1);
  return {x:direction*(start+stride* smooth(u)+stride*stance/2),y:ground-lift*Math.sin(Math.PI*u),planted:p<stance};
 }
 return {rootX:direction*speed*t,bob:Math.cos(4*Math.PI*t/period)*(run?5:2),left:foot(0),right:foot(.5),direction};
}
export function seated(t,{hipStanding,hipSeated,footLeft,footRight,stand=false}){
 const u=smooth(stand?1-t:t);
 return {hip:hipStanding.map((v,i)=>mix(v,hipSeated[i],u)),footLeft:[...footLeft],footRight:[...footRight],lean:12*Math.sin(Math.PI*u)};
}
export function reach(t,{shoulder,target,upper,lower,bend=1,rest}){
 const u=smooth(t),hand=rest.map((v,i)=>mix(v,target[i],u));
 return limb(shoulder,hand,upper,lower,bend);
}
export function attach(hand,grip=[0,0],angle=0,scale=1){
 const r=angle*Math.PI/180,c=Math.cos(r)*scale,s=Math.sin(r)*scale;
 return {x:hand[0]-grip[0]*c+grip[1]*s,y:hand[1]-grip[0]*s-grip[1]*c,angle,scale};
}
export function expression(name,intensity=1){
 const poses={neutral:[0,0,0],joy:[-8,0,1],sad:[12,0,-1],anger:[-18,-.3,-.5],surprise:[-20,.5,1],fear:[15,.4,-.5]};
 if(!poses[name])throw Error('Unknown expression');
 const strength=clamp(intensity,0,1);
 const [brow,eye,mouth]=strength===0 ? poses.neutral : poses[name].map(v=>v*strength);
 return {brow,eye,mouth};
}
