(() => {
  const stage = document.querySelector("#cinema-stage");
  const byId = (id) => stage.getElementById(id);
  const { lines, fps } = window.broncaCues;
  const { sourceCut, extra, duration } = window.broncaEdit;
  const { room, overhead, asleep, towel } = window.cinemaSets;
  const { g, lattice } = window.cinemaSpace;
  const { mount, pose } = window.cinemaRig;
  const recut = (t) => t < sourceCut ? t : t + extra;
  const start = (id) => recut(lines[id].start);
  const end = (id) => recut(lines[id].end);
  const clamp = (n) => Math.max(0, Math.min(1, n));
  const tween = (a,b,t) => {
    const q = clamp((t-a)/(b-a));
    return q*q*(3-2*q);
  };
  const envelope = (a,b,c,d,t) => tween(a,b,t)*(1-tween(c,d,t));
  const mix = (a,b,v) => a+(b-a)*v;
  const attr = (node, name, value) => node.setAttribute(name, value);
  const alpha = (node, value) => attr(node, "opacity", value.toFixed(3));
  const at = (id, f) => start(id) + (end(id) - start(id)) * f;
  const timecut = end("L06");
  const adultStart = start("L07");
  const silence = end("L11");
  const endCard = start("N14");
  const lieStart = timecut + .29;
  const overheadStart = timecut + 2.03;
  const overheadSettle = overheadStart + .88;
  const topExit = adultStart - .65;

  const past = g(byId("cinema-place"), room(false,"wall")+room(false,"bed"));
  const present = g(byId("cinema-place"), room(true,"wall")+room(true,"bed"));
  const forePast = g(byId("cinema-foreground"), room(false,"foreground"));
  const forePresent = g(byId("cinema-foreground"), room(true,"foreground"));
  const cloth = g(byId("cinema-towel"), towel);
  const damp = g(byId("cinema-towel"), '<path d="M-40 3q10-15 46-15 35-4 59 18-1 18-57 20-38-1-48-12Z" fill="#615956" opacity=".35"/>');
  byId("cinema-towel").prepend(damp);
  const topStage = g(byId("cinema-top"),"");
  const bedTop = g(topStage, overhead(false)+`<g>${asleep("teen")}</g>`);
  const bedTopAdult = g(topStage, overhead(true)+asleep("adult"));
  const bedDusk = g(topStage, '<rect x="-350" y="-350" width="1420" height="1980" fill="#30455c"/><path d="M0 44L720 792V936L0 362Z" fill="#bb9e8a" opacity=".35"/>');
  const years = byId("cinema-years"), concept = byId("cinema-idea"), logo = byId("cinema-logo");
  const lightLeak = byId("window-leak");
  const bedEdge = byId("bed-dissolve-edge");
  const actors = byId("cinema-figures");
  const group = (name, view, sit) => mount(g(actors,""), name, view, sit);
  const lucia = group("lucia","quarter");
  const luciaSide = group("lucia","profile");
  const luciaFace = group("lucia","front");
  const teen = group("teen","quarter");
  const teenSitting = group("teen","quarter",true);
  const teenSide = group("teen","profile");
  const dad = group("adult","quarter");
  const dadFront = group("adult","front");
  const child = group("son","quarter");
  const kidSide = group("son","profile");
  const restHost = g(actors,"");
  const lieDown = window.cinemaBlocking.treatment(restHost);
  const recollection = byId("cinema-recollection");
  const recallRoom = g(recollection, room(false,"wall")+room(false,"bed"));
  attr(recallRoom,"transform","translate(180 -680) scale(1.42)");
  const recall = mount(g(recollection,""),"lucia","quarter");
  attr(dad.arms[1].root,"id","father-near-arm");
  const hugFront = g(actors,'<g clip-path="url(#father-hug-occlusion)"><use href="#father-near-arm"/></g>');
  const hugUse = hugFront.querySelector("use");
  attr(hugFront,"data-layout-allow-overflow","");
  const rigList = [lucia,luciaSide,luciaFace,teen,teenSitting,teenSide,dad,dadFront,child,kidSide];
  const camera = byId("cinema-camera");
  const drawLattice = lattice(byId("cinema-mesh"), byId("cinema-trail"));
  const speakers = { "Dona Lúcia":"lucia", "Gabriel adolescente":"teen", "Gabriel adulto":"adult", "Filho de Gabriel":"son" };
  const cues = new Map();
  for (const line of Object.values(lines)) {
    const offset = line.start >= sourceCut ? Math.round(extra * fps) : 0;
    for (const [frame,mouth,strength] of line.mouth) cues.set(frame + offset,{ mouth, strength, role:speakers[line.speaker] });
  }

  const shots = [
    [0, "detail", [452,831,3.65]],
    [at("L01",.235), "opening", [373,812,1.36]],
    [start("L04"), "teen-seat", [493,682,1.83]],
    [start("L02"), "lucia-side", [206,717,2.08]],
    [start("L05"), "cloth", [450,785,1.24]],
    [start("L06"), "teen-side", [460,711,2.09]],
    [timecut-.34, "lucia-hurt", [233,706,2.66]],
    [lieStart, "lie-down", [474,793,1.44]],
    [overheadSettle, "above", [366,801,1.06]],
    [adultStart, "repeat", [366,801,1.06]],
    [start("L12"), "son", [471,775,1.52]],
    [end("L12"), "freeze", [253,686,2.35]],
    [start("L13"), "son", [468,793,1.49]],
    [start("L08"), "dad-face", [264,718,2.04]],
    [start("L14"), "son-curious", [471,785,1.49]],
    [start("L09"), "listen", [351,801,1.08]],
    [start("L10"), "confide", [296,755,1.25]],
    [silence+.12, "embrace", [276,702,2.12]],
    [start("N02"), "threshold", [351,813,1.05]],
    [start("N03")+4.60, "shared", [351,808,.95]],
    [start("N04")+.27, "arrival", [351,808,.95]],
    [start("N06")+.25, "remember", [322,797,1.06]],
    [start("N07")+1.8, "receive", [355,802,1.10]],
    [start("N08")+.22, "empty", [300,765,1.24]],
    [start("N09"), "reflect", [248,800,1.10]],
    [start("N12"), "return", [263,713,2.04]],
    [endCard, "signature", [352,806,.96]],
  ];

  function cameraFor(t, shot) {
    const [from, key, position] = shot;
    const easing = {
      opening: [1.88, [364,795,1.13]], confide: [7.6,[276,702,2.12]],
      "lie-down":[1.37,[475,802,1.63]], freeze:[4.0,[260,693,2.47]],
      embrace:[1.10,[351,813,1.05]],
      threshold: [6.2,[351,808,.95]], arrival: [6.2,[322,797,1.06]],
      remember:[2.1,[355,802,1.10]], receive: [3.5,[300,765,1.24]],
      empty:[4.1,[248,800,1.10]], reflect: [5.5,[263,713,2.04]],
      return: [end("N12")-start("N12"),[352,806,.96]],
    }[key];
    const cameraCoords = easing
      ? position.map((n,i) => mix(n,easing[1][i],tween(from,from+easing[0],t))) : position;
    const [x,y,z] = cameraCoords;
    attr(camera, "transform", `translate(360 646) scale(${z}) translate(${-x} ${-y})`);
  }

  function draw(t) {
    const [shotStart,key,coords] = shots.findLast(([a]) => a <= t);
    cameraFor(t,[shotStart,key,coords]);
    const voice = cues.get(Math.floor(t*fps+.0001));
    const isTop = t >= overheadStart && t < adultStart;
    const entry = tween(overheadStart,overheadSettle,t);
    const departure = tween(topExit,adultStart,t);
    const glimpse = t >= topExit ? 1 : 0;
    const lying = key === "lie-down";
    const signature = tween(endCard+.04,endCard+1.28,t);
    const before = t < adultStart;
    const philosophy = tween(start("N02")+.70,end("N02")-.14,t);
    const replay = ["arrival","remember","receive"].includes(key)
      ? envelope(start("N06")-.10,start("N06")+1.32,start("N07")+.70,start("N07")+2.4,t)
      : 0;
    const warm = before ? 1-glimpse : replay*.84;
    const cool = before ? glimpse : (1-philosophy);
    alpha(past,warm);
    alpha(present,cool);
    alpha(forePast,key === "opening" || key === "remember" ? warm : 0);
    alpha(forePresent,key === "repeat" || key === "embrace" ? cool*.83 : 0);
    const edge = mix(-30,1180,entry*(1-departure));
    attr(bedEdge,"x1",edge-240);
    attr(bedEdge,"x2",edge);
    alpha(topStage,isTop ? 1 : 0);
    alpha(bedTop,isTop ? 1 : 0);
    const age = isTop ? tween(timecut+4.50,timecut+5.45,t) : 0;
    alpha(bedTopAdult,age);
    const dusk = envelope(timecut+2.48,timecut+3.38,timecut+4.06,timecut+4.90,t);
    const secondNight = envelope(timecut+4.71,timecut+5.23,timecut+5.58,timecut+6.33,t);
    alpha(bedDusk,isTop ? .65 * Math.max(dusk,secondNight*.66) : 0);
    const settle = isTop ? tween(overheadStart,overheadStart+.34,t) : 0;
    const overheadEase = tween(overheadStart,overheadStart+1.48,t);
    const yearsLift = tween(timecut+3.0,timecut+6.67,t);
    attr(topStage,"transform",isTop ? `translate(${mix(466,360,overheadEase)} ${mix(749,640,overheadEase)}) scale(${mix(1.12,1,overheadEase)+yearsLift*.023}) rotate(${mix(-39,0,overheadEase)}) translate(-360 -640)` : "");
    const asleepTeen = bedTop.lastElementChild;
    attr(asleepTeen,"transform",`translate(0 ${mix(-17,0,settle)})`);
    const sleepEye = asleepTeen.querySelector("[data-sleep-eyes]");
    attr(sleepEye,"d","M294 338q14 6 29 1m26-1q14 5 30-3");
    const yearStarts = [2.28,3.10,3.94,4.83,5.82];
    const yearIndex = Math.max(0,yearStarts.findLastIndex((offset) => timecut+offset <= t));
    const yearStart = timecut+yearStarts[yearIndex];
    const yearEnd = yearIndex+1 < yearStarts.length ? timecut+yearStarts[yearIndex+1] : adultStart-.22;
    const caption = ["1 DIA","30 DIAS","1 ANO","5 ANOS","14 ANOS"][yearIndex];
    if (years.lastElementChild.textContent !== caption) years.lastElementChild.textContent = caption;
    alpha(years,isTop ? envelope(yearStart,yearStart+.16,yearEnd-.10,yearEnd,t) : 0);
    alpha(concept,envelope(start("N02")+2.7,start("N02")+3.1,end("N02")-.2,start("N03")+.18,t));
    alpha(logo,signature);
    for (const rig of rigList) alpha(rig.host,0);
    alpha(restHost,lying?1:0);
    if (lying) lieDown(clamp((t-lieStart)/1.70));
    const approach = tween(silence+.23,silence+1.23,t);
    const contact = envelope(silence+.53,silence+1.30,start("N01")+1.6,start("N02")-.33,t);
    const reset = tween(start("N01")+1.7,start("N02"),t);
    const together = approach*(1-reset);
    const fatherX = mix(241,286,together);
    const childX = mix(474,373,together);

    const appeared = envelope(start("N04")+.28,start("N05")+.27,start("N05")+1.25,start("N05")+4.27,t);
    const faint = envelope(start("N11")+.32,start("N11")+1.25,end("N11")-.35,end("N11")+.24,t);
    const returnMemory = envelope(start("N13"),start("N13")+.83,start("N13")+2.24,end("N13")-.26,t);
    const linger = tween(end("N13")-.72,end("N13")+.14,t);
    const trace = tween(start("N05")+2.1,start("N07")+4.3,t);
    const traceStrength = envelope(start("N05")+1.48,start("N05")+3.2,start("N08")+3.0,end("N08")+.34,t);
    const stillThere = envelope(start("N08")-.3,start("N08")+.65,start("N13")+1.9,end("N13")-.75,t);
    const meshResponse=Math.max(envelope(start("N03")+.43,start("N03")+1.5,start("N04")-.5,start("N04")+.35,t),
      envelope(start("N05")+2,start("N07")+1,start("N07")+4,end("N07"),t)*.6);
    drawLattice(t,philosophy*(1-signature)*(1-replay*.65),Math.max(traceStrength,stillThere*.53,linger*.8)*(1-signature),
      mix(trace,0,tween(start("N13")+1.9,end("N13")-.49,t)),linger,fatherX,childX,meshResponse);

    const speak = (rig, data) => {
      const blinks = {
        lucia: [2.96,9.42,16.14,26.91,77.6,113.97,124.28],
        teen: [5.38,7.39,12.77,14.91,86.4],
        adult: [20.81,23.41,31.05,34.52,39.22,45.93,47.55,58.3,66.48,72.2,82.4,97.6,104.4,112.9,119.8],
        son: [21.74,24.39,30.8,36.58,49.0,57.4,69.13,76.7,93.8,118.4,125],
      };
      const blink = Math.max(...blinks[rig.name].map(recut).map((s) => envelope(s-.068,s,s+.024,s+.11,t)));
      return pose(rig,{x:360,y:1040,gaze:.5,lift:Math.sin(t*2.1)*.95,
        ...data, eyes:mix(data.eyes ?? 1,.065,blink), voice:voice?.role === rig.name ? voice : undefined});
    };
    const echo = envelope(end("L12")+.16,start("L03")+.9,end("L03")-.92,end("L03")+.34,t);
    alpha(recollection,echo*.73);
    if (echo>.001) speak(recall,{x:500,y:873,s:1.48,near:[58,-229],hand:"point",handAngle:9,tilt:4,mood:"firm"});
    const gestureMom = Math.max(envelope(at("L01",.31),at("L01",.45),at("L01",.77),end("L01")+.16,t),
      envelope(start("L02")-.1,start("L02")+.45,end("L02")-.22,end("L02")+.24,t), replay*.72);
    const momNear = [mix(-51,75,gestureMom),mix(-165,-237,gestureMom)];
    const teenProtest = envelope(start("L04"),at("L04",.40),at("L04",.76),end("L04")+.12,t);
    const gripQ = tween(at("L05",.06),at("L05",.39),t);
    const liftQ = tween(at("L05",.39),at("L05",.78),t);
    const gripActive = t >= at("L05",.39) && (key === "cloth" || key === "teen-side");
    const grip = [mix(-48,32,gripQ),mix(-168,-239-liftQ*35,gripQ)];
    const heldGrip = key === "teen-side" ? [32,-274] : grip;
    let attachment;

    if (key === "opening" || replay>0) {
      speak(lucia,{x:191,y:1049,s:.94,mood:"firm",tilt:mix(-2,4,gestureMom),near:momNear,hand:gestureMom>.64?"point":"loose", handAngle:-6, alpha:warm});
      speak(teenSitting,{x:489,y:993,s:.96,facing:-1,mood:"firm",tilt:-5,near:[-17,-164],alpha:warm});
    } else if (key === "teen-seat") {
      speak(teenSitting,{x:489,y:993,s:.96,facing:-1,mood:"firm",tilt:mix(-6,3,teenProtest),
        near:[mix(-17,35,teenProtest),mix(-164,-238,teenProtest)],hand:teenProtest>.35?"open":"loose",handAngle:125});
    } else if (key === "lucia-side") {
      speak(luciaSide,{x:189,y:1049,s:.94,mood:"firm",tilt:mix(-3,3,gestureMom),near:momNear,hand:"point",handAngle:7});
    } else if (key === "cloth" || key === "teen-side") {
      speak(lucia,{x:179,y:1049,s:.94,mood:"firm",gaze:1});
      attachment = speak(key === "teen-side" ? teenSide : teen,{x:484,y:1054,s:.97,facing:-1,mood:"firm",
        tilt:key === "teen-side"?-3:5*gripQ,near:heldGrip,hand:gripActive?"grip":"loose",handAngle:9});
    } else if (key === "lucia-hurt") {
      speak(luciaFace,{x:221,y:1049,s:.99,mood:"hurt",gaze:mix(.5,-2,tween(timecut-.15,timecut+.55,t)),
        tilt:mix(-2,8,tween(timecut-.18,timecut+.52,t))});
    }
    const roomTowel = Math.max(cool,warm);
    alpha(damp,roomTowel*(gripActive?.56:1));
    attr(damp,"transform","translate(452 833) rotate(-10) scale(1.20 .78)");
    alpha(cloth,roomTowel);
    attr(cloth,"transform",gripActive && attachment
      ? `translate(${attachment.x} ${attachment.y+10}) rotate(${mix(-9,52,liftQ)}) scale(1.04 .80) translate(-7 0)`
      : lying ? "translate(596 874) rotate(28) scale(.96 .74)" : "translate(452 831) rotate(-10) scale(1.13 .86)");

    const dialogDad = ["repeat","freeze","dad-face","listen","confide","embrace"].includes(key) || (before && glimpse>0);
    const dialogChild = ["repeat","son","son-curious","listen","confide","embrace"].includes(key) || (before && glimpse>0);
    const moreDad = ["threshold","shared","arrival","remember","receive","empty","reflect","return","signature"].includes(key);
    const grief = tween(start("L08"),end("L09")-.5,t) * (1-.61*tween(start("N12"),end("N12"),t));
    const weight = tween(start("N05")+2.1,start("N07")+2.3,t) - tween(start("N12"),end("N12"),t);
    const recoil = envelope(end("L12")-.1,start("L03")+.2,end("L03")-.2,start("L08")+.21,t);
    const autoGesture = envelope(start("L07")+.14,at("L07",.44),at("L07",.74),end("L07")+.12,t);
    const chest = envelope(start("L10")-.18,at("L10",.33),start("L11")+.75,at("L11",.70),t);
    if (dialogDad || moreDad) {
      const front = key === "freeze" || key === "dad-face";
      const position = front && key !== "reflect" ? 250 : fatherX;
      speak(front?dadFront:dad,{x:position,y:1046,s:.91,bodyHeight:1-contact*.16,
        alpha:(before?glimpse:1)*(1-signature)*(1-replay*.91),mood:recoil>.83?"shock":grief>.3 || key==="freeze"?"hurt":key==="repeat"?"firm":"rest",
        eyes:mix(1+recoil*.14,.10,contact),tilt:grief*8-recoil*5+weight*2.1+contact*14,gaze:front?2-grief*4:grief*-.5-weight*2,
        lean:weight*1.4+contact*8,
        near:[mix(mix(mix(-52,70,autoGesture),18,chest),65,contact),mix(mix(mix(-162,-233,autoGesture),-239,chest),-239,contact)],
        far:[mix(48,57,contact),mix(-170,-238,contact)],
        hand:autoGesture>.61?"point":Math.max(chest,contact)>.35?"open":"loose",handAngle:contact>.42?18:autoGesture>.40?3:chest>.35?107:undefined});
    }
    if (dialogChild || moreDad) {
      const close = key === "son" || key === "son-curious";
      const debate = envelope(start("L12"),at("L12",.27),at("L12",.66),end("L12"),t);
      const step = key==="embrace" ? Math.abs(Math.sin(Math.PI*3*approach))*Math.sin(Math.PI*approach)*7 : 0;
      speak(close?kidSide:child,{x:childX,y:1046-step,s:.96,facing:-1,alpha:(before?glimpse:1)*(1-signature)*(1-replay*.91),
        mood:debate>.2?"firm":key==="son-curious"?"shock":key==="embrace"?"hurt":"rest",
        near:[mix(mix(-42,52,debate),67,contact),mix(mix(-162,-233,debate),-249,contact)],
        hand:Math.max(debate,contact)>.35?"open":"loose",handAngle:contact>.35?-19:debate>.35?129:undefined,
        lean:contact*9, eyes:mix(1,.11,contact),
        tilt:close ? mix(-2,6,debate) : 1.3*Math.sin(t*.57)+contact*13,gaze:1.9});
    }
    alpha(hugFront,key==="embrace"?tween(.35,.85,contact):0);
    attr(hugUse,"transform",dad.host.getAttribute("transform") ?? "");
    const ghost = Math.max(appeared*.64,faint*.35,returnMemory*.68);
    if (ghost>.001) speak(lucia,{x:key==="reflect"?144:127,y:1036,s:.92,alpha:ghost,tilt:-3,gaze:1.1,mood:"rest"});
  }

  const clock = { t:0 };
  const tl = gsap.timeline({ paused:true });
  tl.to(clock,{t:duration,duration,ease:"none",onUpdate:() => draw(clock.t)},0);
  const traceStroke = (id, atTime, drawDuration, holdDuration) => {
    const path = byId(id);
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length} ${length}`;
    path.style.strokeDashoffset = String(length);
    tl.to(path,{opacity:.9,duration:.22,ease:"power2.out"},atTime);
    tl.to(path,{strokeDashoffset:0,duration:drawDuration,ease:"sine.inOut"},atTime);
    tl.to(path,{opacity:0,duration:.65,ease:"sine.in"},atTime+drawDuration+holdDuration);
  };
  // Adapted from HyperFrames svg-stroke-trace: measured dash length, timed draw and finite fade.
  traceStroke("shared-line-left",start("N03")+.67,2.35,2.5);
  traceStroke("shared-line-right",start("N03")+1.80,2.52,1.30);
  traceStroke("shared-line-between",start("N03")+4.08,2.44,1.85);
  // Adapted from organic-light-leak-overlay: a drifting window tint, with a finite opacity envelope.
  function lightSweep(atTime, span, opacity) {
    tl.fromTo(lightLeak,{attr:{cx:660,opacity:0}},{attr:{cx:325,opacity},duration:span*.48,ease:"sine.inOut",immediateRender:false},atTime);
    tl.to(lightLeak,{attr:{cx:151,opacity:0},duration:span*.52,ease:"sine.inOut"},atTime+span*.48);
  }
  lightSweep(overheadStart-.21,1.28,.32);
  lightSweep(timecut+4.63,1.75,.42);
  lightSweep(topExit-.06,.83,.28);
  window.__timelines["bronca-cinema"] = tl;
  draw(0);
})();
