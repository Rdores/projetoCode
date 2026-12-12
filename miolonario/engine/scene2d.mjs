import {groundAt} from './spatial.mjs';
// Depth is logical, not a projection. Larger depth draws in front.
export function scene2d() {
 const items=new Map();
 const surfaces=new Map();
 function support(id,{line,depth}) {
  if(!Number.isFinite(depth)||surfaces.has(id)) throw Error('Invalid support '+id);
  surfaces.set(id,{line,depth});
 }
 function add({id,svg,x,y,depth,foot=[0,0],scale=1,solid=null,layer=0,on=null}) {
  if(items.has(id)) throw Error('Duplicate item '+id);
  if(on!==null) {
   const s=surfaces.get(on); if(!s) throw Error('Unknown support '+on);
   y=groundAt(s.line,x);depth=s.depth;
  }
  if(![x,y,depth,scale,layer,...foot].every(Number.isFinite)||scale<=0) throw Error('Invalid placement '+id);
  if(solid && (!Number.isFinite(solid.halfWidth)||solid.halfWidth<0||!Number.isFinite(solid.halfDepth)||solid.halfDepth<0)) throw Error('Invalid footprint');
  const item={id,svg,x,y,depth,foot,scale,solid,layer,on};
  items.set(id,item);return {...item};
 }
 // Swept horizontal footprint test. Touching counts as contact.
 function blockers(id,targetX,{depth,halfWidth=0,halfDepth=0}={}) {
  const a=items.get(id);if(!a) throw Error('Unknown actor '+id);
  depth=depth??a.depth;
  if(![targetX,depth,halfWidth,halfDepth].every(Number.isFinite)||halfWidth<0||halfDepth<0) throw Error('Invalid motion');
  const lo=Math.min(a.x,targetX)-halfWidth,hi=Math.max(a.x,targetX)+halfWidth;
  return [...items.values()].filter(b=>b.id!==id&&b.solid&&
   Math.abs(depth-b.depth)<=halfDepth+b.solid.halfDepth&&
   hi>=b.x-b.solid.halfWidth&&lo<=b.x+b.solid.halfWidth).map(b=>b.id);
 }
 function move(id,x,options={}) {
  const a=items.get(id);if(!a) throw Error('Unknown actor '+id);
  const hits=blockers(id,x,options);if(hits.length)return {ok:false,hits};
  const s=a.on===null?null:surfaces.get(a.on);
  const y=s?groundAt(s.line,x):a.y;
  a.x=x;a.y=y;return {ok:true};
 }
 function render() {
  return [...items.values()].sort((a,b)=>a.layer-b.layer||a.depth-b.depth)
   .map(a=>'<g transform="translate('+(a.x-a.foot[0]*a.scale)+' '+(a.y-a.foot[1]*a.scale)+') scale('+a.scale+')">'+a.svg+'</g>').join('');
 }
 return {support,add,blockers,move,render};
}
