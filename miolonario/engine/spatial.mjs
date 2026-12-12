// Experimental: coordinates in a common SVG world, before camera transforms.
const finite = (...v) => { if (!v.every(Number.isFinite)) throw new TypeError('Non-finite geometry'); };
export function surface(a,b) {
  finite(a.x,a.y,b.x,b.y);
  if (b.x <= a.x) throw new RangeError('Surface must run left to right');
  return {a,b};
}
export function groundAt(s,x) {
  finite(x);
  if(x<s.a.x || x>s.b.x) throw new RangeError('Contact outside support');
  return s.a.y+(s.b.y-s.a.y)*(x-s.a.x)/(s.b.x-s.a.x);
}
export function placement({x,support,anchor,scale=1}) {
  finite(x,anchor.x,anchor.y,scale);
  if(scale<=0) throw new RangeError('Scale must be positive');
  const y=groundAt(support,x);
  return {x:x-anchor.x*scale,y:y-anchor.y*scale,scale};
}
export function grounded(content,options) {
  const p=placement(options);
  return '<g transform="translate('+p.x+' '+p.y+') scale('+p.scale+')">'+content+'</g>';
}
export function contactError(p,anchor,support) {
  const x=p.x+anchor.x*p.scale;
  return p.y+anchor.y*p.scale-groundAt(support,x);
}
// Shared parallel projection for rigid props. Positive depth recedes up/right.
export function project(x,y,z,{dx=.65,dy=.32}={}) {
  finite(x,y,z,dx,dy);
  return {x:x+z*dx,y:y-z*dy};
}
