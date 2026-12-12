window.mountOpeningScene = (id, start, duration) => {
  const { crossing, shareFrom, shareTo } = JSON.parse(document.querySelector('#shot-geometry').textContent);
  const scope = `[data-opening-shot="${id}"]`;
  const tl = gsap.timeline({ paused: true });
  const div = (scope, selector) => `${scope} ${selector}`;
  const node = (scope, selector) => {
    const target = document.querySelector(div(scope, selector));
    if (!target) throw new Error(`Abertura V2: não encontrei ${scope} ${selector}`);
    return target;
  };
  const detail = (scope, name) => node(scope, `[data-detail="${name}"]`);
  const rig = (tag) => `[data-part="${tag}"]`;
  const joint = (tag, name) => node(rig(tag), `[data-part="${name}"]`);
  const details = (scope, name) => [...document.querySelectorAll(div(scope, `[data-detail="${name}"]`))];
  const features = (tag, name) => details(rig(tag), name);
  const write = (el, transform) => el.setAttribute('transform', transform);
  const xy = (x = 0, y = 0) => `translate(${x} ${y})`;
  const zoom = (x, y, scale) => `${xy(x, y)} scale(${scale})`;
  const rotation = (angle, x = 0, y = 0) => `rotate(${angle} ${x} ${y})`;
  function transform(el, from, to, at, duration, ease = 'sine.inOut') {
    tl.fromTo(
      el,
      { attr: { transform: from } },
      { attr: { transform: to }, duration, ease, immediateRender: false },
      at
    );
  }
  function turn(tag, name, from, to, at, duration, ease) {
    const el = joint(tag, name);
    const [x, y] = el.dataset.pivot.split(' ').map(Number);
    transform(el, rotation(from, x, y), rotation(to, x, y), at, duration, ease);
  }
  function look(tag, from, to, at, duration) {
    for (const pupil of features(tag, 'pupil')) transform(pupil, xy(...from), xy(...to), at, duration);
  }
  function blink(tag, at) {
    const lids = features(tag, 'lid');
    tl.to(lids, { opacity: 1, duration: 0.048, ease: 'power2.in' }, at).to(
      lids,
      { opacity: 0, duration: 0.08, ease: 'sine.out' },
      at + 0.048
    );
  }
  function reaction(tag, at, lift, open) {
    const brow = node(rig(tag), '[data-brow="right"]');
    transform(brow, xy(), xy(0, -lift), at, 0.23, 'back.out(1.25)');
    if (open) {
      tl.to(features(tag, 'smile'), { opacity: 0, duration: 0.09 }, at + 0.07).to(
        features(tag, 'surprise'),
        { opacity: 1, duration: 0.15 },
        at + 0.07
      );
    }
  }
  function sway(scope, start, duration) {
    details(scope, 'crown').forEach((crown, index) => {
      const angle = index % 2 === 0 ? 1.45 : -1.7;
      transform(crown, rotation(0), rotation(angle), start, duration * 0.45);
      transform(crown, rotation(angle), rotation(-angle * 0.72), start + duration * 0.45, duration * 0.55);
    });
  }

  function sharing() {
    const camera = detail(scope, 'camera');
    transform(camera, zoom(0, 0, 1), zoom(-4.32, -7.68, 1.012), 0, 0.6, 'power1.out');
    transform(camera, zoom(-4.32, -7.68, 1.012), zoom(-8.64, -15.36, 1.024), 0.6, 3.75);
    sway(scope, 0, 4.66);
    turn('vera', 'head', 0, -4, 0.64, 0.43);
    look('vera', [0, 0], [-0.6, -2.6], 0.6, 0.36);
    turn('rui', 'head', 0, -5, 0.76, 0.41);
    turn('bia', 'head', 0, -6, 0.88, 0.45);
    look('rui', [0, 0], [-1.8, -2.3], 0.7, 0.39);
    look('bia', [0, 0], [-1.6, -2.2], 0.82, 0.38);
    blink('bia', 1.42);
    blink('vera', 1.53);

    shareFrom.forEach(([x, y], i) => {
      const [endX, endY] = shareTo[i];
      const coin = detail(scope, `coin-${i}`);
      const time = 1.8 + (i % 4) * 0.084 + (i > 9 ? 0.12 : 0);
      const duration = 3.42 - time + (i % 3) * 0.03;
      const xDistance = endX - x;
      const yDistance = endY - y;
      const lift = Math.min(95, 24 + Math.abs(xDistance) * 0.16);
      // Each flight has one spatial curve. Y reaches zero arc height at both endpoints.
      const ease = gsap.parseEase('power2.inOut');
      const flight = {
        set progress(t) {
          write(coin, xy(xDistance * t, yDistance * t - lift * 4 * t * (1 - t)));
        },
        get progress() {
          return 0;
        },
      };
      tl.to(flight, { progress: 1, duration, ease }, time);
    });
    look('vera', [-0.6, -2.6], [2, -2.2], 2.12, 0.52);
    look('rui', [-1.8, -2.3], [1.5, -2.3], 2.22, 0.61);
    look('bia', [-1.6, -2.2], [-2.7, -1.9], 2.28, 0.49);
    look('vera', [2, -2.2], [-0.4, -2.5], 3.16, 0.33);
    look('rui', [1.5, -2.3], [-0.5, -2.5], 3.18, 0.31);
    look('bia', [-2.7, -1.9], [-0.8, -2.4], 3.24, 0.29);
    reaction('vera', 3.5, 6, true);
    reaction('rui', 3.55, 4, true);
    reaction('bia', 3.64, 3.5, true);
    turn('rui', 'upper', 0, 13, 3.58, 0.39, 'back.out(1.2)');
    turn('rui', 'rearUpper', 0, -9, 3.63, 0.38, 'back.out(1.2)');
    turn('rui', 'fore', 0, 7, 3.69, 0.29);
    turn('rui', 'rearFore', 0, -4, 3.73, 0.29);
    const glints = detail(scope, 'equal-glints');
    gsap.set(glints, { opacity: 0 });
    tl.to(glints, { opacity: 1, duration: 0.11 }, 3.44).to(glints, { opacity: 0, duration: 0.38 }, 3.61);
  }

  function wipeCoin() {
    const wipe = node(scope, '[data-turn-coin]');
    transform(wipe, zoom(0, 0, 1.024), zoom(-83, 37, 40), 4.44, 0.2267, 'power4.in');
    transform(wipe, zoom(-83, 37, 40), zoom(58, -32, 0.8), 4.68, 0.32, 'power3.out');
    tl.to(wipe, { opacity: 0, duration: 0.17, ease: 'power1.in' }, 4.84);
  }

  function walletCloseup() {
    const flap = detail(scope, 'wallet-flap');
    write(flap, 'translate(0 126) scale(1 .4)');
    transform(flap, 'translate(0 126) scale(1 .4)', 'translate(0 0) scale(1 1)', 4.98, 0.33, 'back.out(1.4)');
    const symbols = detail(scope, 'symbols');
    gsap.set(symbols, { opacity: 0 });
    transform(symbols, zoom(-50, 164, 0.18), zoom(0, 0, 1), 5.44, 0.62, 'elastic.out(1,.63)');
    tl.to(symbols, { opacity: 1, duration: 0.14 }, 5.44);
    turn('close-rui', 'head', 0, 8, 4.78, 0.34);
    look('close-rui', [0, 0], [-0.6, 2.7], 4.78, 0.24);
    blink('close-rui', 5.23);
    look('close-rui', [-0.6, 2.7], [2.4, -1.8], 5.52, 0.34);
    look('close-rui', [2.4, -1.8], [-1.5, 0], 6.48, 0.27);
    turn('close-rui', 'head', 8, -3, 6.48, 0.35, 'power2.out');
    reaction('close-rui', 6.54, 5, false);
  }

  function poverty() {
    const home = detail(scope, 'home-camera');
    transform(home, zoom(-19.8, -35.2, 1.055), zoom(0, 0, 1), 7.06, 0.66, 'power2.out');
    sway(scope, 7.06, 2.94);
    const homeCoin = detail(scope, 'home-coin');
    transform(homeCoin, xy(0, 21), xy(0, -9), 7.22, 0.64, 'power2.out');
    transform(homeCoin, xy(0, -9), xy(0, 5), 7.86, 0.63);
    transform(homeCoin, xy(0, 5), xy(), 8.49, 0.62);
    look('family-rui', [0, 0], [2.5, -1.7], 7.82, 0.33);
    look('family-bia', [0, 0], [-2.8, -1.4], 7.92, 0.37);
    turn('family-rui', 'head', 0, 8, 7.79, 0.43);
    turn('family-bia', 'head', 0, -7, 7.92, 0.39);
    blink('family-bia', 8.36);
    reaction('family-rui', 8.54, 4.5, true);
    reaction('family-bia', 8.71, 5, true);
    look('family-rui', [2.5, -1.7], [1.2, -2.5], 9.04, 0.31);
    look('family-bia', [-2.8, -1.4], [-2.5, -2.5], 9.1, 0.34);
    const question = detail(scope, 'home-question');
    gsap.set(question, { opacity: 0 });
    transform(question, zoom(0, 32, 0.46), zoom(0, 0, 1), 8.91, 0.55, 'back.out(1.5)');
    tl.to(question, { opacity: 1, duration: 0.25 }, 8.91);

    const walker = node(scope, rig('walker'));
    const contact = detail(scope, 'walker-contact');
    const travel = crossing.end - crossing.x;
    const smooth = (t) => t * t * (3 - 2 * t);
    const limit = (t) => Math.max(0, Math.min(1, t));
    const radians = 180 / Math.PI;
    const readPivot = (element) => element.dataset.pivot.split(' ').map(Number);
    const legs = [
      {
        side: 'L',
        ankle: [74, 380],
        bend: -1,
        steps: [
          [1, 0, 0.5],
          [3, 0.5, 1],
        ],
      },
      {
        side: 'R',
        ankle: [130, 380],
        bend: 1,
        steps: [
          [0, 0, 0.28],
          [2, 0.28, 0.93],
        ],
      },
    ].map((leg) => {
      const thigh = joint('walker', `thigh${leg.side}`);
      const shin = joint('walker', `shin${leg.side}`);
      const shoe = shin.querySelector('[data-detail="shoe"]');
      const [hx, hy] = readPivot(thigh);
      const [kx, ky] = readPivot(shin);
      const [ax, ay] = leg.ankle;
      return {
        ...leg,
        thigh,
        shin,
        shoe,
        hx,
        hy,
        kx,
        ky,
        ax,
        ay,
        upperLength: Math.hypot(kx - hx, ky - hy),
        lowerLength: Math.hypot(ax - kx, ay - ky),
        upperRest: Math.atan2(ky - hy, kx - hx),
        lowerRest: Math.atan2(ay - ky, ax - kx),
      };
    });
    const arms = [joint('walker', 'upper'), joint('walker', 'rearUpper')];
    const armPivots = arms.map(readPivot);
    const gait = {
      get phase() {
        return 0;
      },
      set phase(value) {
        const stride = value * 4;
        const walked = travel * value;
        const feet = legs.map((leg) => {
          const [start, from, to] = stride < leg.steps[1][0] ? leg.steps[0] : leg.steps[1];
          const t = limit(stride - start);
          const distance = travel * (from + (to - from) * smooth(t));
          return {
            x: leg.ax + (distance - walked) / crossing.scale,
            y: leg.ay - 19 * Math.sin(Math.PI * t) ** 1.5,
          };
        });
        // Lower the hips only enough to keep both ankle targets in the rig's reach.
        // X is constant in street coordinates throughout each planted phase.
        const reach = feet.map(({ x, y }, i) => {
          const { hx, hy, upperLength, lowerLength } = legs[i];
          return y - hy - Math.sqrt((upperLength + lowerLength) ** 2 - (x - hx) ** 2);
        });
        const envelope = Math.min(1, stride * 4, (4 - stride) * 4);
        const body = Math.max(0, ...reach) + envelope * (3 + 1.6 * Math.cos(stride * 2 * Math.PI));
        write(walker, xy(walked / crossing.scale, body));
        write(contact, xy(walked / crossing.scale, 0));
        legs.forEach((leg, i) => {
          const { hx, hy, kx, ky, ax, ay, bend, upperLength, lowerLength, upperRest, lowerRest } = leg;
          const dx = feet[i].x - hx;
          const dy = feet[i].y - body - hy;
          const distance = Math.hypot(dx, dy);
          const cosine = (upperLength ** 2 + distance ** 2 - lowerLength ** 2) / (2 * upperLength * distance);
          const upper = Math.atan2(dy, dx) + bend * Math.acos(Math.max(-1, Math.min(1, cosine)));
          const lower = Math.atan2(dy - upperLength * Math.sin(upper), dx - upperLength * Math.cos(upper));
          const thighAngle = (upper - upperRest) * radians;
          const ankleAngle = (lower - lowerRest) * radians;
          write(leg.thigh, rotation(thighAngle, hx, hy));
          write(leg.shin, rotation(ankleAngle - thighAngle, kx, ky));
          write(leg.shoe, rotation(-ankleAngle, ax, ay));
        });
        arms.forEach((arm, i) =>
          write(arm, rotation((i ? -1 : 1) * 17 * envelope * Math.sin(stride * Math.PI), ...armPivots[i]))
        );
      },
    };
    tl.to(gait, { phase: 1, duration: 1.56, ease: 'none' }, 7.9);
    look('walker', [0, 0], [2, -0.3], 7.71, 0.26);
    turn('walker', 'head', 0, 5, 7.73, 0.41);
  }

  const choreography = { rua: sharing, carteira: walletCloseup, casa: poverty, virada: wipeCoin };
  choreography[id]();
  // The original narration and the choreography share absolute cue times.
  // HyperFrames seeks each shot in local time after mounting it.
  tl.shiftChildren(-start, false);
  tl.set({}, {}, duration);
  window.__timelines = window.__timelines || {};
  window.__timelines[id] = tl;
};
