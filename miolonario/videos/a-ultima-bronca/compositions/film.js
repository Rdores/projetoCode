(() => {
  const root = document.querySelector("#bronca-stage");
  const find = (id) => root.getElementById(id);
  const { lines } = window.broncaCues;
  const start = (id) => lines[id].start;
  const end = (id) => lines[id].end;
  const clamp = (n) => Math.max(0, Math.min(1, n));
  const mix = (a, b, q) => a + (b - a) * q;
  const smooth = (a, b, t) => {
    const q = clamp((t - a) / (b - a));
    return q * q * (3 - 2 * q);
  };
  const windowFade = (a, b, c, d, t) => smooth(a, b, t) * (1 - smooth(c, d, t));
  const opacity = (element, v) => element.setAttribute("opacity", v.toFixed(3));
  const setTransform = (element, value) => element.setAttribute("transform", value);
  const point = (x, y) => `${x.toFixed(2)},${y.toFixed(2)}`;
  const cut = end("L06");
  const present = start("L07");
  const meshStart = start("N02");
  const ending = start("N14");
  const pastRoom = find("past-room");
  const presentRoom = find("present-room");
  const camera = find("bronca-camera");
  const towel = find("wet-towel");
  const mesh = find("mesh-lines");
  const trail = find("memory-trail");
  const warm = find("warm-memory");
  const hand = find("embrace-hand");
  const year = find("year-title");
  const yearText = year.querySelector("text");
  const philosophy = find("philosophy-title");
  const signature = find("bronca-signature");
  pastRoom.innerHTML = window.roomArt(false);
  presentRoom.innerHTML = window.roomArt(true);
  towel.innerHTML = window.towelArt;

  const actors = Object.fromEntries(["lucia", "teen", "adult", "son"].map((name) => {
    const host = find(`${name}-actor`);
    host.innerHTML = window.drawActor(name);
    const parts = Object.fromEntries([...host.querySelectorAll("[data-part]")].map((node) => [node.dataset.part, node]));
    const mouths = [...host.querySelectorAll("[data-mouth]")];
    parts["upper-arm"].prepend(parts.forearm);
    return [name, { host, parts, mouths }];
  }));
  const speaker = { "Dona Lúcia": "lucia", "Gabriel adolescente": "teen", "Gabriel adulto": "adult", "Filho de Gabriel": "son" };
  const spokenFrames = new Map();
  for (const line of Object.values(lines)) {
    for (const [frame, mouth, strength] of line.mouth) {
      spokenFrames.set(frame, { actor: speaker[line.speaker], mouth, strength });
    }
  }

  function capsule(x1, y1, x2, y2, r1, r2) {
    const length = Math.hypot(x2 - x1, y2 - y1) || 1;
    const nx = (y1 - y2) / length, ny = (x2 - x1) / length;
    const p = (x, y, r) => point(x + r * nx, y + r * ny);
    return `M${p(x1,y1,r1)}L${p(x2,y2,r2)}A${r2} ${r2} 0 0 0 ${p(x2,y2,-r2)}
      L${p(x1,y1,-r1)}A${r1} ${r1} 0 0 0 ${p(x1,y1,r1)}Z`;
  }

  const brow = {
    neutral: "M-46-248Q-33-255-14-247M18-249Q37-259 52-248",
    firm: "M-46-251Q-30-248-14-243M18-244Q35-251 52-253",
    hurt: "M-46-248Q-30-251-15-256M18-256Q35-253 52-247",
    question: "M-46-248Q-28-261-14-250M18-250Q36-266 52-253",
  };

  function pose(name, config, voice, t) {
    const { host, parts, mouths } = actors[name];
    const { x, y, scale, facing = 1, alpha = 1, lean = 0, tilt = 0, gaze = 0,
      gesture = 0, expression = "neutral", closed = 0, grip, posture = 0 } = config;
    opacity(host, alpha);
    if (alpha === 0) return;
    setTransform(host, `translate(${x} ${y}) scale(${facing * scale} ${scale}) rotate(${lean} 0 -100)`);
    setTransform(parts.head, `rotate(${tilt} 7 -172)`);
    setTransform(parts.hips, `translate(0 ${posture * -28}) scale(1 ${1 - posture * .30})`);
    const blinks = { lucia: [3.54, 9.76, 26.91, 78.1, 113.9, 124.9], teen: [5.35, 8.23, 12.81],
      adult: [19.93, 23.14, 31.4, 35.34, 40.19, 45.93, 49.98, 54.73, 68.35, 79.74, 94.16, 104.3, 110.41, 120.6],
      son: [21.74, 24.1, 31.8, 36.2, 44.1, 52.46, 64.7, 82.6, 103.41, 121.1] };
    const blink = Math.max(closed, ...blinks[name].map((at) => windowFade(at - .065, at, at + .027, at + .106, t)));
    setTransform(parts.eyes, `translate(0 -231) scale(1 ${1 - .92 * blink}) translate(0 231)`);
    setTransform(parts.pupils, `translate(${gaze} ${expression === "hurt" ? 1.2 : 0})`);
    parts.eyebrows.setAttribute("d", brow[expression]);
    const active = voice?.actor === name;
    for (const mouth of mouths) {
      const kind = mouth.dataset.mouth;
      opacity(mouth, kind === (active ? voice.mouth : "rest") ? 1 : 0);
      if (kind === "rest") mouth.setAttribute("d", expression === "hurt"
        ? "M-13-194Q2-200 21-195" : expression === "firm" ? "M-14-195Q1-196 22-195" : "M-13-196Q1-191 22-197");
    }
    setTransform(parts.mouth, `translate(0 -195) scale(1 ${active ? voice.strength : 1}) translate(0 195)`);
    const shoulder = [41 * window.actorColors[name].width, -148];
    const elbow = [mix(64, 73, gesture), mix(-105, -133, gesture)];
    const target = grip ?? [mix(53, 115, gesture), mix(-67, -147, gesture)];
    const cuff = [mix(shoulder[0], elbow[0], .78), mix(shoulder[1], elbow[1], .78)];
    parts.forearm.setAttribute("d", capsule(...cuff, ...target, 9.5, 7));
    parts.sleeve.setAttribute("d", capsule(...shoulder, ...elbow, 14, 12));
    setTransform(parts.hand, `translate(${target.join(" ")}) rotate(${gesture * -40})`);
  }

  const grid = [];
  const ns = "http://www.w3.org/2000/svg";
  function gridLine(points, major) {
    const path = document.createElementNS(ns, "path");
    path.setAttribute("opacity", major ? ".55" : ".31");
    mesh.append(path);
    grid.push({ path, points });
  }
  for (let row = 0; row < 21; row++) {
    const y = 775 + row * row * 1.65 + row * 8;
    gridLine(Array.from({ length: 85 }, (_, k) => [-900 + k * 30, y]), row % 4 === 0);
  }
  for (let column = -19; column <= 19; column++) {
    gridLine(Array.from({ length: 46 }, (_, k) => [
      360 + column * (14 + k * 1.5), 775 + k * 19,
    ]), column % 4 === 0);
  }
  function drawMesh(t, alpha, fatherX, childX) {
    opacity(mesh, alpha);
    if (alpha === 0) return;
    for (const { path, points } of grid) {
      path.setAttribute("d", points.map(([x, y], i) => {
        const depth = (axis, amplitude) => amplitude * Math.exp(-(((x - axis) / 57) ** 2 + ((y - 1032) / 66) ** 2));
        const dip = depth(fatherX, 33) + depth(childX, 23);
        return `${i ? "L" : "M"}${point(x, y + dip * (1 + .045 * Math.sin(t * .8)))}`;
      }).join(""));
    }
  }

  function direction(t) {
    if (t < start("L04")) {
      const q = smooth(.75, 5.5, t);
      return [mix(328, 326, q), mix(941, 826, q), mix(4.65, 1.12, q)];
    }
    if (t < start("L02")) return [431, 790, 1.65];
    if (t < start("L05")) return [192, 775, 1.55];
    if (t < start("L06")) return [392, 838, 1.25];
    if (t < cut - .3) return [414, 791, 1.63];
    if (t < cut + .66) return [mix(192, 308, smooth(cut + .15, cut + .66, t)), 811, 1.24];
    if (t < present) return [308, 841, 1.13];
    if (t < start("L12")) return [345, 833, 1];
    if (t < start("L03")) return [442, 867, mix(1.46, 1.14, smooth(end("L12"), start("L03"), t))];
    if (t < end("L03")) return [310, 818, 1.10];
    if (t < start("L08")) return [423, 861, 1.35];
    if (t < start("L14")) return [237, 797, 1.50];
    if (t < start("L09")) return [428, 849, 1.32];
    if (t < end("L11")) {
      const q = smooth(start("L10"), end("L11"), t);
      return [mix(300, 233, q), mix(821, 777, q), mix(1.23, 1.76, q)];
    }
    if (t < meshStart) return [332, 833, mix(1.17, 1.02, smooth(start("N01") + .5, meshStart, t))];
    if (t < start("N08")) return [350, 840, mix(1.02, .91, smooth(meshStart, meshStart + 4, t))];
    const q = windowFade(start("N08"), start("N09") + 2.5, start("N12"), end("N12"), t);
    return [mix(350, 272, q), mix(848, 803, q), mix(.91, 1.59, q)];
  }

  function draw(t) {
    const voice = spokenFrames.get(Math.floor(t * 30 + .0001));
    const philosophyPhase = smooth(meshStart + .6, end("N02") - .35, t);
    const fadeEnd = smooth(ending, ending + 1.12, t);
    const roomSwap = smooth(cut + 1.42, present - .29, t);
    const memory = windowFade(start("L03") - .10, start("L03") + .46, end("L03") - .55, end("L03") + .18, t);
    const replay = windowFade(start("N06"), start("N06") + .8, start("N07") + .15, start("N07") + 2.0, t);
    const arrival = windowFade(start("N04") + .3, start("N05") + .54, start("N05") + 1.84, start("N05") + 4.3, t);
    const absence = windowFade(start("N11") + .35, start("N11") + 1.3, end("N11") - .44, end("N11") + .3, t);
    const finalMemory = windowFade(start("N13"), start("N13") + .86, start("N13") + 2.44, end("N13") - .38, t);
    const memoryLucia = Math.max(arrival * .61, absence * .24, finalMemory * .60);
    const hug = windowFade(end("L11") + .14, end("L11") + .68, start("N01") + 2, meshStart + .4, t);
    const hugRelease = smooth(start("N01") + 2, meshStart + .4, t);
    const childX = mix(434, 353, hug) + 22 * hugRelease;
    const fatherX = mix(224, 260, hug) + 28 * hugRelease;
    const [cx, cy, zoom] = direction(t);
    setTransform(camera, `translate(360 672) scale(${zoom}) translate(${-cx} ${-cy})`);

    opacity(pastRoom, t < present ? 1 - roomSwap : replay * .49);
    opacity(presentRoom, roomSwap * (1 - philosophyPhase));
    for (const pane of root.querySelectorAll(".night-pane")) {
      opacity(pane, windowFade(cut + .5, cut + 1.22, cut + 1.65, present - .22, t) * .87);
    }
    opacity(warm, Math.max(memory * .9, replay * .55, absence * .34));
    drawMesh(t, philosophyPhase * (1 - fadeEnd), fatherX, childX);

    const reach = windowFade(start("L05") + .28, start("L05") + 1.03, start("L05") + 1.53, start("L06") - .06, t);
    const held = windowFade(start("L05") + 1.03, start("L05") + 1.56, end("L06") - .23, cut + .38, t);
    const recline = windowFade(cut + .28, cut + .95, present - .41, present, t);
    const teenScale = 1.02;
    const teenX = mix(416, 275, recline);
    const teenY = mix(1032, 940, recline);
    const grip = [mix(53, 86, reach), mix(-67, -116, reach) + held * -65];
    const gripX = teenX - grip[0] * teenScale;
    const gripY = teenY + grip[1] * teenScale;
    const taken = t >= start("L05") + 1.03 && t < cut + .35;
    opacity(towel, (1 - philosophyPhase) * (1 - replay * .3));
    setTransform(towel, taken
      ? `translate(${gripX + 3} ${gripY + 27}) rotate(${held * -65}) scale(${1 - held * .50})`
      : "translate(328 941)");

    const reveal = smooth(.62, 1.84, t);
    const luciaOld = t < present ? reveal * (1 - smooth(cut + .18, cut + .83, t)) : Math.max(memory * .92, replay * .60);
    const luciaIsMemory = memoryLucia > luciaOld;
    pose("lucia", {
      x: luciaIsMemory ? 114 : 177, y: 1032, scale: 1.08, alpha: Math.max(luciaOld, memoryLucia) * (1 - fadeEnd),
      tilt: t < present ? -2 - 9 * smooth(cut - .26, cut + .28, t) : luciaIsMemory ? -3 : 0,
      expression: luciaIsMemory ? "neutral" : t >= cut - .28 && t < present ? "hurt" : "firm",
      gesture: luciaIsMemory ? 0 : Math.max(memory * .68, replay * .7,
        windowFade(start("L01") + 1.1, start("L01") + 2.37, start("L01") + 4.3, end("L01"), t) * .8,
        windowFade(start("L02"), start("L02") + .5, end("L02") - .18, end("L02") + .3, t) * .63),
    }, voice, t);
    pose("teen", {
      x: t > present ? 418 : teenX, y: teenY, scale: teenScale, facing: -1,
      alpha: t < present ? reveal * (1 - smooth(present - .71, present - .17, t)) : replay * .93,
      lean: recline * -69, tilt: -3 + 7 * reach, posture: recline,
      expression: "firm", closed: recline, grip: taken || reach ? grip : undefined,
      gesture: windowFade(start("L04") + .06, start("L04") + .57, end("L04") - .08, start("L02"), t) * .68 + replay * .54,
    }, voice, t);
    const adultAlpha = smooth(present - .69, present - .15, t) * (1 - fadeEnd) * (1 - replay * .82);
    const preAdult = t < present;
    const adultMatch = preAdult ? 1 - smooth(present - .43, present - .02, t) : 0;
    const grief = windowFade(start("L08") - .5, start("L09") + .75, start("N12"), end("N12"), t);
    pose("adult", {
      x: preAdult ? mix(fatherX, 275, adultMatch) : fatherX, y: mix(1032, 940, adultMatch), scale: 1.15,
      alpha: adultAlpha * (1 - memory * .91), closed: adultMatch, lean: adultMatch * 69,
      tilt: grief * 10 + hug * 9, gaze: -grief * 3,
      expression: t < end("L07") ? "firm" : grief > .24 ? "hurt" : "neutral",
      gesture: windowFade(start("L07") + .55, start("L07") + 1.24, end("L07") - .27, start("L12"), t) * .72,
      grip: hug > .01 ? [mix(53, 105, hug), mix(-67, -153, hug)] : undefined,
    }, voice, t);
    pose("son", {
      x: childX, y: 1032, scale: .84, facing: -1, alpha: (t >= present ? 1 : 0) * (1 - fadeEnd) * (1 - replay * .79),
      lean: hug * 9, tilt: -hug * 15 + 4 * Math.sin(hugRelease * Math.PI), closed: hug * .85,
      expression: t < end("L12") ? "firm" : t < end("L14") ? "question" : "neutral",
      gesture: Math.max(hug * .6, windowFade(start("L12"), start("L12") + .45, end("L12") - .5, start("L03"), t) * .87),
    }, voice, t);
    opacity(hand, smooth(.78, 1, hug) * (1 - fadeEnd));
    setTransform(hand, `translate(${fatherX + 56} 870) rotate(-7)`);

    const wave = smooth(start("N05") + 2.1, start("N07") + 3.1, t);
    const residue = smooth(end("N13") - .9, end("N13") + .2, t);
    const willTravel = windowFade(start("N05") + 1.9, start("N05") + 3.35, start("N08") + 1.1, end("N08"), t);
    const echo = windowFade(start("N08"), start("N08") + .6, start("N13") + 1.4, ending, t);
    const trailX = mix(114, fatherX, wave);
    const dy = 3 * Math.sin(t * 2.7);
    trail.setAttribute("d", `M${trailX - 51},${1037 + dy}q51 -23 102 0q-51 27-102 0
      M${96 - residue * 22},1041q18 -5 ${36 + residue * 44} 0`);
    opacity(trail, Math.max(willTravel * .9, echo * .43, residue * .8) * (1 - fadeEnd));

    const sequence = ["1 DIA", "30 DIAS", "1 ANO", "5 ANOS", "14 ANOS"];
    const elapsed = (t - cut) / (present - cut);
    const count = [.25, .42, .58, .73].filter((step) => elapsed >= step).length;
    if (yearText.textContent !== sequence[count]) yearText.textContent = sequence[count];
    opacity(year, windowFade(cut + .57, cut + .67, present - .12, present, t));
    opacity(philosophy, windowFade(meshStart + 2.05, meshStart + 2.55, end("N02") - .41, start("N03"), t));
    opacity(signature, fadeEnd);
  }

  const clock = { seconds: 0 };
  const timeline = gsap.timeline({ paused: true });
  timeline.to(clock, { seconds: 131.3, duration: 131.3, ease: "none", onUpdate: () => draw(clock.seconds) }, 0);
  window.__timelines["bronca-film"] = timeline;
  draw(0);
})();
