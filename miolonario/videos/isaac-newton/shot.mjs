import { timing, words } from './assets/runtime/project-data.mjs';
import { makeWorld } from './world.mjs';
import { apple, book, caption, clamp, editorial, ellipse, farm, shape, smooth, space } from './ink.mjs';

const canvas = document.querySelector('#world');
const ctx = document.querySelector('#ink').getContext('2d');
const W = makeWorld(canvas);
const scenes = timing.scenes.map(scene=>scene.startFrame/timing.fps);
const duration = timing.durationFrames/timing.fps;
const tween = (a,b,p) => a+(b-a)*p;
const cue = (phrase, fallback) => {
  const clean = text=>text.toLowerCase().replace(/[^\p{L}\d ]/gu,'').trim();
  const parts = clean(phrase).split(' ');
  const index = words.findIndex((entry,i)=>parts.every((part,j)=>clean(words[i+j]?.word ?? '')===part));
  return index<0 ? fallback : words[index].start;
};
const fall = cue('cai bem',scenes[0]+5.7);
const closure = cue('fecha suas portas',scenes[4]+18.8);
const pest = cue('epidemia mortal',scenes[4]+10);
const question = cue('puxar uma maçã',scenes[5]+10);
const tangent = cue('para os lados',scenes[5]+19);
const reveal = cue('Isaac Newton',scenes[6]+11);
const captionGroups = [];
const captions = timing.captions;
for (let i=0;i<captions.length;) {
  const group=[captions[i++]];
  while(i<captions.length && group.length<3 && captions[i].start-group.at(-1).end<0.34) group.push(captions[i++]);
  captionGroups.push(group);
}

const clock = { t:0 };
const posed = (rig,values) => {
  for (const key of Object.keys(rig.joints)) rig.joints[key] = values[key] ?? 0;
};
function stroll(rig,clock,speed=1) {
  const phase=clock*7.4*speed, step=Math.sin(phase);
  rig.actor.position.y=Math.abs(Math.cos(phase))*.045;
  posed(rig,{hipL:step*14,hipR:-step*14,kneeL:Math.max(0,-step)*14,kneeR:Math.max(0,step)*14,
    footL:step*5,footR:-step*5,armL:-step*13,armR:step*13,head:step*3});
}

function cover(t,start,kind) {
  const offset=t-start;
  if(offset < -0.60 || offset > 0.65) return;
  const rise=offset<0?smooth((offset+.60)/.60):1-smooth(offset/.65);
  if(kind==='book') {
    const scale=0.24+rise*14;
    book(ctx,360+((offset<0?-1:1)*(1-rise))*550,642,scale,-0.24+offset*.76);
  } else if(kind==='apple') {
    apple(ctx,360,640,20+rise*930,offset*.75);
  } else {
    // A lateral foreground wipe: the near edge completely crosses the lens at the seam.
    ctx.fillStyle=kind==='door'?'#704c41':'#244e53';
    const x=offset<0?-735+735*rise:735*(1-rise);
    ctx.fillRect(x,0,736,1280);
    ctx.fillStyle=kind==='door'?'#ae7954':'#3c7473';
    for(let i=0;i<5;i++) ctx.fillRect(x+35+i*155,0,4,1280);
  }
}

function portrait(rig,x,y,width) {
  rig.drawFacing(W.camera);
  const bitmap = rig.actor.children[0].material.map.image;
  ctx.drawImage(bitmap,x-width/2,y-width*bitmap.height/bitmap.width,width,width*bitmap.height/bitmap.width);
}

