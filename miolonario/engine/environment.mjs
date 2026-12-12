// Experimental SVG environment builder. World axes: x lateral, z depth, h elevation.
export function environment({origin=[360,900],depth=[.65,-.32],stroke='#172e32'}={}) {
 const P=(x,z,h=0)=>[origin[0]+x+z*depth[0],origin[1]+z*depth[1]-h];
 const poly=(points,fill,width=2)=>'<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
 const plane=(x,z,w,d,fill,h=0)=>poly([P(x,z,h),P(x+w,z,h),P(x+w,z+d,h),P(x,z+d,h)],fill);
 function box(x,z,w,d,h,{front='#e3ad72',side='#a65444',top='#efd3a3',base=0}={}) {
  return poly([P(x+w,z,base),P(x+w,z+d,base),P(x+w,z+d,base+h),P(x+w,z,base+h)],side)
   +poly([P(x,z,base),P(x+w,z,base),P(x+w,z,base+h),P(x,z,base+h)],front)
   +plane(x,z,w,d,top,base+h);
 }
 function house(x,z,w,d,h,r,{front='#e3ad72',side='#a65444',roof='#813e47',roofSide='#a65444'}={}) {
  const ridge=w/2;
  return box(x,z,w,d,h,{front,side,top:front})
   +poly([P(x,z,h),P(x+ridge,z,h+r),P(x+w,z,h)],front)
   +poly([P(x+ridge,z,h+r),P(x+ridge,z+d,h+r),P(x+w,z+d,h),P(x+w,z,h)],roof)
   +poly([P(x,z,h),P(x,z+d,h),P(x+ridge,z+d,h+r),P(x+ridge,z,h+r)],roofSide)
   +poly([P(x+w*.42,z,0),P(x+w*.65,z,0),P(x+w*.65,z,h*.65),P(x+w*.42,z,h*.65)],'#32636b');
 }
 function anchor(content,{x,z,h=0,foot=[0,0],scale=1}) {
  const [a,b]=P(x,z,h);
  return '<g transform="translate('+(a-foot[0]*scale)+' '+(b-foot[1]*scale)+') scale('+scale+')">'+content+'</g>';
 }
 function street({x=-400,z=-100,width=180,length=900,walk=35}={}) {
  let svg=plane(x-walk,z,width+2*walk,length,'#c9b39a')+plane(x,z,width,length,'#47565b');
  for(let t=0;t<length;t+=80) svg+=plane(x+width/2-2,z+t,4,Math.min(35,length-t),'#e5cda1');
  return svg;
 }
 return {project:P,plane,box,house,anchor,street};
}
