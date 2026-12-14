// Original instrumental and foley synthesized locally, without samples.
export function createScore(duration, timing, words) {
  const rate = 24000;
  const count = Math.ceil(rate * duration);
  const wav = Buffer.alloc(44+2*count);
  wav.write('RIFF',0); wav.writeUInt32LE(wav.length-8,4);
  wav.write('WAVEfmt ',8); wav.writeUInt32LE(16,16);
  wav.writeUInt16LE(1,20); wav.writeUInt16LE(1,22);
  wav.writeUInt32LE(rate,24); wav.writeUInt32LE(rate*2,28);
  wav.writeUInt16LE(2,32); wav.writeUInt16LE(16,34);
  wav.write('data',36); wav.writeUInt32LE(count*2,40);
  const cuts=timing.scenes.map(scene=>scene.startFrame/timing.fps);
  const note=midi=>440*2**((midi-69)/12);
  const progressions=[[50,57,64,65],[46,53,60,62],[48,55,62,64],[45,52,59,60]]
    .map(chord=>chord.map(note));
  const hittime = (word,fallback)=>words.find(entry=>entry.word.trim().startsWith(word))?.start ?? fallback;
  const hits=[[hittime('cai',5.76)+.20,0],[hittime('portas',64.56)+.24,1],[hittime('Isaac',103.20),2]];
  const tau=2*Math.PI;
  const minmax=x=>Math.min(1,Math.max(0,x));
  for(let i=0;i<count;i++){
    const t=i/rate;
    const distress=t>=cuts[4]+11 && t<cuts[5];
    const cosmos=t>=cuts[5]+11;
    const beat=.68, bar=beat*4;
    const barIndex=Math.floor(t/bar);
    const chord=progressions[(barIndex+(cosmos?1:0))%4];
    const time=t%bar, step=Math.floor(time/beat);
    const pluck=time%beat;
    const pitch=chord[[0,2,1,3][step]]*(step===3?2:1);
    const strings = Math.sin(tau*chord[0]*t)*.038+Math.sin(tau*chord[1]*t)*.019;
    const bell=Math.exp(-pluck*5.8)*minmax(pluck*110)*
      (Math.sin(tau*pitch*pluck)*.070+Math.sin(tau*pitch*2.01*pluck)*.017);
    let sum=(strings+bell)*(distress?.47:1)*minmax(time*5)*minmax((bar-time)*5);
    for (const [at,kind] of hits) {
      const elapsed=t-at;
      if(elapsed<0 || elapsed>1.2) continue;
      const decay=Math.exp(-elapsed*(kind===2?4:16))*minmax(elapsed*250);
      const frequency=kind===0?170:kind===1?79:440;
      sum+=decay*(Math.sin(tau*frequency*elapsed)*.43+Math.sin(tau*frequency*2.64*elapsed)*.06);
    }
    sum*=minmax(t*2)*minmax((duration-t)*1.8);
    wav.writeInt16LE(Math.round(sum*32767),44+i*2);
  }
  return wav;
}
