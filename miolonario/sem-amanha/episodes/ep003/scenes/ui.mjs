import {choice} from '../base/scenes/choice.mjs'
import {r,pulse} from '../base/scenes/v04/kit.mjs'
function layer(){
 const cv=document.createElement('canvas');cv.width=720;cv.height=1280
 return cv.getContext('2d')
}
const old=layer(),end=layer()
choice(old,140)
const replace={
 'EP 02   /   AINDA ESTAMOS VIVOS':'EPISÓDIO 03   /   O BANCO VAZIO',
 'Descobrir onde a criança':'Seguir para o ginásio e',
 'está e tentar resgatá-la.':'buscar abrigo e ajuda.',
 'Entrar no carro e escapar':'Ir até a farmácia e tentar',
 'com Dante e Clara.':'buscar a mãe de Clara.'
}
const write=end.fillText.bind(end)
end.fillText=(s,...args)=>write(replace[s]||s,...args)
choice(end,140)
export function overlay(p,t,stop){
 p.save()
 p.textAlign='center';p.fillStyle='#ffefdb'
 if(t>=stop){
   p.globalAlpha=r(t,stop,stop+.35)
   p.drawImage(end.canvas,0,0)
 }else if(t<3.6){
   p.globalAlpha=1-r(t,3.24,3.6)
   p.fillStyle='#081c20dd';p.fillRect(50,672,620,387)
   p.font='bold 30px Arial';p.fillStyle='#ffe5b2'
   p.fillText('DECISÃO DO PÚBLICO · EP. 02',360,723)
   p.drawImage(old.canvas,65,616,590,312,65,740,590,312)
   const b=(t>.42&&t<.86)||t>=1.32
   p.strokeStyle=t>=1.95?'#8effca':'#ffbd53';p.lineWidth=6
   p.strokeRect(65,b?906:746,590,139)
   if(t>=1.95){p.fillStyle='#8effca';p.fillRect(57,906,13,139)}
 }else if(t>=26&&t<34){
   const a=pulse(t,26,33,.9)
   p.globalAlpha=a
   const grad=p.createLinearGradient(0,0,0,780)
   grad.addColorStop(0,'#071a20be');grad.addColorStop(.55,'#071a20dd');grad.addColorStop(1,'#071a2000')
   p.fillStyle=grad;p.fillRect(0,0,720,780)
   p.translate(360,370+28*(1-a));p.scale(1+.05*r(t,29,36),1+.05*r(t,29,36))
   p.strokeStyle='#b0bcaa88';p.lineWidth=3
   for(let radius of [155,144]){p.beginPath();p.arc(0,0,radius,0,Math.PI*2);p.stroke();p.setLineDash([3,10])}
   p.setLineDash([]);p.beginPath();p.moveTo(0,-134);p.lineTo(0,0);p.lineTo(88,68);p.stroke()
   p.shadowColor='#081517';p.shadowBlur=8
   for(const [s,y,size] of [['MIOLONÁRIO APRESENTA',-188,27],['S E M',-34,56],['AMANHÃ',67,117],['(minissérie interativa)',111,29],['EPISÓDIO 03 — O BANCO VAZIO',209,30]]){
     p.font=`bold ${size}px Arial`;p.fillStyle='#ffefdb';p.fillText(s,0,y,540)
   }
   p.fillStyle='#ed5642';p.fillRect(-265,150,530*r(t,26,27.5),7)
 }
 p.restore()
}
