import {surface} from './spatial.mjs';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
export function flatKit({ink='#283c40',stroke=3,wall='#e8ad75',roof='#ad5650',glass='#b7d6d3',door='#537775'}={}) {
 const rect=(x,y,w,h,fill,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+esc(fill)+'" stroke="'+esc(ink)+'" stroke-width="'+stroke+'"/>';
 const path=(d,fill)=>'<path d="'+d+'" fill="'+esc(fill)+'" stroke="'+esc(ink)+'" stroke-width="'+stroke+'" stroke-linejoin="round"/>';
 function house({w=180,h=140,r=65}={}) {
  const svg=rect(0,-h,w,h,wall,2)+path('M-8 '+(-h)+' L'+w/2+' '+(-h-r)+' L'+(w+8)+' '+(-h)+' Z',roof)
   +rect(w*.12,-h*.77,w*.27,h*.3,glass,3)+rect(w*.61,-h*.77,w*.27,h*.3,glass,3)
   +rect(w*.39,-h*.55,w*.22,h*.55,door,3);
  return {svg,foot:[w/2,0],anchors:{door:[w/2,0],base:[w/2,0]},width:w};
 }
 function tree({h=150,w=100,color='#66936a'}={}) {
  return {svg:rect(-w*.065,-h*.65,w*.13,h*.65,'#79513d',3)+path('M'+(-w*.4)+' '+(-h*.45)+' Q'+(-w*.65)+' '+(-h*.72)+' '+(-w*.32)+' '+(-h*.82)+' Q0 '+(-h*1.18)+' '+w*.32+' '+(-h*.82)+' Q'+w*.65+' '+(-h*.55)+' '+w*.3+' '+(-h*.4)+' Q0 '+(-h*.27)+' '+(-w*.4)+' '+(-h*.45)+' Z',color),foot:[0,0],solid:{halfWidth:w*.065,halfDepth:.1}};
 }
 function floor({width=720,height=1280,y=800,color='#93ad83',background='#e4d6b9'}={}) {
  return {svg:'<rect width="'+width+'" height="'+height+'" fill="'+esc(background)+'"/><rect y="'+y+'" width="'+width+'" height="'+(height-y)+'" fill="'+esc(color)+'"/>',line:surface({x:0,y},{x:width,y})};
 }
 function table({w=180,h=85,color='#b98458'}={}) {
  return {svg:rect(8,-h+12,12,h-12,color)+rect(w-20,-h+12,12,h-12,color)+rect(0,-h,w,14,color,4),foot:[w/2,0],anchors:{top:[w/2,-h]}};
 }
 return {house,tree,floor,table};
}
