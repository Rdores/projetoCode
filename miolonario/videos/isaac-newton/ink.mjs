const TAU = Math.PI * 2;
const cream = '#fff2ce';
const ink = '#173e45';
const cyan = '#6fe9e8';
const gold = '#ffd26e';
export const clamp = x => Math.max(0, Math.min(1,x));
export const smooth = x => { const a = clamp(x); return a*a*(3-2*a); };

export function ellipse(ctx,x,y,rx,ry,fill,stroke=null,width=3) {
  ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,TAU);
  if (fill) { ctx.fillStyle=fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle=stroke; ctx.lineWidth=width; ctx.stroke(); }
}

export function shape(ctx,d,fill,stroke=ink,width=4) {
  const path = new Path2D(d);
  if (fill) { ctx.fillStyle=fill; ctx.fill(path); }
  if (stroke) { ctx.strokeStyle=stroke; ctx.lineWidth=width; ctx.stroke(path); }
}

export function apple(ctx,x,y,r,turn=0) {
  ctx.save(); ctx.translate(x,y); ctx.rotate(turn); ctx.scale(r/42,r/42);
  shape(ctx,'M0 -22C-14 -42 -42 -27 -39 -2C-38 21 -23 41 -9 37Q0 32 10 37C24 39 38 18 39 -3C42 -29 15 -39 0 -22Z','#e95043');
  shape(ctx,'M-28 -9Q-31 -24 -15 -25',null,'#ffa888',5);
  shape(ctx,'M3 -19Q-3 -31 5 -43',null,'#463d35',6);
  shape(ctx,'M4 -36Q13 -55 30 -50Q28 -36 5 -33Z','#95cf50');
  ctx.restore();
}

function labels(ctx,text,x,y,size,color=cream,serif=false,align='left') {
  ctx.textAlign=align;
  ctx.font=`${serif ? 'bold' : '800'} ${size}px ${serif?'Georgia':'Arial'}`;
  ctx.fillStyle=color;
  ctx.fillText(text,x,y);
}

export function editorial(ctx,unit,title,subtitle,progress=1) {
  ctx.save();
  const enter = smooth(progress);
  ctx.globalAlpha=enter;
  ctx.translate(0,14*(1-enter));
  const gradient=ctx.createLinearGradient(0,108,0,341);
  gradient.addColorStop(0,'rgba(17,64,72,0.92)');
  gradient.addColorStop(1,'rgba(17,64,72,0.74)');
  ctx.fillStyle=gradient;
  ctx.beginPath(); ctx.roundRect(70,127,580,199,23); ctx.fill();
  ctx.fillStyle=gold; ctx.fillRect(92,149,39,3);
  labels(ctx,unit,146,157,17,gold);
  ctx.font='bold 61px Georgia';
  const titleSize=Math.min(61,61*534/ctx.measureText(title).width);
  labels(ctx,title,92,233,titleSize,cream,true);
  labels(ctx,subtitle,95,283,24,cream);
  ctx.restore();
}

export function caption(ctx,t,groups) {
  const group = groups.find(g=>t>=g[0].start && t<g.at(-1).end);
  if (!group) return;
  ctx.font='800 37px Arial';
  const values=group.map(word=>word.word.trim());
  const widths=values.map(w=>ctx.measureText(w).width*1.08);
  const total=widths.reduce((a,b)=>a+b,0)+(widths.length-1)*11;
  const fit=Math.min(1,538/total);
  ctx.save(); ctx.translate(360,1090); ctx.scale(fit,fit);
  ctx.beginPath(); ctx.roundRect(-total/2-18,-43,total+36,65,16);
  ctx.fillStyle='rgba(17,55,63,.94)'; ctx.fill();
  let x=-total/2;
  group.forEach((word,i)=>{
    const active=t>=word.start && t<word.end;
    const boost=active ? 1+0.10*smooth((t-word.start)/0.065)*smooth((word.end-t)/0.065) : 1;
    ctx.save(); ctx.translate(x+widths[i]/2,0); ctx.scale(boost,boost);
    labels(ctx,values[i],0,0,37,active?gold:cream,false,'center');
    ctx.restore(); x+=widths[i]+11;
  });
  ctx.restore();
}

