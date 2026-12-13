import {rect,ellipse,path,text,line,place,part,seq,middle,certificate,token,bag,bread,book,plus} from '../001-riqueza-mundial/src/art.mjs';
import {actor,phone,baby} from '../001-riqueza-mundial/src/rigs.mjs';
import {secondAct} from '../001-riqueza-mundial/src/second-act.mjs';
import {flatKit} from '../../engine/flat-kit.mjs';
import {attach} from '../../engine/body-motion.mjs';
import {readFileSync} from 'node:fs';

const ink='#293B40',teal='#26434B',blue='#C6DFE5',cream='#F5E9CF',gold='#E8B94E',leaf='#709B72',clay='#BF7959';
const outline=`stroke="${ink}" stroke-width="4"`;
const box=(x,y,w,h,c,r=5)=>rect(x,y,w,h,c,r,outline);
const bg=c=>rect(0,0,720,1280,c);
const words=(y,s,size=44,c=ink,x=360)=>text(x,y,s,size,c,middle);
const label=(y,s,c=ink)=>words(y,s,23,c);
const rule=(y,c=leaf)=>line(80,y,640,y,c,2);
const slug=(n,s,c=ink)=>line(78,174,116,174,c,3)+text(132,181,`MIOLONÁRIO   /   ${n}     ·     ${s}`,20,c);
const kit=flatKit({ink,wall:cream,roof:clay,door:teal});
const house=(x,ground,s=1)=>place(x,ground,s,kit.house({w:220,h:145,r:75}).svg);
const tree=(x,y,s)=>place(x,y,s,kit.tree({w:98,h:160,color:leaf}).svg);
const floor=(y,c='#D9C3A0')=>rect(0,y,720,1280-y,c)+line(0,y,720,y,ink,3);
const human=(name,x,feet,s,opts={})=>place(x-100*s,feet-395*s,s,actor(name,{tag:name,...opts}));
const enter=(target,at,dy=16)=>['in',target,at,.36,dy];
const pose=(name,at,angle,d=.45)=>['pose',name,at,angle,d];
const blink=(name,at)=>['blink',name,at];
export const shots=[];
const shot=(id,start,art,...moves)=>shots.push({id,start,art,moves});

function shop(sign,color=leaf){
  return box(0,-178,224,178,cream)+box(15,-105,110,81,blue)+box(145,-105,62,105,teal)
    +box(-5,-179,234,54,color)+words(-143,sign,24,cream,112)
    +seq(8,i=>box(i*28,-125,28,22,i%2?cream:clay,3));
}
const graph=box(0,0,162,110,blue)+path('M17 85L54 51L85 66L140 22M120 22H140V42','none',teal,7);
const goods=box(0,0,152,89,clay)+box(56,0,40,90,gold)+path('M7 16H49M105 16H143','none',cream,3);
const icons=[house(-77,60,.7),place(-78,60,.7,shop('EMPRESA',teal)),place(-72,-44,.88,graph),place(-68,-30,.9,goods)];
const names=['Imóveis','Empresas','Investimentos','Outros bens'];
function inventory(top,step){
  return icons.map((icon,i)=>place(215+i%2*290,top+Math.floor(i/2)*step,1,part(`item${i}`,icon+words(101,names[i],31,ink,0)))).join('');
}
shot('inventario',10.5,bg(cream)+slug('01','O LEVANTAMENTO')+words(273,'PATRIMÔNIO MUNDIAL',40)+rule(309)
  +inventory(404,195)+part('total',words(856,'US$ ',64,teal,178)+`<text x="248" y="856" fill="${teal}" font-size="126" data-count-wrap=""><tspan data-count="" data-suffix="">517</tspan></text>`+words(941,'TRILHÕES',76,teal))
  +label(1006,'UBS · Global Wealth Report 2026 · Dados de 2025'),
  ...icons.map((_,i)=>enter(`item${i}`,i*.55)),enter('total',2.45),['count','total',2.5,517,4.1]);

const land=JSON.parse(readFileSync(new URL('../001-riqueza-mundial/assets/land-paths.json',import.meta.url)));
const globe=`<defs><clipPath id="atlas-disc"><circle r="201"/></clipPath></defs>`+
  ellipse(0,0,203,203,teal,outline)+`<g clip-path="url(#atlas-disc)">${land.map(d=>path(d,leaf)).join('')}</g>`+
  seq(12,i=>ellipse(Math.cos(i*Math.PI/6)*224,Math.sin(i*Math.PI/6)*224,5,5,gold));
