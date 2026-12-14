// Synthetic original composition; no third-party samples.
export function createScore(duration,cues) {
  const rate=24000,count=Math.ceil(rate*duration),buffer=Buffer.alloc(44+count*2);
  buffer.write('RIFF',0);buffer.writeUInt32LE(buffer.length-8,4);buffer.write('WAVEfmt ',8);
  buffer.writeUInt32LE(16,16);buffer.writeUInt16LE(1,20);buffer.writeUInt16LE(1,22);
  buffer.writeUInt32LE(rate,24);buffer.writeUInt32LE(rate*2,28);buffer.writeUInt16LE(2,32);
  buffer.writeUInt16LE(16,34);buffer.write('data',36);buffer.writeUInt32LE(count*2,40);
  const tau=2*Math.PI,clip=x=>Math.max(0,Math.min(1,x));
  const hit=[[cues[5].start,0],[cues[13].start,1],[cues[17].start,1],[cues[29].start,2],[cues[30].start,3]];
  const note=m=>440*2**((m-69)/12);
  const chords=[[48,55,60,64],[50,57,62,65],[53,60,65,69],[46,53,58,62]].map(c=>c.map(note));
  for(let i=0;i<count;i++){
    const t=i/rate,beat=.44,bar=beat*4,chord=chords[Math.floor(t/bar)%4];
    const phase=t%beat,step=Math.floor(t/beat)%4;
    const bass=Math.sin(tau*chord[0]/2*t)*.038;
    const arp=(Math.sin(tau*chord[[1,2,3,2][step]]*phase)+.23*Math.sin(tau*chord[2]*2*phase))
      *Math.exp(-phase*7)*.05;
    const pulse=Math.sin(tau*72*t)*Math.exp(-(t%beat)*27)*.041;
    let v=(bass+arp+pulse)*(t>cues[26].start?1.32:1);
    for(const [at,kind] of hit) {
      const d=t-at;if(d<0||d>1.1)continue;
      const freq=[111,72,330,580][kind],decay=[11,10,5,4][kind];
      v+=.32*Math.exp(-d*decay)*Math.sin(tau*freq*d)*(kind===0?1:kind===3?.8:.56);
      if(kind===0&&d<.18)v+=.14*Math.exp(-d*22)*Math.sin(tau*240*d*d*60);
    }
    for(const at of [cues[4].start,cues[9].start,cues[15].start,cues[26].start]) {
      const d=t-at;if(d>=0&&d<.48)v+=.03*Math.sin(tau*(180+700*d)*d)*Math.exp(-d*8);
    }
    v*=clip(t*3)*clip((duration-t)*2);
    buffer.writeInt16LE(Math.round(Math.max(-.85,Math.min(.85,v))*32767),44+2*i);
  }
  return buffer;
}
