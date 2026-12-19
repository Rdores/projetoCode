import { makeWorld } from './world.mjs';

const gsap = window.gsap;
const byId = (id) => document.getElementById(id);
const svg = 'http://www.w3.org/2000/svg';

function drawSelection() {
  const selection = byId('selection');
  const bounds = byId('locked-word').getBBox();
  const left = bounds.x - 12;
  const right = bounds.x + bounds.width + 12;
  const top = bounds.y + 2;
  const bottom = bounds.y + bounds.height - 3;
  const center = (left + right) / 2;
  const middle = (top + bottom) / 2;
  const draw = (tag, attributes) => {
    const element = document.createElementNS(svg, tag);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    selection.append(element);
  };
  const purple = '#5638cd';
  draw('path', {
    d: `M80 ${middle}H${left}M${right} ${middle}H1200M${center} 124V${top}M${center} ${bottom}V596`,
    fill: 'none', stroke: purple, 'stroke-opacity': 0.47, 'stroke-dasharray': '4 5'
  });
  draw('rect', { x: left, y: top, width: right - left, height: bottom - top,
    rx: 2, fill: 'none', stroke: purple, 'stroke-width': 1.6 });
  for (const [x, y] of [[left, top], [center, top], [right, top], [right, middle],
    [right, bottom], [center, bottom], [left, bottom], [left, middle]]) {
    draw('rect', { x: x - 4, y: y - 4, width: 8, height: 8, rx: 1,
      fill: 'white', stroke: purple, 'stroke-width': 1.6 });
  }
}

drawSelection();
const canvas = byId('world');
const renderWorld = makeWorld(canvas);
const shot = { x: -4.3, y: 2.55, z: 136, aim: 0.04, turn: -0.54, time: 0 };
const tl = gsap.timeline({ paused: true, onUpdate: () => {
  shot.time = tl.time();
  if (shot.time >= 3) renderWorld(shot);
} });

tl.fromTo('#orbital', { svgOrigin: '640 358', rotation: -7, scale: 0.97 },
  { rotation: 8, scale: 1.03, duration: 0.9, ease: 'sine.inOut' }, 0)
  .to('#orbital', { rotation: 0, scale: 1, duration: 0.62, ease: 'power2.out' }, 0.9)
  .to('#paper', { attr: { fill: '#d8c7ef' }, duration: 0.47, ease: 'sine.inOut' }, 0.36)
  .to('#chrome-mask', { attr: { width: 1280 }, duration: 0.40, ease: 'power2.inOut' }, 0.41)
  .to('#ink-mask', { attr: { x: 1280 }, duration: 0.40, ease: 'power2.inOut' }, 0.41)
  .to('#paper', { attr: { fill: '#efeaff' }, duration: 0.42, ease: 'sine.inOut' }, 1.08)
  .to('#lock-mask', { attr: { x: 0 }, duration: 0.38, ease: 'power2.inOut' }, 1.10)
  .to('#chrome-remaining', { attr: { width: 0 }, duration: 0.38, ease: 'power2.inOut' }, 1.10)
  .fromTo('#pointer', { x: 1235, y: 551, autoAlpha: 0 },
    { x: 1020, y: 356, autoAlpha: 1, duration: 0.30, ease: 'power3.out' }, 1.32)
  .fromTo('#selection', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.105 }, 1.62)
  .fromTo('#tool', { x: 1054, y: 453, autoAlpha: 0 },
    { y: 434, autoAlpha: 1, duration: 0.16, ease: 'power2.out' }, 1.68)
  .to('#pointer', { x: 1081, y: 456, duration: 0.24, ease: 'power2.inOut' }, 1.83)
  .set('#tool rect', { attr: { fill: '#e6dcff' } }, 2.045)
  .set('#tool rect', { attr: { fill: '#c9b7ff' } }, 2.09)
  .fromTo('#click-ring', { x: 1081, y: 456, scale: 0.35, autoAlpha: 1 },
    { scale: 2.0, autoAlpha: 0, duration: 0.26, ease: 'power2.out' }, 2.09)
  .to('#type-art', { svgOrigin: '1081 456', scaleX: 0.012, scaleY: 0.06, duration: 0.29,
    ease: 'power3.inOut' }, 2.09)
  .to('#type-art', { autoAlpha: 0, duration: 0.075 }, 2.32)
  .to('#pointer', { x: 1153, y: 519, autoAlpha: 0, duration: 0.26, ease: 'power2.in' }, 2.33)
  .to('#tool', { y: 447, autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, 2.36)
  .to('#interface', { autoAlpha: 0, duration: 0.35, ease: 'sine.inOut' }, 2.33)
  .to('#paper', { attr: { fill: '#ffffff' }, duration: 0.43, ease: 'sine.inOut' }, 2.29)
  .fromTo('#seed', { scale: 0, svgOrigin: '640 360', autoAlpha: 0 },
    { scale: 1, autoAlpha: 1, duration: 0.105, ease: 'power2.out' }, 2.82)
  .to('#seed', { scaleY: 2.8, autoAlpha: 0, duration: 0.21, ease: 'sine.inOut' }, 3.21)
  .fromTo(canvas, { opacity: 0 }, { opacity: 1, duration: 0.23, ease: 'sine.inOut' }, 3.02)
  .to(shot, { x: -0.55, y: 1.85, z: 24, duration: 0.79, ease: 'power2.inOut' }, 3.02)
  .to(shot, { x: 0.90, y: 1.08, z: 11.65, aim: -0.18, turn: -0.23,
    duration: 0.59, ease: 'power2.out' }, 3.81)
  .to(shot, { x: 1.75, y: 0.95, z: 11.32, turn: -0.31, duration: 0.60, ease: 'sine.out' }, 4.4);

renderWorld(shot);
window.__timelines = window.__timelines || {};
window.__timelines['estudio-de-bolso'] = tl;