const grid=seq(100,i=>box(207+i%10*31,559+Math.floor(i/10)*31,25,25,'#A4B6AC',3));
const colored=seq(92,i=>part('square',box(207+i%10*31,559+Math.floor(i/10)*31,25,25,gold,3)));
shot('amostra',19.14,bg(blue)+slug('02','ABRANGÊNCIA')+words(281,'56 ECONOMIAS',57)+
  place(360,608,1,part('globo',globe))+part('matriz',grid+colored+words(944,'MAIS DE 92%',64)+label(995,'do patrimônio mundial estimado')),
  ['to','globo',.65,{scale:.46,y:-188,transformOrigin:'50% 50%',duration:.65}],enter('matriz',1.1),['in','square',1.18,.1,0,.016]);

function person(i){
  const c=[leaf,clay,teal,'#906074',gold][(i*7+Math.floor(i/8))%5];
  return ellipse(0,-17,7+i%2,8,['#955E47','#D29D73','#B57754'][i%3])+path(`M-12 15V-1Q-11 -10 0 -10Q12 -10 12 1V15Z`,c,ink,1.5);
}
const crowd=seq(10,row=>part('row',seq(14,col=>place(99+col*40,420+row*39,1,person(col+row*14)))));
shot('divisao',23.32,part('primeiro',bg(cream)+slug('03','O DENOMINADOR')+part('pessoas',words(300,'8,2 BILHÕES',78)+words(355,'DE PESSOAS',40)+crowd))
  +part('conta',bg(cream)+slug('03','A CONTA')+label(387,'PATRIMÔNIO DA AMOSTRA')+words(497,'US$ 517 TRILHÕES',61)+
    rule(595)+ellipse(360,595,42,42,teal)+words(614,'÷',58,cream)+words(749,'8,2 BILHÕES',78)+label(819,'DE PESSOAS NO PLANETA')),
  ['in','row',.12,.26,12,.17],['from','pessoas',0,{scale:1.10,transformOrigin:'50% 45%',duration:3.2}],enter('conta',4.55),['out','primeiro',4.55,.05]);

const infant=baby().replace(/<ellipse cx="(82|136)" cy="(72|70)"[^>]+\/>/g,m=>part('olho-bebe',m));
shot('resultado',30.64,part('primeiro',bg(teal)+slug('04','O RESULTADO',cream)+seq(7,i=>place(98+i*87,384+25*Math.cos(i),.55,part('spark',token())))+
  part('valor',words(631,'US$ 63 MIL',103,gold)+words(725,'POR PESSOA',49,cream)))+part('berco',bg(blue)+slug('04','SEM EXCEÇÕES')+
    words(329,'Até quem acabou',54)+words(400,'de nascer.',68)+ellipse(361,886,251,54,leaf,outline)+place(156,524,1.8,infant+
    place(44,123,.85,token())+ellipse(48,133,9,6,'#E4A76E',outline))),
  enter('valor',.15),['in','spark',.5,.4,-18,.13],enter('berco',4.83),['out','primeiro',4.83,.05],['from','olho-bebe',4.99,{y:4,x:-3,duration:.72}]);
shot('problema',37.54,bg(teal)+part('noite',bg('#20343C'))+slug('05','LIQUIDEZ',cream)+part('duvida',words(698,'?',344,leaf))+
  place(360,640,2.18,token())+words(845,'MAS TEM UM',56,cream)+words(924,'PROBLEMA...',69,gold),enter('noite',.05),enter('duvida',.55,-16));

const suburb=bg(blue)+ellipse(572,319,68,68,'#F0D99D')+rect(0,718,720,330,leaf)+tree(85,828,1.65)+house(217,851,1.95)
  +tree(686,851,.82)+floor(852)+rect(0,998,720,282,'#879C9A');
shot('imovel',40.58,suburb+slug('05','UM EXEMPLO')+part('etiqueta',box(187,309,388,86,gold,16)+words(369,'R$ 1.000.000',52))+
  human('rui',189,966,.93,{prop:phone(),pose:{rearUpper:-27}}),enter('etiqueta',.58),pose('rui/rearFore',.18,-42),pose('rui/fore',2.34,-75),pose('rui/head',2.5,-8),blink('rui',1.53));