function paint() {
  const t=clock.t;
  const index = scenes.findLastIndex(start=>t>=start);
  const start = scenes[index], next = scenes[index+1] ?? duration;
  const local = t-start, progress = clamp(local/(next-start));
  ctx.clearRect(0,0,720,1280);

  switch(index) {
    case 0: {
      W.returnee.actor.visible=false;
      W.seated.actor.visible=true;
      const glance=smooth((t-2.6)/2.2), land=smooth((t-fall+.37)/.58);
      const surprise=t>=fall+.20 ? Math.exp(-(t-fall-.20)*1.9) : 0;
      const focusY=tween(1.93,3.21,glance)*(1-land)+1.78*land;
      const inquiry=smooth((t-fall-1.5)/2.6);
      W.seated.actor.position.y=-.035-.066*surprise;
      posed(W.seated,{hipL:61,hipR:-54,kneeL:-40,kneeR:39,footL:-11,footR:13,
        armL:-27-40*surprise,armR:27+33*surprise-18*inquiry,elbowL:-19,elbowR:12-26*inquiry,
        head:-8*glance*(1-land)+15*surprise+8*inquiry,browL:-12*surprise-6*inquiry,browR:10*surprise,
        eyeL:10*surprise,eyeR:-10*surprise,mouth:11*surprise});
      W.paint(W.orchard,[W.seated],[tween(1.16,.28,smooth(t/9)),2.33+glance*.72*(1-land),tween(6.9,5.45,glance)*(1-land)+5.56*land],
        [-.37,focusY,-.15]);
      const [x,y]=W.project(-.23,3.40-1.40*clamp((t-fall+.32)/.52)**2,.32);
      const bounce=clamp((t-fall-.20)/1.02);
      apple(ctx,x+155*bounce,y-88*Math.sin(bounce*Math.PI)+190*bounce,35+10*glance-.20*Math.min(t,10),bounce*1.6);
      if(t>fall+.16 && t<fall+.54){
        ctx.save(); ctx.globalAlpha=1-clamp((t-fall-.16)/.38);
        shape(ctx,`M${x-52} ${y+12}l-19 -19M${x+44} ${y+6}l19 -18M${x+5} ${y-42}v-23`,null,'#fff0b2',7);
        ctx.restore();
      }
      editorial(ctx,'MIOLONÁRIO  /  HISTÓRIAS DA CIÊNCIA','A maçã','Dramatização de uma lenda popular',Math.min(local*2,(next-t)*2));
      break;
    }
    case 1:
    case 2: {
      W.child.actor.visible=index===2;
      W.mother.actor.visible=index===2;
      W.child.actor.position.x=-.48;
      W.mother.actor.position.x=.21+.42*smooth(local/5)-.32*smooth((local-5.8)/2);
      W.mother.actor.position.z=.70-1.0*smooth(local/5)+.42*smooth((local-5.8)/2);
      stroll(W.mother,local,.67);
      W.child.actor.position.y=0;
      posed(W.child,{head:7*smooth(local/3)-10*smooth((local-5)/3),armR:-22*smooth(local/3),
        elbowR:-14*smooth(local/3),browL:-8,browR:8,mouth:-12});
      const slide=smooth(progress);
      W.paint(W.village,[W.child,W.mother],
        index===1?[tween(2.4,.72,slide),2.4,tween(7.4,5.0,slide)]:[tween(.54,.1,slide),1.72,tween(6.1,5.7,slide)],
        index===1?[-.2,1.46,-.55]:[.12,1.17,.30]);
      if(index===1) {
        editorial(ctx,'01  /  ORIGENS','1643','Inglaterra · Woolsthorpe',local*1.7);
        const born=cue('você nasce',start+2);
        if(t>born){
          const [x,y]=W.project(-.26,1.66,-.53);
          ctx.save(); ctx.globalAlpha=smooth(t-born);
          ellipse(ctx,x,y,48,48,'#fff0c9','#174d55',4);
          shape(ctx,`M${x-27} ${y-5}h54q-5 25 -26 26q-21 0 -28 -26Z`,'#c17d4e');
          ellipse(ctx,x-8,y-9,11,10,'#fac291','#634933',2);
          shape(ctx,`M${x-33} ${y+20}q32 16 65 -1`,null,'#634933',4);
          ctx.restore();
        }
      }
      if(index===2) editorial(ctx,'02  /  INFÂNCIA','A despedida','Entre a partida e a volta',local*2);
      break;
    }
    case 3: {
      const turn=smooth((local-3.5)/1.8);
      const clumsy=Math.sin(local*4.7)*Math.exp(-((local-5.4)**2)/2.1);
      posed(W.student,{head:clumsy*12-10*turn,browL:-12*turn,browR:7*turn,
        armL:18+clumsy*11,elbowL:23,handL:-8,armR:-15+clumsy*15,elbowR:-24*turn,
        hipL:clumsy*4,hipR:-clumsy*5});
      farm(ctx,local,()=>portrait(W.student,332+18*clumsy,953,580));
      ctx.save(); ctx.translate(226,828); ctx.rotate(-.28+clumsy*.24);
      shape(ctx,'M0 -72V62',null,'#764833',10);
      shape(ctx,'M-17 58H18V83Q0 105 -17 83Z','#566d68');
      ctx.restore();
      book(ctx,458,801-57*turn,.53+.24*turn,-.26+turn*.15,turn>.72);
      editorial(ctx,'03  /  A FAZENDA','Fora do lugar','Os livros levam a melhor',local*2);
      break;
    }
    case 4: {
      const lockdown=smooth((t-closure+.3)/1.08);
      const afterPest=smooth((t-pest)/3.2);
      W.student.actor.visible=local<6+afterPest;
      W.student.actor.position.set(-.63+smooth(local/5)*.48,0,1.53-smooth(local/7)*1.1);
      stroll(W.student,local);
      W.gate.forEach((leaf,i)=>{leaf.rotation.y=(i===0?1:-1)*1.4*(1-lockdown);});
      W.paint(W.campus,[W.student],[tween(-2.15,.16,smooth(local/8)),2.25,tween(8.4,6.05,smooth(local/11))+lockdown*.57],
        [0,1.52,-.21]);
      ctx.fillStyle=`rgba(24,65,81,${afterPest*.32})`; ctx.fillRect(0,0,720,1280);
      editorial(ctx,'04  /  UNIVERSIDADE',t<pest?'Cambridge':'A peste',
        t<pest?'Inglaterra · século XVII':lockdown>.7?'Universidade fechada':'A epidemia interrompe os estudos',
        t<pest?local*2:Math.min(1,(t-pest)*2+0.12));
      break;
    }
    case 5: {
      const orbitStart=question+.60;
      if(t<orbitStart){
        W.seated.actor.visible=false; W.returnee.actor.visible=true;
        const walk=1-smooth(local/3.8);
        const study=smooth((local-2.2)/2);
        W.returnee.actor.position.set(.38+walk*.90,0,.45+walk*.82);
        stroll(W.returnee,local*walk);
        if(local>3.5) posed(W.returnee,{head:9*study,armL:-17,elbowL:-23,armR:17,elbowR:23,handL:9});
        W.paint(W.orchard,[W.returnee],[tween(1.25,.21,smooth(local/7)),2.0,tween(7.2,5.95,smooth(local/7))],
          [.22,1.53,.18]);
        const [x,y]=W.project(W.returnee.actor.position.x,1.05,W.returnee.actor.position.z+.13);
        if(study>0.2) book(ctx,x-12,y+29,.63*study,-.1,true);
        if(local>3.75) apple(ctx,246,934,42);
        editorial(ctx,'05  /  INVESTIGAÇÃO','De volta ao pomar','Observar · perguntar · testar',local*2);
      } else {
        space(ctx,t,{system:0,question,tangent,reveal,ending:0});
      }
      cover(t,orbitStart,'apple');
      break;
    }
    case 6:
      space(ctx,t,{system:local/4.7,question,tangent,reveal,ending:smooth((t-duration+3.1)/2)});
      break;
  }

  for (const [index,kind] of [[1,'apple'],[2,'wall'],[3,'wall'],[4,'book'],[5,'door']]) cover(t,scenes[index],kind);
  caption(ctx,t,captionGroups);
}

const tl=gsap.timeline({paused:true,onUpdate:paint});
tl.to(clock,{t:duration,duration,ease:'none'});
paint();
window.__timelines ??= {};
window.__timelines.newton=tl;