export function book(ctx,x,y,scale,angle=0,open=false) {
  ctx.save(); ctx.translate(x,y); ctx.rotate(angle); ctx.scale(scale,scale);
  if (open) {
    shape(ctx,'M0 -41Q-39 -65 -92 -46V49Q-44 39 0 63Q42 39 92 49V-46Q45 -64 0 -41Z','#2a696e',ink,5);
    shape(ctx,'M0 -40Q-40 -60 -85 -46V39Q-37 35 0 55Q43 35 85 39V-46Q42 -61 0 -40Z','#fff0c5',ink,3);
    shape(ctx,'M0 -40V55M-67 5Q-43 2 -14 14M-67 18Q-43 15 -14 27M18 7Q43 -5 67 -3M18 20Q43 8 67 10',null,'#ae946a',3);
  } else {
    shape(ctx,'M-49 -70H48V66H-49Q-58 61 -58 52V-58Q-58 -66 -49 -70Z','#21646d',ink,5);
    shape(ctx,'M-40 -58H36V49H-40Z',null,gold,3);
    shape(ctx,'M-11 -12Q1 -23 13 -12Q17 0 0 14Q-16 0 -11 -12Z',gold,null);
    shape(ctx,'M-50 58H47',null,cream,5);
  }
  ctx.restore();
}

export function farm(ctx,t,renderActor) {
  const sky=ctx.createLinearGradient(0,0,0,800);
  sky.addColorStop(0,'#73d9de'); sky.addColorStop(1,'#d7ecab');
  ctx.fillStyle=sky; ctx.fillRect(0,0,720,1280);
  ellipse(ctx,573,353,101,101,'#ffe29a');
  shape(ctx,'M-40 623Q120 430 317 552Q460 416 771 593V1370H-40Z','#94be6c',null);
  shape(ctx,'M-40 714Q173 552 351 697Q536 551 771 603V1370H-40Z','#639f59',null);
  shape(ctx,'M-60 1038Q318 690 757 764V1360H-60Z','#cf985b',null);
  for(let i=0;i<6;i++){
    const y=822+i*76;
    shape(ctx,`M-40 ${y+267}Q299 ${y+1} 756 ${y-58}`,null,i%2?'#b67e51':'#e6b070',8);
  }
  shape(ctx,'M64 690V551H241V690Z','#eac488');
  shape(ctx,'M43 557L139 470L261 555Z','#913f34');
  shape(ctx,'M126 691V596H178V691Z','#684733');
  for(const x of [87,205]) shape(ctx,`M${x} 568h25v27h-25Z`,'#8bd2c3',ink,3);
  for(let i=0;i<9;i++){
    const x=494+(i%3)*58, y=925+Math.floor(i/3)*47;
    const sway=Math.sin(t*2+i)*7;
    shape(ctx,`M${x} ${y}q-24 -55 ${sway-25} -64q21 1 28 29q11 -22 32 -31q-3 31 -35 67Z`,'#78b856','#355a3a',3);
  }
  ellipse(ctx,338,943,157,28,'#a16d48');
  renderActor();
}

function arrow(ctx,x,y,dx,dy,color) {
  const angle=Math.atan2(dy,dx);
  ctx.save(); ctx.translate(x+dx,y+dy); ctx.rotate(angle);
  shape(ctx,`M${-Math.hypot(dx,dy)} 0H-3M-16 -10L0 0L-16 10`,null,color,5);
  ctx.restore();
}

function globe(ctx,x,y,r,kind) {
  const palette={
    earth:['#80e5ef','#259bb8','#15527f'],
    moon:['#fff5d8','#dbc69c','#8d847d'],
    sun:['#fff4a5','#ffc950','#e77c30'],
  }[kind];
  const shading=ctx.createRadialGradient(x-r*.35,y-r*.42,r*.08,x,y,r*1.08);
  palette.forEach((color,i)=>shading.addColorStop([0,.55,1][i],color));
  ellipse(ctx,x,y,r,r,shading,kind==='sun'?'#ffe5a4':cyan,kind==='earth'?2.6:1.5);
  ctx.save();
  ctx.translate(x,y); ctx.scale(r/100,r/100);
  ctx.beginPath(); ctx.arc(0,0,98,0,TAU); ctx.clip();
  if(kind==='earth') {
    shape(ctx,'M-98 -33Q-76 -41 -60 -71L-28 -68L-12 -51L-32 -35L-25 -19L-53 -12L-48 11L-65 20L-80 -8L-100 -4ZM-51 17L-29 17L-4 41L-22 73L-41 88L-41 59L-58 36ZM12 -57L33 -69L67 -63L98 -37L98 3L75 7L51 -11L32 -10L41 7L55 21L41 42L33 75L18 52L9 18L-5 9L-13 -20L10 -31ZM65 42L89 39L102 68L79 77L61 67Z','#8acf78',null);
    shape(ctx,'M-93 -13Q-58 -25 -21 -14M0 79Q37 71 63 49M22 -80Q49 -82 86 -57',null,'rgba(226,252,233,.62)',5);
  } else if(kind==='moon') {
    for(const [cx,cy,rx,ry] of [[-31,-35,22,14],[28,-12,17,12],[0,30,23,18],[46,40,7,5],[-58,12,8,11]]) ellipse(ctx,cx,cy,rx,ry,'#ab9b85');
  } else {
    shape(ctx,'M-108 -45Q-54 -11 3 -57T105 -68M-112 1Q-62 33 -8 3T100 -7M-103 48Q-45 70 6 45T105 41',null,'rgba(239,137,45,.48)',8);
  }
  ctx.restore();
}