// Keep the approved interface verbatim; replace only the two hand paths around it.
const oldPhone=secondAct[0].art.split('<g data-part="screen-shot" >').pop();
const screen=oldPhone.slice(oldPhone.indexOf('<rect x="204"'),oldPhone.indexOf('<path d="M465 741'));
if(!screen.includes('Saldo disponível')||screen.length>6000)throw Error('Interface aprovada não encontrada');
const hand=path('M112 1120Q133 971 180 862Q203 811 196 749L177 633Q171 595 189 584Q209 576 224 610L263 695L443 643Q515 621 541 664Q567 731 519 839L427 1016L392 1120Z','#8B503F',ink,6);
const thumb=path('M497 789Q474 788 469 760L454 694Q449 668 462 650Q473 638 486 651L506 693Q525 727 520 750Q517 776 497 789Z','#A66B52',ink,5);
shot('saldo',44,bg(teal)+path('M0 856L720 478V1280H0Z','#315A59')+text(84,235,'O saldo é outra história',42,cream)+part('grip',hand+screen+thumb),
  ['from','grip',0,{scale:.96,y:22,transformOrigin:'50% 75%',duration:.63}],enter('balance-number',.34));
shot('liquidez',47.24,bg(cream)+rect(360,323,360,420,blue)+rect(0,323,360,420,'#EDDBB4')+slug('05','DUAS MEDIDAS')+
  part('bem',house(99,591,.8)+words(665,'R$ 1.000.000',38,ink,186))+
  part('caixa',place(455,480,.95,box(0,0,153,94,clay,15)+box(100,31,66,37,gold,9))+words(665,'R$ 100',39,ink,523))+
  part('dif',ellipse(360,566,45,45,teal)+words(585,'≠',58,cream))+
  part('resumo',words(824,'PATRIMÔNIO',54)+words(881,'≠ DINHEIRO DISPONÍVEL',43))+part('gesto',human('rui',360,1220,.80)),
  enter('bem',.05),enter('caixa',1.35),enter('dif',2.55),enter('resumo',3.4),enter('gesto',4.62),pose('rui/rearUpper',4.9,-44),pose('rui/upper',5.25,36),['out','gesto',7.4,.34]);
shot('bens',56.66,bg(cream)+slug('06','COMPOSIÇÃO')+words(306,'Onde está a riqueza?',51)+rule(347)+inventory(515,272)+
  part('placa',box(176,516,82,23,gold,2)+words(532,'IMÓVEL',14,ink,217))+
  part('eng',place(566,526,.9,seq(8,i=>`<g transform="rotate(${45*i})">${box(-4,-21,8,15,teal,1)}</g>`)+ellipse(0,0,14,14,leaf,outline)+ellipse(0,0,5,5,cream))),
  ...icons.map((_,i)=>enter(`item${i}`,.14+.71*i)),enter('placa',.47),enter('eng',1.13));

const street=bg(blue)+rect(0,730,720,150,leaf)+house(-53,808,1.2)+place(222,808,1.14,shop('MERCEARIA'))+house(497,808,1.12)+floor(808);
const signs=[121,350,577].map((x,i)=>part(`vende${i}`,box(x-5,715,10,116,clay)+box(x-65,681,130,52,cream)+words(715,'VENDE-SE',23,teal,x))).join('');
shot('mercado',61.02,part('primeiro',street+slug('06','O MERCADO')+words(338,'Quem compraria',59)+words(414,'tudo isso?',68)+signs+human('vera',376,982,.83,{expression:'worried'}))+
  part('oferta',bg(cream)+slug('06','OFERTA E DEMANDA')+words(340,'Se todos vendessem…',48)+
    text(85,468,'Bens à venda',37)+box(86,497,535,39,leaf)+text(85,639,'Compradores disponíveis',34)+box(86,667,207,39,clay)+
    part('queda',rule(780)+words(869,'Os preços podem cair.',49))+label(962,'Ilustração qualitativa · sem escala')),
  enter('vende0',.6),blink('vera',1.9),pose('vera/head',2.1,6),enter('vende1',4.61),enter('vende2',5.23),enter('oferta',6.1),['out','primeiro',6.1,.05],enter('queda',7.87));

