// Seek-safe scientific illustrations. Each draw is determined only by absolute time.
const C={bg:'#f6ebd7',dark:'#263c49',water:'#28b8d4',sebum:'#f2b84a',
 skin:'#f1a690',dermis:'#bd726e',care:'#36b999',uv:'#8755bc',
 red:'#d95657',cream:'#fff8e9',pale:'#d9f2ed'};
const tau=2*Math.PI;
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const lerp=(a,b,p)=>a+(b-a)*p;
function path(g,pts,fill,stroke=null,w=3){
  g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);
  g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
}
function rect(g,x,y,w,h,fill,r=0,stroke=null,line=3){
  g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=line;g.stroke()}
}
function circle(g,x,y,r,fill,stroke=null,line=3,ys=1){
  g.beginPath();g.ellipse(x,y,r,r*ys,0,0,tau);
  if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=line;g.stroke()}
}
function line(g,points,color=C.dark,w=4,dash=[]){
  g.beginPath();g.moveTo(...points[0]);for(const p of points.slice(1))g.lineTo(...p);
  g.strokeStyle=color;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.setLineDash(dash);g.stroke();g.setLineDash([]);
}
function text(g,s,x,y,size=30,color=C.dark,align='left',weight=700){
  g.textAlign=align;g.textBaseline='middle';g.font=`${weight} ${size}px Arial,sans-serif`;
  g.fillStyle=color;g.fillText(s,x,y);
}
function title(g,index,heading,t=0){
  if(index!==0&&index!==12&&t>.2&&t<.82)return;
  rect(g,44,67,632,91,'rgba(255,248,233,.94)',18);
  rect(g,58,88,7,49,index===9||index===10||index===11?C.uv:C.care,3);
  text(g,String(index+1).padStart(2,'0'),85,113,21,C.dermis);
  const fit=Math.min(40,530/Math.max(1,heading.length*.58));
  text(g,heading,133,114,fit,C.dark);
}
function tag(g,words,x,y,color=C.dark,bg=C.cream,size=23){
  g.font=`700 ${size}px Arial`;
  const width=Math.min(635,g.measureText(words).width+33);
  rect(g,x,y-24,width,48,bg,13);
  rect(g,x+8,y-11,5,22,color,2);
  text(g,words,x+22,y,size,color);
}
function background(g,kind='micro'){
  const grad=g.createLinearGradient(0,0,720,1280);
  if(kind==='micro'){grad.addColorStop(0,'#fbf1df');grad.addColorStop(.55,'#f2ddd0');grad.addColorStop(1,'#d8ecdf')}
  else{grad.addColorStop(0,'#e9f7ee');grad.addColorStop(1,'#c3e9e8')}
  g.fillStyle=grad;g.fillRect(0,0,720,1280);
  for(let i=0;i<15;i++){
    circle(g,(i*211+77)%720,210+(i*153)%700,3+i%3,'rgba(255,255,255,.28)');
  }
}
function water(g,x,y,scale=1,angle=0){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
  line(g,[[-15,-12],[0,0],[15,-12]],'#5396b1',5);
  circle(g,0,0,14,'#ef6863','#ae4a4e',2);
  circle(g,-15,-12,8,'#fffdf2','#738d9b',2);
  circle(g,15,-12,8,'#fffdf2','#738d9b',2);
  g.restore();
}
function drop(g,x,y,r=C.water){
  g.save();g.translate(x,y);
  g.beginPath();g.moveTo(0,-38);g.bezierCurveTo(-15,-17,-25,-1,-24,14);
  g.arc(0,14,24,Math.PI,0,true);g.bezierCurveTo(25,-3,13,-20,0,-38);
  g.fillStyle=r;g.fill();g.strokeStyle=C.dark;g.lineWidth=3;g.stroke();
  circle(g,-8,6,4,'#bceaf2');g.restore();
}
function atom(g,x,y,r,color,label=''){
  circle(g,x+4,y+6,r,'rgba(38,60,73,.15)');
  circle(g,x,y,r,color,C.dark,3);
  circle(g,x-r*.32,y-r*.39,r*.27,'rgba(255,255,255,.44)');
  if(label)text(g,label,x,y+2,Math.max(20,r*.80),C.dark,'center');
}
function skin(g,p=0,mode='healthy'){
  // A longitudinal section, with the opening of a follicle at x=350.
  g.save();
  const dolly=mode==='acne'?smooth((p-.12)/.55)*.14:0;
  g.translate(360,615);g.scale(1+dolly,1+dolly);g.translate(-360,-615);
  const grad=g.createLinearGradient(0,300,0,900);
  grad.addColorStop(0,'#f9cab2');grad.addColorStop(.42,C.skin);grad.addColorStop(1,'#c77975');
  path(g,[[42,410],[242,382],[330,409],[351,400],[378,413],[678,381],[678,922],[42,922]],grad,C.dark,5);
  for(let i=0;i<10;i++){
    const x=65+i*68,y=394+Math.sin(i*1.41)*12;
    circle(g,x,y+16,24,'rgba(255,245,225,.23)');
    line(g,[[x-15,y+43],[x+10,y+49]],'rgba(128,79,76,.28)',2);
  }
  path(g,[[42,410],[242,382],[330,409],[351,400],[378,413],[678,381],[678,478],[42,508]],'#f8c7ad',C.dark,4);
  for(let i=0;i<6;i++){
    const x=53+i*102;
    if(x>295&&x<408)continue;
    rect(g,x,425-(x>350?i*5:i*3),86,36,'#edaa95',9,'#bc796f',2);
  }
  // Hair follicle infundibulum: hole at 350,412 and shaft beneath.
  g.beginPath();g.moveTo(330,412);g.bezierCurveTo(315,512,321,662,342,717);
  g.bezierCurveTo(350,748,378,734,385,705);g.bezierCurveTo(400,630,397,509,376,411);
  g.fillStyle='#a86665';g.fill();g.strokeStyle=C.dark;g.lineWidth=4;g.stroke();
  g.beginPath();g.moveTo(340,660);g.quadraticCurveTo(347,492,352,384);
  g.strokeStyle='#473d40';g.lineWidth=10;g.stroke();
  // Lobules of the sebaceous gland connect to the channel.
  for(const [x,y,r] of [[440,561,31],[461,607,38],[409,613,33],[435,649,28]])
    circle(g,x,y,r,'#f7bd73','#b77959',3,1.12);
  for(let j=0;j<22;j++){
    const x=86+(j*71)%575,y=535+(j*97)%343;
    circle(g,x,y,9+(j%3)*2,'rgba(255,213,189,.34)','#c2847c',1,.64);
    circle(g,x-3,y-2,2,'rgba(161,81,84,.35)');
  }
  line(g,[[416,603],[374,593]],'#b77959',8);
  const grains=mode==='acne'?Math.floor(7+12*smooth(p*1.5)):mode==='clean'?1:3;
  for(let i=0;i<grains;i++){
    const progress=mode==='acne'?smooth((p-i*.024)/.60):1;
    const y=410+i*10*progress,x=348+Math.sin(i*4.8+p*2)*13;
    circle(g,x,y,5+i%3,C.sebum);
    if(mode==='acne')circle(g,x+11,y+5,4,'#fce2be','#ce9881',1);
  }
  if(mode==='acne'&&p>.48){
    circle(g,353,402,13*smooth((p-.48)/.16),'#745247');
    circle(g,398,413,12+8*smooth((p-.48)/.4),'rgba(217,86,87,.33)');
    for(let i=0;i<5;i++)circle(g,415+Math.sin(i*4)*24,498+i*23,4,C.red);
  }
  if(mode==='clean'){
    for(let i=0;i<7;i++)circle(g,355+i*8,440+i*14,4,C.water);
  }
  // Cutaway side gives section a thickness cue, independent of physical scale.
  path(g,[[678,381],[708,410],[708,963],[678,922]],'#a95d61','#7a5555',3);
  path(g,[[42,922],[678,922],[708,963],[72,963]],'#a66265','#7a5555',3);
  g.restore();
}
function labelsOnSkin(g,mode='base'){
  line(g,[[350,392],[432,300],[568,300]],C.dark,3);
  tag(g,'PORO',460,274);
  line(g,[[452,575],[570,516]],C.sebum,4);tag(g,'SEBO',505,489,'#865817');
  tag(g,'FOLÍCULO',95,760);
  if(mode==='acne'){tag(g,'CÉLULAS MORTAS',62,322,C.dermis);tag(g,'INFLAMAÇÃO',445,790,C.red)}
}
function surfactant(g,x,y,a=0,s=1){
  g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
  line(g,[[0,0],[0,45],[7,59],[-6,73],[0,88]],'#d39b4b',7);
  circle(g,0,0,14,C.care,C.dark,3);
  g.restore();
}
function brick(g,p=0,damaged=false,t=0){
  background(g);
  const morph=smooth((p-.12)/.38), damage=damaged?smooth((p-.48)/.40):0;
  const wallY=lerp(335,360,morph),wallH=lerp(586,480,morph);
  rect(g,62,wallY,596,wallH,morph<.25?'#b3746d':'#c6877b',25,C.dark,3);
  g.save();g.beginPath();g.rect(72,wallY+10,578,wallH-15);g.clip();
  for(let row=0;row<6;row++)for(let col=-1;col<5;col++){
    const x=80+col*137+(row%2?-64:0),y=363+row*82;
    const loose=damage*(col===2&&row>=1&&row<=4?1:0);
    g.save();g.translate(x+66,y+41);g.rotate(Math.sin(row*2+col)*.075*morph+loose*.12);
    rect(g,-62+loose*18,-lerp(40,21,morph),124,lerp(80,42,morph),
      morph>.5?'#f7b9a5':'#edb29e',lerp(5,21,morph),C.dark,2);
    if(morph>.04){
      circle(g,0,0,10*morph,'rgba(174,102,109,.33)');
      for(let k=0;k<3;k++)circle(g,-40+k*37,35-13*morph,5*morph,
        loose?'#e18778':'#d7a566');
    }
    g.restore();
  }
  g.restore();
  // Both sides use the same corneocytes; the impaired side has fewer lipid bridges.
  for(let i=0;i<72;i++){
    const x=94+(i*71)%537,fract=((t*.31+i*.087)%1);
    const preserved=x<360;
    if(preserved&&i%5!==0)continue;
    if(!preserved&&i%3===0&&damage<.35)continue;
    const y=358+fract*470;
    circle(g,x+Math.sin(t*2.6+i)*11,y,4+2*(i%2),
      preserved?'rgba(42,163,208,.48)':'rgba(42,163,208,.86)');
  }
  if(morph>.5){
    tag(g,damaged?'BARREIRA PRESERVADA':'CERAMIDAS · LIPÍDIOS',68,840,C.care);
    if(damaged)tag(g,'BARREIRA COMPROMETIDA',352,903,C.red,C.cream,20);
    tag(g,'CORNEÓCITOS + LIPÍDIOS',74,286,C.dermis);
  }else tag(g,'TIJOLOS + CIMENTO → ESTRATO CÓRNEO',63,990,C.dermis,C.cream,21);
}
function dna(g,p){
  background(g,'cool');
  for(let z=0;z<6;z++){
    const y=275+z*123;
    circle(g,350,y,175-z*13,'rgba(88,126,184,.065)');
  }
  const n=18;
  for(let i=0;i<n;i++){
    const y=300+i*36,angle=i*.49+p*.18;
    const x1=360+92*Math.cos(angle),x2=360-92*Math.cos(angle);
    const depth=Math.sin(angle),r1=depth>0?13:10;
    line(g,[[x1,y],[x2,y]],i%2?'#c9ad7f':'#85c5bd',8);
    // Bases are paired across the two strands; this is a schematic, not a chemical model.
    circle(g,x1,y,r1,i%2?C.care:C.water,C.dark,2);
    circle(g,x2,y,r1,i%2?C.sebum:C.red,C.dark,2);
    if(i>0){
      const prev=angle-.49;
      line(g,[[360+92*Math.cos(prev),y-36],[x1,y]],C.uv,6);
      line(g,[[360-92*Math.cos(prev),y-36],[x2,y]],'#e192a5',6);
    }
  }
  if(p>.48){
    line(g,[[405,516],[433,552]],C.red,12);
    circle(g,420,539,25,'rgba(217,86,87,.3)',C.red,3);
    line(g,[[427,536],[540,482],[617,482]],C.red,3);
    tag(g,'DANO AO DNA',423,453,C.red);
  }
}
function product(g,x,y,kind,label,color){
  g.save();g.translate(x,y);
  if(kind==='soap')rect(g,-70,-92,140,180,'#f5e0b8',32,C.dark,5);
  else {rect(g,-66,-130,132,243,'#f4f5e6',21,C.dark,5);rect(g,-36,-149,72,25,color,6,C.dark,3)}
  rect(g,-54,-22,108,72,color,14);
  text(g,label,0,7,18,C.cream,'center');
  g.restore();
}
function callout(g,s,where='bottom',color=C.dark){
  const y=where==='bottom'?945:214;
  rect(g,48,y,624,82,'rgba(255,248,233,.96)',20);
  g.font='700 30px Arial,sans-serif';
  const size=Math.min(30,30*570/g.measureText(s).width);
  text(g,s,360,y+42,size,color,'center');
}
function simpleMolecule(g,kind,p){
  if(kind==='water'){
    const x=360,y=568;
    atom(g,x,y,85,'#ec6e68','O');
    const show=smooth(p*3);
    g.save();g.globalAlpha=show;
    const ax=103*show,ay=80*show;
    line(g,[[x,y],[x-ax,y+ay]],'#769ca8',13);
    line(g,[[x,y],[x+ax,y+ay]],'#769ca8',13);
    atom(g,x-ax,y+ay,50,'#fff9ef','H');atom(g,x+ax,y+ay,50,'#fff9ef','H');
    g.restore();
    if(p>.30){
      tag(g,'H₂O',83,359,C.water);
      tag(g,'OXIGÊNIO',92,809,C.red);
      tag(g,'HIDROGÊNIO',410,809,C.water);
    }
    if(p>.58){
      circle(g,x,y,113,'rgba(83,159,191,.12)','#9dd9e2',2);
      tag(g,'δ−',257,476,C.water);tag(g,'δ+',170,665,C.water);tag(g,'δ+',476,665,C.water);
      callout(g,'POLAR  ·  carga total = zero','bottom',C.water);
    }
  }
  if(kind==='glycerin'){
    const xs=[205,360,515],ys=[575,545,575];
    for(let i=0;i<3;i++){
      if(i)line(g,[[xs[i-1],ys[i-1]],[xs[i],ys[i]]],C.dark,9);
      atom(g,xs[i],ys[i],35,'#b4c8c1','C');
      line(g,[[xs[i],ys[i]+34],[xs[i],ys[i]+135]],C.dark,6);
      atom(g,xs[i],ys[i]+140,27,'#ea7670','O');
      atom(g,xs[i]+36,ys[i]+161,16,'#fff8e7','H');
      if(p>.36)circle(g,xs[i],ys[i]+137,53,'rgba(40,184,212,.08)',C.water,2);
      if(p>.48){const d=water(g,xs[i]-43,ys[i]+218,1.2,i*.4);
        line(g,[[xs[i]-8,ys[i]+175],[xs[i]-32,ys[i]+193]],C.water,3,[5,6])}
    }
    tag(g,'GLICERINA  C₃H₈O₃',152,328,C.care);
    if(p>.50)callout(g,'3 grupos OH  ·  ligações de hidrogênio','bottom',C.water);
  }
  if(kind==='salicylic'){
    const vertices=Array.from({length:6},(_,i)=>{
      const a=-Math.PI/2+i*tau/6;return [350+121*Math.cos(a),585+121*Math.sin(a)]
    });
    for(let i=0;i<6;i++)line(g,[vertices[i],vertices[(i+1)%6]],C.dark,10);
    for(let i of [0,2,4]){
      const a=vertices[i],b=vertices[(i+1)%6];
      line(g,[[a[0]*.9+350*.1,a[1]*.9+585*.1],
              [b[0]*.9+350*.1,b[1]*.9+585*.1]],C.dark,3);
    }
    const a=vertices[0],b=vertices[1];
    line(g,[a,[a[0]+4,a[1]-82]],C.dark,5);
    atom(g,a[0]+4,a[1]-98,29,C.red,'O');
    line(g,[[a[0]+29,a[1]-108],[a[0]+46,a[1]-117]],C.dark,4);
    text(g,'H',a[0]+62,a[1]-123,26);
    line(g,[b,[b[0]+86,b[1]-39]],C.dark,5);
    atom(g,b[0]+105,b[1]-47,27,'#c6c4b7','C');
    line(g,[[b[0]+124,b[1]-61],[b[0]+165,b[1]-96]],C.dark,4);
    line(g,[[b[0]+115,b[1]-70],[b[0]+156,b[1]-105]],C.dark,3);
    atom(g,b[0]+176,b[1]-102,22,C.red,'O');
    line(g,[[b[0]+122,b[1]-26],[b[0]+145,b[1]+8]],C.dark,4);
    atom(g,b[0]+152,b[1]+15,23,C.red,'O');text(g,'H',b[0]+184,b[1]+15,23);
    tag(g,'ÁCIDO SALICÍLICO  C₇H₆O₃',92,267,C.care);
    if(p>.42)callout(g,'OH adjacente ao grupo carboxila','bottom',C.care);
  }
}
export function draw(g,t,index,scene,world){
  const p=clamp((t-scene.start)/(scene.end-scene.start));
  g.clearRect(0,0,720,1280);
  const science=(index===2&&p<.57)||(index===8&&p>=.17&&p<.64)||(index===10&&p>.22);
  const everyday=[0,9].includes(index)||(index===12&&p>=.54)||(index===1&&p<.22)
    ||(index===4&&p<.23)||(index===5&&p<.15)
    ||(index===6&&p<.19)||(index===8&&p<.17)||(index===11&&p<.25);
  if(!everyday&&!science)background(g,index>=9?'cool':'micro');
  switch(index){
    case 0:{
      if(p<.20){
        const bg=g.createLinearGradient(0,0,0,1280);
        bg.addColorStop(0,'#fce8c8');bg.addColorStop(1,'#b8ded6');
        g.fillStyle=bg;g.fillRect(0,0,720,1280);
        rect(g,75,550,570,405,'#e9cfaf',35,C.dark,5);
        rect(g,135,570,431,120,'#fff6e7',48);
        g.save();g.beginPath();g.rect(103,430,520,440);g.clip();
        const bitmap=world.rig.actor.children[0].material.map.image;
        const wake=smooth(p/.20);
        g.drawImage(bitmap,85-35*wake,356-65*wake,550+70*wake,820+75*wake);
        g.restore();
        rect(g,78,798,580,277,'#75b8b0',40,C.dark,5);
        line(g,[[105,841],[637,842]],'#b8e3d6',7);
        for(let i=0;i<3;i++)
          line(g,[[484+i*25,559],[492+i*25,569]],C.sebum,5);
      }
      rect(g,496,411,154,104,'#f9f0db',20,C.dark,4);
      text(g,'07:00',573,463,41,C.dark,'center');
      if(p>.3){
        for(let i=0;i<13;i++){
          const period=((p-.30)*5+i*.19)%1;
          g.save();g.translate(285+i*16+Math.sin(t*4+i)*10,380+period*450);
          g.scale(.35,.35);drop(g,0,0,C.water);g.restore();
        }
      }
      if(p>.65){
        g.save();
        const pop=smooth((p-.65)/.08);
        g.translate(362,858);g.scale(pop,pop);g.translate(-362,-858);
        rect(g,68,782,588,134,'#fff8ea',38,C.dark,4);
        text(g,'Comprar produto pra pele?',362,826,29,C.dark,'center');
        text(g,'Isso é coisa de mulher!',362,866,27,C.dermis,'center');
        circle(g,529,924,8,'#fff8ea');circle(g,541,944,5,'#fff8ea');
        g.restore();
      }
      break;
    }
    case 1:{
      if(p<.22){drop(g,438,466+p*650,C.water)}
      else {skin(g,p);labelsOnSkin(g);
         if(p>.55){tag(g,'SEBO — GORDURA NATURAL',72,865,'#9f7220');
          callout(g,'O sebo também ajuda a proteger a pele','bottom',C.dark)}}
      break;
    }
    case 2:{
      if(p<.38){
        if(p>.12){
          tag(g,'O MAIS ELETRONEGATIVO → δ−',77,355,C.water,C.cream,22);
          tag(g,'HIDROGÊNIOS → δ+',100,813,C.water);
          if(p>.24)tag(g,'104,5° · MOLÉCULA NEUTRA',78,904,C.dark);
          if(p>.29)callout(g,'Densidade eletrônica maior perto do O','bottom',C.water);
        }
        if(p>.30)for(let i=0;i<5;i++){
          const x=110+i*115,shift=Math.sin(t*1.3+i)*15;
          line(g,[[x,750+shift],[x+44,716+shift]],C.water,2,[5,7]);
        }
      }
      else if(p<.57){
        tag(g,'CADEIA DE GORDURA',74,324,'#946318');
        tag(g,'PREDOMINANTEMENTE APOLAR',94,888,'#946318');
        callout(g,'A água prefere interagir com a própria água','bottom');
      }else if(p<.80){
        rect(g,90,381,538,496,'rgba(184,224,223,.32)',30,C.dark,6);
        rect(g,100,625,518,243,'rgba(40,184,212,.24)',0);
        const agitation=1-smooth((p-.57)/.23);
        for(let i=0;i<22;i++){
          const x=148+(i*197)%419,y=427+(i*101)%338;
          circle(g,x+Math.sin(i*4+p*47)*36*agitation,y+(1-agitation)*(y<615?-148:100),
            12+i%3*5,C.sebum,'#c98636',2);
          if(i<12)water(g,x,y+110,1.1,i*.4);
        }
        tag(g,'ÁGUA + ÓLEO',157,981,C.water);
        callout(g,'Agitar dispersa; depois as fases se separam','bottom');
      }else{skin(g,p);for(let i=0;i<8;i++)drop(g,96+i*70,290+(p-.8)*410,C.water);
        tag(g,'PARTE DO SEBO PERMANECE',81,1008,'#946318')}
      break;
    }
    case 3:{
      skin(g,p,'acne');labelsOnSkin(g,'acne');
      for(let i=0;i<14;i++){
        const progress=smooth((p-.15-i*.025)/.60);
        if(progress>0){
          const x=450-101*progress+Math.sin(i*3.2+p*4)*8;
          const y=548-125*progress+i*5;
          circle(g,x,y,3+i%3,'#eeba70','#986451',1);
        }
      }
      if(p>.16)for(let i=0;i<20;i++){
        const phase=((p-.16)*2.2+i*.071)%1;
        const x=320+phase*115+Math.sin(i*2.7+phase*5)*11;
        const y=390+phase*230;
        circle(g,x,y,3+i%3,phase>.75?'#e4aa6a':'#efd0a9');
      }
      if(p>.28)tag(g,'CRAVO ABERTO',47,988,C.dark);
       if(p>.58)tag(g,'CRAVO FECHADO',394,878,C.dark);
      if(p>.78)callout(g,'Hormônios + microbiota + inflamação','bottom',C.red);
      break;
    }
    case 4:{
      if(p<.23) {product(g,510,827,'soap','CORPO',C.sebum);
        for(let i=0;i<11;i++)circle(g,100+i*45,700+Math.sin(i*4+t)*40,15+i%3*5,'#f5f9e7',C.water,2)}
      else if(p<.45){
        surfactant(g,360,505,-.2,2.2);
        tag(g,'CABEÇA HIDROFÍLICA',54,358,C.care);
        tag(g,'CAUDA HIDROFÓBICA',255,865,'#a77420');
        callout(g,'Cabeça na água · cauda na gordura','bottom');
      }else {
        const grow=smooth((p-.45)/.30),cx=360+85*smooth((p-.79)/.21);
        circle(g,cx,632,147,'#f1ba57','#b77b37',5);
        for(let i=0;i<28;i++){
          const a=tau*i/28+(p-.45)*.13;
          const radius=155+(1-smooth((p-.45-i*.006)/.22))*235;
          const x=cx+radius*Math.cos(a),y=632+radius*Math.sin(a);
          surfactant(g,x,y,a+Math.PI/2,.82);
        }
        for(let i=0;i<23;i++){
          const x=(93+i*173)%630+45,y=346+(i*103)%620;
          if(Math.hypot(x-cx,y-632)>237)water(g,x+Math.sin(t+i)*12,y,.8,(i%4)*.2);
        }
        if(p>.61)tag(g,'MICELA · CABEÇAS PARA A ÁGUA',94,1008,C.care);
        if(p>.79){
          for(let i=0;i<8;i++)drop(g,110+i*84,300+(p-.79)*800,C.water);
        }
      }
      break;
    }
    case 5:{
      if(p<.15){callout(g,'Problema resolvido?','bottom')}
       else {brick(g,p,p>.48,t);
        if(p>.68)callout(g,'Mais perda de água · ressecamento possível','bottom',C.red)}
      break;
    }
    case 6:{
      if(p<.19){product(g,491,840,'bottle','FACIAL',C.care);
        tag(g,'LIMPEZA SUAVE',70,348,C.care)}
      else if(p<.48)simpleMolecule(g,'salicylic',p/.48);
       else{
        skin(g,p,'acne');labelsOnSkin(g,'acne');
        for(let i=0;i<14;i++){
          const progress=((p-.48)*3.4+i*.096)%1;
          circle(g,342+Math.sin(i*2.1+p*14)*18,450+progress*255,
            5+2*(i%2),C.care,C.dark,2);
          if(i<10&&p>.58){
            const release=((p-.58)*3+i*.133)%1;
            circle(g,352+release*165+Math.sin(i*2.6)*8,419+release*190,
              4+i%3,'#edc493','#bd8771',1);
          }
        }
        if(p>.59)tag(g,'USO ADEQUADO · SEMANAS',66,984,C.care);
        if(p>.72)callout(g,'Opcional para acne. Pode causar irritação.','bottom',C.red);
      }break;
    }
    case 7:{
      tag(g,'OLEOSIDADE',93,361,'#a6721f');
      tag(g,'HIDRATAÇÃO',93,667,C.water);
      rect(g,91,416,540,61,'#e7d9c7',20);
      rect(g,91,416,485*smooth(p*2),61,C.sebum,20);
      rect(g,91,723,540,61,'#d9e5e2',20);
      rect(g,91,723,131,61,C.water,20);
      for(let i=0;i<12;i++){
        circle(g,117+i*37,567+Math.sin(i*3)*27,13,C.sebum);
        water(g,117+i*37,852+Math.sin(i*3)*24,1.3);
      }
      callout(g,'GORDURA ≠ ÁGUA','bottom',C.dark);
      break;
    }
    case 8:{
      if(p<.17){product(g,478,846,'bottle','CREME',C.care)}
      else if(p<.64){
        tag(g,'GLICERINA · C₃H₈O₃',151,310,C.care);
        tag(g,'TRÊS GRUPOS HIDROXILA — OH',75,841,C.water,C.cream,21);
        if(p>.37)callout(g,'Ligações de hidrogênio atraem água','bottom',C.water);
      }
      else{
         brick(g,p,false,t);
        tag(g,'CERAMIDAS = LIPÍDIOS DA BARREIRA',56,278,C.care, C.cream,21);
        callout(g,'Hidratante não comedogênico: opção para acne','bottom');
      }
      break;
    }
    case 9:{
      rect(g,75,402,574,107,'rgba(255,248,233,.92)',20);
      text(g,'LUZ VISÍVEL',360,443,32,C.dark,'center');
      for(let i=0;i<7;i++)rect(g,94+i*76,488,72,28,
        ['#d95250','#ed9c4d','#f4d36b','#79c48c','#55aabb','#6976b8','#8662b6'][i]);
      if(p>.30){for(let i=0;i<8;i++)
        line(g,[[588+i*5,377],[410+(i%4)*34,710+i*39]],C.uv,2.5,[7,10]);
        tag(g,'ULTRAVIOLETA · INVISÍVEL',76,727,C.uv)}
      if(p>.55){
        tag(g,'UVA → relativamente mais fundo',67,828,C.uv,C.cream,23);
        tag(g,'UVB → camadas mais superficiais',67,892,C.uv,C.cream,23);
      }
      if(p>.75)callout(g,'Violeta usado aqui é apenas ilustração','bottom',C.uv);
      if(p>.84){
        rect(g,66,785,586,137,'#f5bfad',22,C.dark,4);
        rect(g,66,785,586,34,'#f9d6bc',14);
        line(g,[[399,644],[387,806]],C.uv,5);
        line(g,[[474,644],[474,874]],C.uv,5);
        tag(g,'UVB',94,837,C.uv,C.cream,20);
        tag(g,'UVA',475,876,C.uv,C.cream,20);
      }
      break;
    }
    case 10:{
      if(p<.22){
        const zoom=smooth(p/.22);
        g.save();g.translate(410,710);g.scale(1+zoom*1.9,1+zoom*1.9);
        g.translate(-410,-710);
        skin(g,p);circle(g,410,730,91,'#f5bdab','#a56d6d',5);
        circle(g,410,730,46,'#b0a8ba',C.dark,3);g.restore();
        tag(g,'PELE → CÉLULA → NÚCLEO',70,1010,C.uv);
      }else{
        tag(g,'DNA · DUPLA HÉLICE',76,250,C.uv);
        if(p>.43){
          const danger=smooth((p-.43)/.13);
          circle(g,443,594,36*danger,'rgba(217,86,87,.32)',C.red,3);
          line(g,[[443,594],[534,560]],C.red,3);
          tag(g,'DANO LOCALIZADO',425,522,C.red,C.cream,20);
          if(p>.68)for(let i=0;i<6;i++)
            circle(g,445+Math.sin(t*1.8+i*3)*48,598+Math.cos(t+i)*29,5,C.care);
        }
        if(p>.62)callout(g,'Reparo existe; risco cresce com dano acumulado','bottom',C.uv);
        if(p>.83)tag(g,'UVA · OXIDAÇÃO · COLÁGENO',75,870,C.uv);
      }break;
    }
    case 11:{
      if(p<.25)product(g,478,874,'bottle','FPS 30+',C.uv);
      else{
        skin(g,p);
        line(g,[[71,386],[649,362]],C.care,14);
        for(let i=0;i<12;i++){
          const x=130+i*44,y=235+(i%3)*35,hit=365+(i%3)*8;
          line(g,[[x,y],[x+20,hit]],C.uv,5,[18,14]);
          const travel=(t*.76+i*.21)%1;
          circle(g,x+20*travel,lerp(y,hit,travel),5+i%3,
            'rgba(143,87,196,.78)');
          if(i%5!==0){
            circle(g,x+20,hit,10+3*Math.sin(t*4+i),C.care);
            const rebound=(t*.56+i*.17)%1;
            circle(g,x+20+rebound*39,hit-rebound*94,4,'rgba(56,185,153,.75)');
          }
        }
        const sweep=((t*.21)%1);
        line(g,[[71+520*sweep,385-23*sweep],[115+520*sweep,380-23*sweep]],
          'rgba(255,255,255,.8)',6);
        if(p<.74)tag(g,'PROTEÇÃO UVA + UVB',71,984,C.uv);
        if(p>.55)tag(g,'FPS 30+ · AMPLO ESPECTRO',71,p>.74?887:1041,C.uv);
        if(p>.74){
          circle(g,565,292,67,C.cream,C.uv,5);
          line(g,[[565,292],[565,251],[597,292]],C.uv,5);
          text(g,'2 h',565,341,24,C.uv,'center');
          callout(g,'Ao ar livre: a cada 2 h; após água e suor','bottom',C.uv);
        }
      }break;
    }
    case 12:{
      if(p<.54){
        for(const [i,label,col] of [[0,'1 · LIMPAR',C.water],[1,'2 · HIDRATAR',C.care],[2,'3 · PROTEGER',C.uv]]){
          const rise=smooth((p-i*.045)/.16),x=150+i*208,y=546+(1-rise)*470;
          g.save();g.globalAlpha=Math.max(.04,rise);
          product(g,x,y,'bottle',label.split(' · ')[1],col);
          text(g,label,x,756+(1-rise)*440,23,C.dark,'center');
          if(i===0)surfactant(g,x,903+(1-rise)*440,Math.sin(t*2)*.15,.8);
          else if(i===1)water(g,x,881+(1-rise)*440,2,Math.sin(t*1.5)*.12);
          else line(g,[[x-30,879+(1-rise)*440],[x+31,931+(1-rise)*440]],C.uv,6);
          g.restore();
        }
      }else{
        if(p<.75){
          const uvX=530,uvY=290;
          circle(g,uvX,uvY,53,C.uv,C.dark,5);
          rect(g,uvX-39,uvY-13,35,26,C.dark,8);
          rect(g,uvX+5,uvY-13,35,26,C.dark,8);
          line(g,[[uvX-3,uvY-6],[uvX+6,uvY-6]],C.dark,5);
          line(g,[[uvX-18,uvY+24],[uvX+19,uvY+24]],C.cream,3);
          text(g,'GAG VISUAL',uvX,uvY+73,16,C.uv,'center');
          rect(g,89,789,554,124,C.cream,30,C.dark,3);
          text(g,'Isso é coisa de mulher!',360,851,26,C.dermis,'center');
          tag(g,'UV não pergunta seu gênero.',73,972,C.uv);
        }else{
          rect(g,124,776,472,98,C.cream,30,C.dark,3);
          text(g,'É... faz sentido.',360,824,35,C.care,'center');
          rect(g,54,944,612,92,'rgba(255,248,233,.94)',17);
          text(g,'Acne persistente, dolorosa ou com cicatrizes:',360,974,20,C.dark,'center');
          text(g,'procure avaliação dermatológica.',360,1004,21,C.dark,'center');
        }
      }break;
    }
  }
   title(g,index,scene.title,p);
  // A diagram's bottom is reserved for the captions host (outside this canvas).
}
function smoothing(v,start,end){return smooth((v-start)/(end-start))}

export function drawCaptions(ctx,time,groups){
  ctx.clearRect(0,0,720,1280);
  const group=groups.find(group=>time>=group[0].start&&time<group.at(-1).end);
  if(!group)return;
  const words=group.map(w=>w.word.trim());
  ctx.font='800 34px Arial,sans-serif';
  const widths=words.map(w=>ctx.measureText(w).width);
  const sum=widths.reduce((a,b)=>a+b,0)+(words.length-1)*13;
  const fit=Math.min(1,525/sum);
  ctx.save();ctx.translate(360,1118);ctx.scale(fit,fit);
  rect(ctx,-sum/2-23,-39,sum+46,76,'rgba(38,60,73,.96)',15);
  let x=-sum/2;
  group.forEach((w,i)=>{
    const active=time>=w.start&&time<w.end;
    const z=active?1+.1*smooth((time-w.start)/.09)*smooth((w.end-time)/.09):1;
    ctx.save();ctx.translate(x+widths[i]/2,0);ctx.scale(z,z);
    text(ctx,words[i],0,0,34,active?'#f8cb70':'#fff8e9','center',800);
    ctx.restore();x+=widths[i]+13;
  });
  ctx.restore();
}
