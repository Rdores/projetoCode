import {timing} from './assets/runtime/project-data.mjs';
import {makeWorld} from './world.mjs';
const W=makeWorld(document.querySelector('#world'));
const ctx=document.querySelector('#ink').getContext('2d');
const C=timing.cues.map(x=>x.start),end=timing.duration;
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const mix=(a,b,p)=>a+(b-a)*p, tau=Math.PI*2;
const colors={navy:'#183b50',cream:'#fff7d9',gold:'#ffda68',coral:'#f4765a',cyan:'#83f2e6',blue:'#76cce0'};
const state={t:0};
function txt(text,x,y,size=35,color=colors.cream,align='center',weight=900) {
  ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=color;ctx.font=`${weight} ${size}px Arial`;
  ctx.fillText(text,x,y);
}
function round(x,y,w,h,r,color){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=color;ctx.fill();
}
function ring(x,y,r,color,w=4){
  ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
}
function line(x,y,xx,yy,color,w=4){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(xx,yy);ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke();
}
function headline(label,small,local=1){
  const alpha=smooth(local*2);
  ctx.save();ctx.globalAlpha=alpha;
  round(42,105,636,111,19,colors.navy);
  ctx.font='900 43px Arial';
  const size=Math.min(43,43*582/ctx.measureText(label).width);
  txt(label,65,158,size,colors.cream,'left');
  txt(small,58,239,21,sceneScience?colors.gold:colors.navy,'left',800);ctx.restore();
}
let sceneScience=false;
function particles(t,cx=360,cy=640,mult=1){
  for(let i=0;i<46;i++){
    const a=i*2.39996+t*.53*(i%3?1:-1),r=50+(i*137%380)+40*Math.sin(t*1.3+i);
    ctx.beginPath();ctx.arc(cx+Math.cos(a)*r*mult,cy+Math.sin(a)*r*mult*.76,i%4===0?4:2,0,tau);
    ctx.fillStyle=i%3===0?colors.gold:colors.cyan;ctx.fill();
  }
}
function matter(t,mode=0) {
  const g=ctx.createLinearGradient(0,0,720,1280);
  g.addColorStop(0,'#17374d');g.addColorStop(.65,'#205565');g.addColorStop(1,'#153a50');
  ctx.fillStyle=g;ctx.fillRect(0,0,720,1280);
  particles(t);
  const left=mode===3?175:173,right=mode===3?510:530;
  for(let col=0;col<2;col++)for(let row=0;row<5;row++){
    const x=(col?right:left)+Math.sin(row*9.7+t*(mode===1?13:2))*(mode===1?19:3);
    const y=363+row*132+Math.cos(row*4.3+t*(mode===1?15:1.2))*(mode===1?19:3);
    ring(x,y,21,col?colors.coral:colors.cyan,5);
    ctx.beginPath();ctx.arc(x,y,8,0,tau);ctx.fillStyle=col?colors.gold:colors.cyan;ctx.fill();
    if(row<4)line(x,y+26,(col?right:left)+Math.sin((row+1)*9.7+t)*3,495+row*132,
      col?(mode===2?'#f4765a':colors.coral):colors.cyan,mode===2&&col?2:4);
  }
  if(mode===3){
    round(307,315,109,695,38,'rgba(131,242,230,.19)');
    line(350,357,350,984,colors.gold,7);
  } else {
    for(let row=0;row<5;row++){
      const y=363+row*132;
      line(212,y,491,y,mode===2?'#ff7654':'#fdd272',mode===2?2:4);
      if(mode===2){txt('×',361,y,41,colors.coral);}
    }
  }
  round(78,982,564,77,19,'#133449');
  txt(mode===1?'MAIS ENERGIA  =  CALOR':mode===2?'DESLIGAR TUDO? NÃO.':mode===3?'PAREDE  ≠  CORPO':'ÁTOMOS JÁ SE MOVEM',360,1021,27,colors.cream);
}
function caption(t){
  const words=timing.words;
  const i=words.findIndex((w,k)=>t>=w.start&&t<w.end);
  if(i<0)return;
  const groupStart=Math.floor(i/3)*3,group=words.slice(groupStart,groupStart+3);
  ctx.save();ctx.font='800 35px Arial';
  const values=group.map(w=>w.word.trim()),widths=values.map(v=>ctx.measureText(v).width+14);
  const total=widths.reduce((a,b)=>a+b,0),fit=Math.min(1,540/total);
  ctx.translate(360,1113);ctx.scale(fit,fit);
  round(-total/2-18,-34,total+36,69,14,'#183b50');
  let x=-total/2;
  group.forEach((word,k)=>{
    const active=word===words[i];
    ctx.save();ctx.translate(x+widths[k]/2,1);
    const scale=active?1+.1*smooth((t-word.start)/.08)*smooth((word.end-t)/.08):1;
    ctx.scale(scale,scale);txt(values[k],0,0,35,active?colors.gold:colors.cream);ctx.restore();
    x+=widths[k];
  });
  ctx.restore();
}
function draw(){
  const t=state.t,scene=C.findLastIndex(x=>t>=x),local=t-C[Math.max(0,scene)];
  ctx.clearRect(0,0,720,1280);
  const run=(speed=1)=>{
    const phase=t*13.8*speed,step=Math.sin(phase);
    Object.assign(W.runner.joints,{hipL:step*29,hipR:-step*29,kneeL:Math.max(0,-step)*37,
      kneeR:Math.max(0,step)*37,armL:-step*33-18,armR:step*33+18,
      elbowL:-18,elbowR:20,head:-7,browL:-4,browR:4,mouth:-4});
    return Math.abs(Math.cos(phase))*.09;
  };
  for(const key of Object.keys(W.runner.joints))W.runner.joints[key]=0;
  let x=-1.15,y=0,z=1.75,cam=[0,2.55,10],target=[0,1.50,0],heading='',sub='';
  const scientific=scene>=9&&scene<=21;
  sceneScience=scientific;
  if(scene<=3){
    if(scene===0){heading='MISSÃO IMPOSSÍVEL #01';sub='UM RAIO. UM PODER. UMA PAREDE.';W.runner.joints.armR=-35;}
    if(scene>=1){heading='NOVO PODER DESBLOQUEADO';sub='SUPER VELOCIDADE';run(.5);}
    if(scene>=2){heading='OBJETIVO: ATRAVESSAR';sub='A PAREDE É REAL. O PODER, HIPOTÉTICO.';}
  } else if(scene<=8){
    const impact=C[5],approach=smooth((t-C[4])/(impact-C[4]+.08));
    if(scene<=5){
      x=mix(-2.7,.9,approach);y=run(1.4);
      cam=[mix(-1.7,.45,approach),2.35,mix(8.8,7.5,approach)];
      heading='TENTATIVA 01';sub='VELOCIDADE NÃO É INTANGIBILIDADE';
      for(let i=0;i<20;i++){const xx=(i*97+t*320)%950-90;
        line(xx,480+i*31%600,xx-90-approach*180,480+i*31%600,colors.cream,2+(i%3));}
      if(scene===5){
        W.runner.joints.head=24;W.runner.joints.mouth=23;
        W.runner.joints.browL=-18;W.runner.joints.browR=16;
        W.runner.joints.armL=48;W.runner.joints.armR=-47;
      }
    }else{
      x=.98;W.runner.joints.head=scene===6?21:9;
      W.runner.joints.armL=scene===6?45:-17;W.runner.joints.armR=scene===6?-46:18;
      W.runner.joints.browL=-12;W.runner.joints.browR=12;W.runner.joints.mouth=20;
      cam=[1.1+(scene===6?.12*Math.sin((t-impact)*55)*Math.exp(-(t-impact)*12):0),2.42,7.0];
      heading=scene===6?'PÁ!':scene===7?'FALHA 01':'CORRER NÃO BASTA';
      sub='A PAREDE CONTINUA SÓLIDA';
      if(t-impact<.55){ring(470,635,50+230*smooth((t-impact)/.55),colors.cream,8);}
    }
  } else if(scientific){
    x=-.7;cam=[1.4,2.65,8.2];target=[.1,1.7,0];
    const vibrate=scene>=9&&scene<=12;
    if(vibrate){x+=Math.sin(t*63)*Math.min(.15,local*.055);W.runner.joints.armL=24;W.runner.joints.armR=-25;W.runner.joints.head=Math.sin(t*39)*5;}
    if(scene>=13&&scene<=18){W.runner.joints.armR=-42;W.runner.joints.elbowR=-25;W.runner.joints.browL=-9;}
    if(scene>=19){W.runner.joints.armL=44;W.runner.joints.armR=-48;}
    heading=scene<=12?'O PROBLEMA DA VIBRAÇÃO':scene<=18?'NOVA SOLUÇÃO?':'PROTEJA AS LIGAÇÕES';
    sub=scene<=12?'VIBRAÇÃO ≠ INTANGIBILIDADE':scene<=18?'INTERAÇÕES ENTRE MATÉRIAS':'PAREDE NÃO, CORPO SIM';
  } else if(scene<=25){
    heading='E O CHÃO?';sub='SEM INTERAÇÃO, SEM APOIO';
    if(scene>=23){y=.05+Math.max(0,Math.sin((t-C[23])*3))*.4;W.runner.joints.armL=30;W.runner.joints.armR=-30;}
  } else if(scene<=29){
    const jump=C[26],cross=C[27],land=C[28],success=C[29];
    const p=smooth((t-jump)/Math.max(.1,cross-jump)),q=smooth((t-cross)/Math.max(.1,land-cross));
    x=t<cross?mix(-2.8,1.2,p):mix(1.2,2.5,q);
    z=t<cross?1.75:t<land?.45:1.75;
    y=t<land?Math.sin(clamp((t-jump)/Math.max(.1,land-jump))*Math.PI)*.65:0;
    if(t<land)run(1.5);
    cam=[mix(-1.1,2.6,smooth((t-jump)/Math.max(.1,success-jump))),2.6,7.9];
    heading='TENTATIVA FINAL';sub='SALTO → PAREDE → DESATIVAR';
  } else {
    x=2.45;cam=[2.3,2.5,8.3];target=[1.4,1.45,.6];
    W.runner.joints.armL=-75;W.runner.joints.armR=72;W.runner.joints.head=-11;W.runner.joints.mouth=-12;
    heading='MISSÃO CUMPRIDA';sub='PODER HIPOTÉTICO · FÍSICA REAL';
  }
  W.paint(x,z,y,cam,target);
  if(scientific){
    ctx.save();
    const zoom=scene>=10&&scene<=20?1:0;
    const reveal=smooth((t-C[9])/.75);
    ctx.globalAlpha=reveal;
    if(zoom){matter(t,scene<=11?0:scene===12?1:scene<=18?2:3);}
    else{
      round(80,396,560,532,34,'rgba(24,59,80,.96)');
      for(let i=0;i<15;i++){
        const a=i*tau/15;ring(360+Math.cos(a)*170,660+Math.sin(a)*170,8,colors.cyan,3);
      }
      txt('AMPLIAR A MATÉRIA',360,489,35,colors.cream);
      txt('CORPO',195,869,24,colors.cyan);txt('PAREDE',515,869,24,colors.coral);
    }ctx.restore();
    if(scene===18||scene===19) {
      ctx.save();ctx.globalAlpha=.9;round(97,255,525,86,16,colors.coral);
      txt('NÃO DESLIGUE O PRÓPRIO CORPO',360,299,25,colors.cream);ctx.restore();
    }
  }
  if(scene>=26&&scene<=29) {
    const p=smooth((t-C[27])/.28)*(1-smooth((t-C[28])/.32));
    ctx.save();ctx.globalAlpha=p*.75;
    round(380,331,142,650,35,'#5cf7db');particles(t,445,652,.48);
    txt('CAMPO HIPOTÉTICO',344,963,22,colors.navy);ctx.restore();
  }
  if(scene===5||scene===6){
    ctx.save();ctx.translate(375,706);ctx.rotate(-.12);
    txt('PÁ!',0,0,scene===5?83:125,colors.cream);ctx.restore();
  }
  if(scene>=30){
    const a=smooth((t-C[30])/.55);
    ctx.save();ctx.globalAlpha=a;
    particles(t,360,612,1.3);
    round(50,294,620,318,34,colors.navy);
    txt('PARABÉNS!',360,380,66,colors.gold);
    txt('VOCÊ ATRAVESSOU',360,467,41,colors.cream);
    txt('UMA PAREDE!',360,533,52,colors.cream);
    ctx.restore();
  } else if(scene>=0){headline(heading,sub,local);}
  // Three-word timed captions stay in the title-safe region and do not compete with the reward.
  if(scene!==30)caption(t);
}
const tl=gsap.timeline({paused:true,onUpdate:draw});
tl.to(state,{t:end,duration:end,ease:'none'});
draw();
window.__timelines ??={};
window.__timelines.missao=tl;