export function space(ctx,t,{system,question,tangent,reveal,ending}) {
  const backdrop=ctx.createLinearGradient(0,0,720,1280);
  backdrop.addColorStop(0,'#123b59'); backdrop.addColorStop(.54,'#145872'); backdrop.addColorStop(1,'#15384d');
  ctx.fillStyle=backdrop; ctx.fillRect(0,0,720,1280);
  for(let i=1;i<=67;i++){
    const x=(i*173.83)%720, y=(i*79.67+system*15)%1280;
    ellipse(ctx,x,y,i%8===0?2.25:1.05,i%8===0?2.25:1.05,i%5===0?gold:'#88c8ca');
  }
  const sun=smooth(system);
  const centerX=360, centerY=638+sun*38;
  const reach=197+sun*51;
  const squash=.77+sun*.10;
  const angle=-0.96+(t-question)*0.42;
  const sx=centerX+reach*Math.cos(angle);
  const sy=centerY+reach*squash*Math.sin(angle);
  ellipse(ctx,centerX,centerY,reach,reach*squash,null,'#80c7cf',2.5);
  ellipse(ctx,centerX,centerY,reach+21,(reach+21)*squash,null,'rgba(128,199,207,.19)',1);
  if(sun>0) {
    ctx.save(); ctx.globalAlpha=sun; globe(ctx,centerX,centerY,105*sun,'sun'); ctx.restore();
  }
  if(sun<1) globe(ctx,centerX+(sx-centerX)*sun,centerY+(sy-centerY)*sun,90-58*sun,'earth');
  if(sun>0.999) globe(ctx,sx,sy,32,'earth');
  if(sun<.98) {
    ctx.save(); ctx.globalAlpha=1-sun;
    globe(ctx,sx,sy,34,'moon');
    const thetaX=Math.cos(angle), thetaY=Math.sin(angle);
    const inward=Math.hypot(thetaX,thetaY*squash);
    const tx=-thetaY, ty=squash*thetaX, length=Math.hypot(tx,ty);
    arrow(ctx,sx-35*thetaX/inward,sy-35*thetaY*squash/inward,-58*thetaX/inward,-58*thetaY*squash/inward,gold);
    if(t>tangent) {
      ctx.globalAlpha=(1-sun)*smooth((t-tangent)*2);
      arrow(ctx,sx+34*tx/length,sy+34*ty/length,60*tx/length,60*ty/length,cyan);
    }
    ctx.restore();
  }
  if(t<reveal) {
    editorial(ctx,'MIOLONÁRIO  /  MECÂNICA CELESTE',sun>.5?'Terra e Sol':'Terra e Lua','Diagrama esquemático · fora de escala',(t-question)*1.8);
    if(sun<.4 && t>question+1) {
      shape(ctx,'M98 946H137',null,gold,5);
      labels(ctx,'Gravidade',151,953,24,gold);
      if(t>tangent) {
        shape(ctx,'M362 946H403',null,cyan,5);
        labels(ctx,'Velocidade lateral',417,953,24,cyan);
      }
    }
  } else {
    ctx.save(); ctx.globalAlpha=smooth((t-reveal)*2.1);
    labels(ctx,'A TERRA E O CÉU',360,194,23,gold,false,'center');
    labels(ctx,'ISAAC',360,298,104,cream,true,'center');
    labels(ctx,'NEWTON',360,397,104,cream,true,'center');
    if(ending>0) {
      ctx.globalAlpha=ending;
      apple(ctx,360,676,64,-.13);
      labels(ctx,'AS MESMAS LEIS',360,929,32,gold,false,'center');
    }
    ctx.restore();
  }
}
