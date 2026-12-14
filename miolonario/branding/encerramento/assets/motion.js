(() => {
  const registry = window.__timelines ||= {};
  const find = (node, name) => Array.from(node.querySelectorAll('[data-part]'))
    .filter((part) => part.dataset.part === name);
  const targetsFor = (scope, names) => names.split('/')
    .reduce((parents, name) => parents.flatMap((parent) => find(parent, name)), [scope]);
  const standard = { ease: 'power2.out' };

  function artist(tl, scope, names, at, rotation, duration) {
    const target = targetsFor(scope, names)[0];
    tl.to(target, { rotation, svgOrigin: target.dataset.pivot, duration, ease: 'sine.inOut' }, at);
  }

  function blink(tl, figure, at) {
    tl.set(figure.querySelectorAll('[data-eye]'), { opacity: 0 }, at);
    tl.set(figure.querySelectorAll('[data-lid]'), { opacity: 1 }, at);
    tl.set(figure.querySelectorAll('[data-eye]'), { opacity: 1 }, at + .10);
    tl.set(figure.querySelectorAll('[data-lid]'), { opacity: 0 }, at + .10);
  }

  function speak(tl, professor, cues) {
    const parts = (name) => find(professor, name)[0];
    for (const [name, origin, degrees, start, duration] of [
      ['head', '256 340', -4.5, .48, .56],
      ['upperArmL', '162 400', 24, .88, .42],
      ['forearmL', '130 482', 26, 1.02, .42],
      ['upperArmR', '350 400', -16, 1.96, .47],
      ['forearmR', '382 482', -27, 2.09, .41],
    ]) {
      tl.to(parts(name), { rotation: degrees, svgOrigin: origin, duration, ease: 'sine.inOut' }, start);
      tl.to(parts(name), { rotation: 0, duration: .59, ease: 'sine.inOut' }, start + duration + .29);
    }
    for (const time of [.41, 2.48, 3.72]) {
      tl.set(parts('prof-lids'), { opacity: 1 }, time);
      tl.set(parts('prof-lids'), { opacity: 0 }, time + .09);
    }
    const shapes = ['rest', 'open', 'wide', 'round'];
    for (const [time, shape] of cues) {
      for (const name of shapes) tl.set(parts(name), { opacity: Number(name === shape) }, time);
    }
  }

  const ops = {
    from: (tl, targets, at, vars) => tl.from(targets, { ...standard, ...vars }, at),
    to: (tl, targets, at, vars) => tl.to(targets, vars, at),
    in: (tl, targets, at, duration, y = 0, stagger = 0) =>
      tl.from(targets, { opacity: 0, y, duration, stagger, ...standard }, at),
    out: (tl, targets, at, duration) => tl.to(targets, { opacity: 0, duration }, at),
    // Adapted from the directional-wipe idea: a single edge; no RGB, blur or WebGL layer.
    reveal: (tl, targets, at, duration) => tl.fromTo(targets,
      { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration, ...standard }, at),
    draw: (tl, targets, at, duration) => {
      const drawing = targets[0].querySelector('[data-draw]');
      const length = drawing.getTotalLength() + Number(drawing.getAttribute('stroke-width'));
      tl.fromTo(drawing, { strokeDasharray: length, strokeDashoffset: length },
        { strokeDashoffset: 0, duration, ...standard }, at);
    },
    count: (tl, targets, at, value, duration) => {
      const number = targets[0].querySelector('[data-count]');
      const progress = { value: 0 };
      const paint = () => { number.textContent = `${Math.round(progress.value)}${number.dataset.suffix}`; };
      tl.fromTo(progress, { value: 0 }, {
        value, duration, ease: 'sine.inOut', onUpdate: paint, onStart: paint,
      }, at);
    },
    shake: (tl, targets, at) => {
      tl.to(targets, { rotation: 5, svgOrigin: targets[0].dataset.pivot, duration: .17 }, at);
      tl.to(targets, { rotation: -5, duration: .22 }, at + .17);
      tl.to(targets, { rotation: 0, duration: .30 }, at + .39);
    },
  };

  window.mountMiolonarioScene = (id, moves, duration, mouthCues = []) => {
    const scope = Array.from(document.querySelectorAll('[data-scene-svg]'))
      .find((scene) => scene.dataset.sceneSvg === id);
    const tl = gsap.timeline({ paused: true });
    for (const [kind, name, at, ...args] of moves) {
      if (kind === 'pose') artist(tl, scope, name, at, ...args);
      else if (kind === 'blink') blink(tl, find(scope, name)[0], at);
      else if (kind === 'professor') speak(tl, find(scope, name)[0], mouthCues);
      else ops[kind](tl, targetsFor(scope, name), at, ...args);
    }
    tl.set({}, {}, duration);
    registry[id] = tl;
  };

  window.mountMiolonarioCaptions = (duration) => {
    const tl = gsap.timeline({ paused: true });
    document.querySelectorAll('.caption-copy .spoken').forEach((word) => {
      const [start, end] = [Number(word.dataset.on), Number(word.dataset.off)];
      tl.set(word, { color: '#f8c760', scale: 1.07 }, start);
      tl.set(word, { color: '#fff2d5', scale: 1 }, end);
    });
    tl.set({}, {}, duration);
    registry.legendas = tl;
  };
})();
