(() => {
  const { cast, draw } = window.cinemaCast;
  const forms = {
    rest: "M-7 0q6 2 14-1", hurt: "M-6 1q6-4 13-1", firm: "M-7 1q8-2 14-1",
    open: "M-8 0Q0-4 8-1Q5 8-1 7Q-5 6-8 0Z",
    round: "M-4-2Q1-5 5-1Q6 6 0 6Q-5 5-4-2Z",
    wide: "M-10-1Q-1-3 10-1Q5 5-2 4Q-7 4-10-1Z",
  };
  const hands = {
    loose: "M-7-3Q-3-7 4-4L9-1Q12 6 7 12Q3 18-3 15L-6 12-8 12Q-11 8-8 1Z",
    open: "M-7-4Q2-7 7-2L14 1Q17 4 13 5L8 4 11 8Q14 12 10 13L6 9 8 14Q9 18 5 17L-2 10Q-6 15-9 12L-10 5Z",
    point: "M-7-4Q0-7 6-3L13-1 20-3Q24-3 24 0Q24 3 19 3L11 6Q11 14 6 13L0 13Q-6 15-9 7Z",
    grip: "M-8-5Q-5-8 2-6L8-2Q13 3 8 9L5 13Q2 16-2 13L-7 12Q-11 10-10 3Z",
  };
  const f = (x) => x.toFixed(2);
  const attributes = (el, values) => {
    for (const [key, value] of Object.entries(values)) el.setAttribute(key, value);
  };
  const jointLengths = { upper: 68, lower: 60 };

  // Local-space two-bone solve. The selected side of the bend stays fixed for the shot.
  function solve(s, target, side) {
    const { upper, lower } = jointLengths;
    const dx = target[0] - s[0], dy = target[1] - s[1];
    const raw = Math.hypot(dx, dy) || 1;
    const reach = Math.min(upper + lower - 1, Math.max(upper - lower + 2, raw));
    const nx = dx / raw, ny = dy / raw;
    const mid = (upper ** 2 - lower ** 2 + reach ** 2) / (2 * reach);
    const bend = side * Math.sqrt(upper ** 2 - mid ** 2);
    return { elbow: [s[0] + mid * nx - bend * ny, s[1] + mid * ny + bend * nx],
      wrist: [s[0] + reach * nx, s[1] + reach * ny] };
  }

  function drawArm(arm, shoulder, target, bend, rolled, mode, angle) {
    const { elbow, wrist } = solve(shoulder, target, bend);
    const lerp = (a, b, q) => a.map((value, i) => value + (b[i] - value) * q);
    const xy = (p) => p.map(f).join(" ");
    const edge = `M${xy(shoulder)}L${xy(lerp(shoulder, elbow, .81))}Q${xy(elbow)} ${xy(lerp(elbow, wrist, .20))}L${xy(wrist)}`;
    const cuff = lerp(shoulder, elbow, rolled ? .60 : .46);
    const along = elbow.map((x,i) => (x-shoulder[i])/jointLengths.upper);
    const normal = [-along[1],along[0]];
    const rim = (p, rimWidth, advance = 0) => p.map((v,i) => v+normal[i]*rimWidth+along[i]*advance);
    const sleeve = `M${xy(rim(shoulder,13))}Q${xy(rim(shoulder,6,-16))} ${xy(rim(shoulder,-13))}
      Q${xy(rim(lerp(shoulder,cuff,.5),-14))} ${xy(rim(cuff,-10))}
      Q${xy(rim(cuff,0,4))} ${xy(rim(cuff,10))}
      Q${xy(rim(lerp(shoulder,cuff,.55),13))} ${xy(rim(shoulder,13))}Z`;
    const cuffLine = `M${f(cuff[0] - (elbow[1]-shoulder[1]) * .12)} ${f(cuff[1] + (elbow[0]-shoulder[0]) * .12)}l${f((elbow[1]-shoulder[1])*.24)} ${f((shoulder[0]-elbow[0])*.24)}`;
    attributes(arm.edge, { d: edge });
    attributes(arm.skin, { d: edge });
    attributes(arm.sleeve, { d: sleeve, stroke: "#182724", "stroke-width": 2.5 });
    attributes(arm.seam, { d: cuffLine });
    const rotation = Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]) * 180 / Math.PI - 90;
    attributes(arm.hand, { transform: `translate(${xy(wrist)}) rotate(${f(angle ?? rotation)})` });
    attributes(arm.shape, { d: hands[mode] });
    return wrist;
  }

  function mount(host, name, view, seated) {
    host.innerHTML = draw(name, view, seated);
    const part = (key) => host.querySelector("[data-" + key + "]");
    function getArm(group) {
      const nodes = [...group.querySelectorAll("path, g")];
      const [edge, skin, sleeve, seam, hand, shape] = nodes;
      return { edge, skin, sleeve, seam, hand, shape };
    }
    return { host, name, view, seated, head: part("head"), mouth: part("mouth"),
      lips: part("lips"), teeth: part("teeth"), eyes: [...host.querySelectorAll("[data-eye]")],
      brows: [...host.querySelectorAll("[data-brow]")], pupils: [...host.querySelectorAll("[data-pupil]")],
      arms: [...host.querySelectorAll("[data-arm]")].map(getArm) };
  }

  function pose(rig, poseData) {
    const { x, y, s = 1, facing = 1, alpha = 1, tilt = 0, lean = 0, eyes = 1,
      mood = "rest", gaze = 0, lift = 0, near, far, hand = "loose", handAngle, voice } = poseData;
    const scale = s * cast[rig.name].height;
    attributes(rig.host, { transform: `translate(${f(x)} ${f(y)}) scale(${f(scale*facing)} ${f(scale)}) rotate(${f(lean)} 0 -5)`, opacity: f(alpha) });
    const quarter = rig.view === "quarter";
    const profile = rig.view === "profile";
    const farBase = profile ? [9,-282] : [40,-281];
    const nearBase = profile ? [-22,-282] : [quarter ? -37 : -42,-280];
    drawArm(rig.arms[0], farBase, far ?? [48,-170], 1, rig.name === "adult", "loose");
    const wrist = drawArm(rig.arms[1], nearBase, near ?? (rig.seated ? [-21,-163] : [-49,-162]), 1, rig.name === "adult", hand, handAngle);
    if (rig.head) {
      attributes(rig.head, { transform: `translate(0 ${f(-lift)}) rotate(${f(tilt)} 0 -324)` });
      for (const el of rig.eyes) {
        const { y: axis } = el.dataset;
        attributes(el, { transform: `translate(0 ${axis}) scale(1 ${f(eyes)}) translate(0 ${-axis})` });
      }
      for (const pupil of rig.pupils) attributes(pupil, { transform: `translate(${f(gaze)} ${mood === "hurt" ? 1 : 0})` });
      for (const [index, brow] of rig.brows.entries()) {
        const { x, y: yo, r } = Object.fromEntries(Object.entries(brow.dataset).filter(([k]) => k !== "brow").map(([k,v]) => [k, Number(v)]));
        const y = yo + (mood === "shock" ? -3 : 0);
        const first = mood === "firm" ? -2 : mood === "hurt" ? 3 : 0;
        const last = mood === "firm" ? 3 : mood === "hurt" ? -4 : -1;
        const flip = index === 0 ? 1 : -1;
        attributes(brow, { d: `M${x-r} ${y+first*flip}Q${x} ${y-5} ${x+r} ${y+last*flip}` });
      }
      const mouth = voice?.mouth ?? (mood === "hurt" || mood === "firm" ? mood : "rest");
      attributes(rig.lips, { d: forms[mouth], fill: voice ? "#713d3b" : "none", transform: `scale(1 ${voice ? .6 + voice.strength*.4 : 1})` });
      attributes(rig.teeth, { opacity: mouth === "wide" && voice?.strength > .75 ? ".8" : "0" });
    }
    return {
      x: x + scale * facing * wrist[0],
      y: y + scale * wrist[1],
    };
  }

  window.cinemaRig = { mount, pose, solve };
})();
