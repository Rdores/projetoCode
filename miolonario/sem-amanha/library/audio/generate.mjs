// Original deterministic synthetic foley; Node.js, no dependencies.
import {writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
function makeWav(id,duration,rate=24000){
const n=Math.round(duration*rate), dry=new Float64Array(n), out=new Float64Array(n);
let seed=2166136261; for(const ch of id){seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;}
let low=0,prev=0;const tau=Math.PI*2;
const bell=(t)=>{let v=0;for(const start of [0,.43,.86]){const a=t-start;if(a<0||a>.39)continue;const env=Math.min(1,a/.012)*Math.min(1,(.39-a)/.06);v+=env*(.66+.34*Math.sin(tau*53*a))*(.45*Math.sin(tau*1047*a)+.22*Math.sin(tau*1583*a)+.14*Math.sin(tau*2317*a)+.08*Math.sin(tau*3071*a));}return v;};
const hit=(t,f=85)=>Math.exp(-t*13)*(.75*Math.sin(tau*f*t)+.25*Math.sin(tau*f*2.37*t));
for(let i=0;i<n;i++){let t=i/rate;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const noise=(seed/4294967296)*2-1;low=.92*low+.08*noise;const high=noise-prev;prev=noise;let x=0;
switch(id){
case "sinal-escolar":x=bell(t);break;
case "impacto-transicao":x=.82*Math.sin(tau*(72*t-24*t*t))*Math.exp(-t*6)+.38*low*Math.exp(-t*12)+.12*noise*Math.exp(-t*80);break;
case "alarme-celular":{const a=t%0.36;x=a<.23?Math.min(1,a/.008)*Math.min(1,(.23-a)/.018)*(.55*Math.sin(tau*880*t)+.28*Math.sin(tau*1320*t)):0;break;}
case "vibracao-celular":{const a=t%0.39;x=a<.26?Math.min(1,a/.035)*Math.min(1,(.26-a)/.03)*(.65*Math.sin(tau*137*t)+.25*Math.sin(tau*274*t)+.25*low):0;break;}
case "toque-tela":x=.4*noise*Math.exp(-t*90)+.4*Math.sin(tau*1650*t)*Math.exp(-t*90);break;
case "porta-trinco":x=.42*high*Math.exp(-t*52)+.55*Math.sin(tau*780*t)*Math.exp(-t*35)+(t>.13?.3*noise*Math.exp(-(t-.13)*65):0);break;
case "porta-fechar":x=.7*hit(t,114)+.45*low*Math.exp(-t*19)+(t>.10?.22*high*Math.exp(-(t-.10)*44):0);break;
case "pancada-porta":x=.9*hit(t,66)+.34*hit(t,142)+.5*low*Math.exp(-t*17)+.08*high*Math.exp(-t*48);break;
case "passo-piso-01":case "passo-piso-02":{const f=id.endsWith("01")?112:91;x=.63*hit(t,f)+.38*noise*Math.exp(-t*28)+(t>.065?.28*high*Math.exp(-(t-.065)*38):0);break;}
case "cadeira-arrasto":{const env=Math.min(1,t/.04)*Math.max(0,1-t/.62);x=env*(.35*high+.65*low+.13*Math.sin(tau*(215*t+42*t*t))*(.6+.4*Math.sin(tau*17*t)))+(t>.57?.4*hit(t-.57,130):0);break;}
default:throw Error("unknown sound");
}
dry[i]=x;}
const room=id==="sinal-escolar"?[[.047,.23],[.093,.14],[.151,.1],[.237,.06],[.31,.035]]:id==="impacto-transicao"?[[.055,.14],[.14,.07]]:[[.028,.10],[.064,.055]];
let peak=0;
for(let i=0;i<n;i++){let x=dry[i];for(const [delay,gain] of room){const j=i-Math.round(delay*rate);if(j>=0)x+=dry[j]*gain;}x*=Math.min(1,i/(rate*.003))*Math.min(1,(n-1-i)/(rate*.035));out[i]=x;peak=Math.max(peak,Math.abs(x));}
const bytes=new Uint8Array(44+n*2),v=new DataView(bytes.buffer);
const str=(o,s)=>{for(let i=0;i<s.length;i++)bytes[o+i]=s.charCodeAt(i);};
str(0,"RIFF");v.setUint32(4,bytes.length-8,true);str(8,"WAVE");str(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,"data");v.setUint32(40,n*2,true);
let actualPeak=0,squares=0;for(let i=0;i<n;i++){const s=Math.round(out[i]/Math.max(peak,.0001)*.72*32767);v.setInt16(44+i*2,s,true);actualPeak=Math.max(actualPeak,Math.abs(s));squares+=s*s;}
return {bytes,peak:actualPeak/32768,rms:Math.sqrt(squares/n)/32768,frames:n};}
const specs=[
  [
    "sinal-escolar",
    1.65,
    "Sinal elétrico metálico, três pulsos e cauda; transição da abertura."
  ],
  [
    "impacto-transicao",
    0.85,
    "Impacto grave curto para corte a preto."
  ],
  [
    "alarme-celular",
    1.5,
    "Alarme eletrônico simples, sem melodia protegida."
  ],
  [
    "vibracao-celular",
    0.85,
    "Dois pulsos de vibração."
  ],
  [
    "toque-tela",
    0.12,
    "Toque discreto de interface."
  ],
  [
    "porta-trinco",
    0.38,
    "Clique mecânico sintético de maçaneta."
  ],
  [
    "porta-fechar",
    0.68,
    "Fechamento de porta de madeira com trinco."
  ],
  [
    "pancada-porta",
    0.72,
    "Uma pancada grave; disparar duas vezes no clímax, sem loop."
  ],
  [
    "passo-piso-01",
    0.28,
    "Passo sintético curto em piso duro, variante 1."
  ],
  [
    "passo-piso-02",
    0.31,
    "Passo sintético curto em piso duro, variante 2."
  ],
  [
    "cadeira-arrasto",
    0.85,
    "Arrasto curto de cadeira, estilizado."
  ]
];
const dir=fileURLToPath(new URL('./wav/',import.meta.url));mkdirSync(dir,{recursive:true});
for(const [id,seconds] of specs){const w=makeWav(id,seconds);writeFileSync(join(dir,id+'.wav'),w.bytes);console.log(id,w.frames,w.peak,w.rms);}