const room=bg('#EADABD')+box(474,343,174,190,blue)+line(559,345,559,528,cream,9)+line(479,437,642,437,cream,9)+floor(917,'#D4AE89');
// A generous close-up shows the thumb, paper and receiving fingers in paint order.
const grip=attach([0,0],[148,81],0,1);
const paper=place(grip.x,grip.y,1,box(0,0,174,113,cream)+text(14,31,'PARTICIPAÇÃO',18,teal)+line(15,45,159,45,leaf,2)+line(15,62,86,62,clay,3)+ellipse(136,82,13,13,gold,outline));
const offer=path('M730 646L576 673L465 679Q439 680 400 705L356 735Q339 752 359 760L423 739L461 758Q482 773 526 752L746 718Z','#8B503F',ink,4);
shot('participacao',71.36,room+slug('07','UMA OPORTUNIDADE')+words(307,'Uma parte de verdade',50)+
  human('bia',206,1090,1.38,{pose:{rearUpper:-32,rearFore:-49}})+human('sol',95,1043,.69)+
  part('entrega',offer+place(452,734,1,paper)+path('M465 713Q440 709 427 718Q421 729 434 736L470 739','#A66B52',ink,3)),
  ['from','entrega',.34,{x:164,duration:1.35,ease:'sine.inOut'}],pose('bia/head',1.29,6),blink('bia',2.28),pose('sol/head',2.63,7));

function desk(y){
  return box(72,y+18,23,182,clay)+box(625,y+18,23,182,clay)+box(46,y,628,41,'#BF916D',13);
}
const meal=room+slug('07','À MESA')+words(321,'Alimentação',66)+
  box(128,663,132,177,leaf,17)+box(447,684,121,164,leaf,17)+
  human('bia',200,1112,1.09)+human('sol',505,1077,.92)+
  rect(45,852,630,266,'#B88C70')+desk(838)+ellipse(234,833,67,12,cream,outline)+place(203,798,.38,bread())+
  ellipse(474,833,59,12,cream,outline)+place(449,805,.33,bread())+place(328,812,.27,bag());
shot('mesa',76.72,meal,pose('bia/head',.48,6),blink('sol',1.38));
const publicBuilding=(name,color)=>box(118,532,484,324,cream)+box(103,461,514,89,color)+words(522,name,52,cream)+
  [158,461].map(x=>box(x,592,94,105,blue)+line(x+47,594,x+47,695,cream,4)).join('')+box(307,639,104,217,teal)+ellipse(389,765,5,5,gold);
shot('escola',79.75,bg(blue)+slug('07','APRENDER')+tree(61,856,1.2)+publicBuilding('ESCOLA',teal)+floor(856)+human('sol',360,994,.82,{prop:place(8,6,.47,bag())}),pose('sol/head',.55,-5),pose('sol/fore',.78,-25));
shot('clinica',82.35,room+slug('07','CUIDAR')+words(312,'Atendimento',60)+box(88,387,243,70,teal)+words(435,'CLÍNICA',36,cream,210)+
  place(402,465,1,plus(51,clay))+human('vera',229,985,1.02)+human('bia',490,985,1.08,{prop:place(4,10,.46,book()),pose:{fore:-69}}),
  pose('bia/head',.37,-6),pose('vera/fore',.72,-35),blink('vera',1.42));

const routes=['M111 851H245Q340 851 401 681T607 561','M111 851H245Q357 851 415 812T607 790','M111 851H245Q332 851 413 943T607 974'];
shot('tempo',85.78,bg(cream)+slug('08','O PASSAR DO TEMPO')+words(296,'O mesmo ponto de partida',47)+
  box(231,375,258,216,blue,18)+box(231,375,258,53,teal,12)+ellipse(291,375,9,19,gold)+ellipse(429,375,9,19,gold)+
  ['HOJE','DEPOIS','ANOS'].map((v,i)=>part(`page${i}`,rect(244,451,232,119,cream,8)+words(525,v,57))).join('')+
  seq(3,i=>place(113+i*44,809,.53,token()))+
  part('caminhos',routes.map((d,i)=>part(`rota${i}`,path(d,'none',[leaf,teal,clay][i],9,'data-draw=""'))).join('')+
    [561,790,974].map((y,i)=>place(608,y,1.4,person(i))).join('')),
  ['out','page0',.41,.22],['out','page1',.83,.23],enter('page1',.42),enter('page2',.84),enter('caminhos',1.45,0),
  ...routes.map((_,i)=>['draw',`rota${i}`,1.58+i*.18,1.3]));

const counter=box(95,817,530,139,clay,10)+box(79,793,562,33,cream,9)+box(118,855,484,75,'#CF9973');
shot('loja',90.20,bg(blue)+slug('08','TRAJETÓRIAS')+words(315,'Abrir um negócio',57)+box(72,418,576,564,'#E1C6A6')+
  box(93,449,534,89,teal)+words(508,'LOJA DA VERA',45,cream)+box(119,557,480,237,blue)+
  human('vera',370,948,.96)+counter+floor(980),pose('vera/upper',.45,23),pose('vera/fore',.55,-27),blink('vera',1.36));

