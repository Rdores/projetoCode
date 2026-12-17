// Music and foley original, generated deterministically; no external samples.
export function createScore(duration,timing){
  const rate=24000,count=Math.ceil(duration*rate),out=Buffer.alloc(44+count*2);
  out.write('RIFF',0);out.writeUInt32LE(out.length-8,4);
  out.write('WAVEfmt ',8);out.writeUInt32LE(16,16);
  out.writeUInt16LE(1,20);out.writeUInt16LE(1,22);
  out.writeUInt32LE(rate,24);out.writeUInt32LE(rate*2,28);
  out.writeUInt16LE(2,32);out.writeUInt16LE(16,34);
  out.write('data',36);out.writeUInt32LE(count*2,40);
  const tau=2*Math.PI;
  const starts=timing.scenes.map(s=>s.start);
  for(let i=0;i<count;i++){
    const t=i/rate,scene=starts.findLastIndex(s=>s<=t);
    const phase=t%3.36,attack=Math.min(1,phase*12),release=Math.min(1,(3.36-phase)*6);
    const tone=scene>=9?1.07:scene>=5?.90:1;
    const base=(Math.sin(t*tau*164.81*tone)*.022+Math.sin(t*tau*246.94*tone)*.012)*attack*release;
    const tick=t%0.42;const note=scene>=9?392:329.63;
    let value=base+Math.sin(tau*note*t)*.020*Math.exp(-tick*12)*(tick<.29?1:0);
    for(let j=1;j<starts.length;j++){
      const dt=t-starts[j];
      if(dt>=0&&dt<.34)value+=.058*Math.exp(-dt*24)*Math.sin(tau*(135-36*dt)*dt);
    }
    // Local Foley keyed to physical beats, not to randomly changing text.
    if(t>2.9&&t<6.4){
      const flow=Math.sin(t*tau*860)*.006+Math.sin(t*tau*1367)*.004;
      value+=flow*(Math.min(1,(t-2.9)*3,(6.4-t)*3));
      const splash=(t-3.3)%.37;
      if(splash>=0)value+=Math.sin(tau*(790-450*splash)*splash)*.023*Math.exp(-splash*19);
    }
    for(const beat of [2.75,6.18,24.3,80.8,109.8,132.5,167.2,193.2,217.6,231.5]){
      const dt=t-beat;
      if(dt>=0&&dt<.32)
        value+=Math.sin(tau*(beat<8?355:510-290*dt)*dt)*.025*Math.exp(-dt*16);
    }
    if(t>6.1&&t<6.9){
      const dt=t-6.1;
      value+=.017*Math.sin(tau*(620+130*dt)*dt)*Math.exp(-dt*4);
    }
    value*=Math.min(1,t*2,Math.max(0,(duration-t)*3));
    out.writeInt16LE(Math.round(Math.max(-1,Math.min(1,value))*32767),44+i*2);
  }
  return out;
}