const receipt=(at,title,index)=>place(at,561,1,part(`conta${index}`,box(-78,0,156,214,cream,7)+words(50,title,21,teal,0)+
  seq(3,i=>line(-49,89+i*22,47-i*11,89+i*22,leaf,3))+ellipse(0,178,10,10,gold)));
shot('despesas',92.68,room+slug('08','TRAJETÓRIAS')+words(308,'Despesas essenciais',53)+
  box(57,466,606,421,'#CD9E77',23)+receipt(177,'Alimentação',0)+receipt(360,'Saúde',1)+receipt(543,'Moradia',2)+
  path('M0 1001L182 847Q202 820 232 817L280 798Q307 789 315 802Q320 819 290 829L250 845L263 869Q252 899 192 915L0 1087Z','#B96F4D',ink,5),
  enter('conta0',.14),enter('conta1',.73),enter('conta2',1.42));
shot('investir',96.52,bg(teal)+slug('08','TRAJETÓRIAS',cream)+words(319,'Ganhos e perdas',62,cream)+
  box(120,431,480,456,cream,25)+
  seq(4,i=>line(155,533+i*92,565,533+i*92,'#C9D4C6',2))+
  part('lucro',path('M163 706L227 663L282 675L344 597L418 611L552 508','none','#397B66',10,'data-draw=""'))+
  part('perda',path('M163 713L243 714L313 747L378 730L436 781L550 817','none','#AF5E4B',10,'data-draw=""'))+
  label(955,'Resultados diferentes · sem valores projetados',cream),
  ['draw','lucro',.15,1.55],['draw','perda',2.31,1.7]);

function city(x,busy){
  const color=busy?teal:clay;
  return rect(x,356,297,380,busy?blue:'#EFE0BF',12)+rect(x,665,297,71,'#D4C39F')+
    (busy?place(x+14,673,.67,shop('SERVIÇOS',teal))+house(x+172,673,.49):
      house(x+15,673,.63)+place(x+181,673,.47,shop('LOJA',clay)))+
    human(busy?'rui':'vera',x+147,724,.43)+words(404,busy?'VILA DO RIO':'VILA DA SERRA',23,color,x+148);
}
shot('cidades',101.90,bg(cream)+slug('09','ONDE VOCÊ VIVE')+words(291,'Dois lugares, dois contextos',44)+city(57,true)+city(366,false)+
  [['Oportunidades','Mais infraestrutura','Menos infraestrutura'],['Salários','Variam com o mercado local'],['Custo de vida','Despesas variam entre cidades']].map(([title,a,b],i)=>{
    const y=774+i*80;
    return part(`comparar${i}`,rule(y-19)+text(80,y+9,title,25,teal)+text(80,y+35,b?`${a}  /  ${b}`:a,20));
  }).join(''),enter('comparar0',.8),enter('comparar1',5.35),enter('comparar2',6.27));

const pillars=[place(-39,-55,.43,book()),place(-26,-46,1,plus(50,clay)),house(-53,0,.48),place(-61,0,.54,shop('TRABALHO',teal))];
const peopleFinal=bg(cream)+slug('10','A CONCLUSÃO')+words(302,'Condições para prosperar',48)+
  seq(4,i=>place(126+i*155,572,1,ellipse(0,-18,62,64,blue)+pillars[i]+words(92,['Educação','Saúde','Moradia','Trabalho'][i],24,teal,0)))+
  floor(873)+human('vera',156,1005,.77)+human('sol',340,1005,.68)+human('rui',531,1005,.83);
shot('conclusao',110.64,part('primeiro',peopleFinal)+part('prosperidade',bg(cream)+slug('10','A CONCLUSÃO')+rule(458)+
  words(543,'DISTRIBUIR RIQUEZA',52)+words(678,'≠',111,clay)+words(794,'GARANTIR',67)+
  rect(77,825,566,98,gold,8)+words(894,'PROSPERIDADE',66)+rule(970)),
  blink('rui',1.67),pose('sol/head',1.08,-6),enter('prosperidade',4.05,0),['out','primeiro',4.05,.05]);
shot('pergunta-final',120.70,bg(blue)+slug('10','E VOCÊ?')+words(319,'O que faria com',61)+words(394,'a sua parte?',77)+
  ellipse(360,765,239,237,cream)+floor(964)+human('rui',351,1013,1.19,{pose:{fore:-83},prop:place(35,37,.81,token())})+
  part('final-questao',words(694,'?',124,clay,551)),enter('final-questao',.23),pose('rui/head',.31,-4),blink('rui',1.18));
