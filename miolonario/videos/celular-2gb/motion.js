/* global gsap */
const c = window.cues;
const root = document.getElementById('celular-2gb');
const length = Number(root.dataset.duration);
const tl = gsap.timeline({ paused: true });
const $ = selector => [...root.querySelectorAll(selector)];
const remainder = { t: 0 };
tl.to(remainder, { t: 1, duration: length, ease: 'none' }, 0);
for (const shot of $('.shot')) {
  const start = Number(shot.dataset.shotIn);
  const end = Number(shot.dataset.shotOut);
  if (start > 0) tl.set(shot, { visibility: 'hidden' }, 0);
  tl.set(shot, { visibility: 'visible' }, start);
  tl.set(shot, { visibility: 'hidden' }, end);
}

// Edge of the screen stays the visual anchor across the opening cut.
tl.fromTo('#abertura .projection', { scale: 1.11, y: 15 },
  { scale: 1.01, y: 0, duration: c.reveal, ease: 'power1.in' }, 0);
tl.fromTo('#bancada .phone-rig', { scale: 1.62, x: 2, y: -65, rotationY: -2, rotationZ: 1 },
  { scale: 1, x: 0, y: -12, rotationY: -14, rotationX: 7, rotationZ: -10, duration: .94, ease: 'power3.out' }, c.reveal);
tl.to('#bancada .phone-rig', { y: -18, rotationY: -9, duration: c.gallery - c.reveal - .94, ease: 'sine.inOut' }, c.reveal + .94);
tl.fromTo('#bancada .tag', { opacity: 0 }, { opacity: 1, duration: .34 }, c.reveal + .38);

tl.fromTo('#galeria-1 .phone-rig', { rotationY: -9, rotationX: 7, rotationZ: -10, y: -18 },
  { rotationY: 11, rotationX: 2, rotationZ: -3, y: -27, duration: c.gallery2 - c.gallery, ease: 'power1.inOut' }, c.gallery);
tl.fromTo('#galeria-2 .phone-rig', { rotationY: 11, rotationX: 2, rotationZ: -3, y: -27 },
  { rotationY: 23, rotationX: 6, rotationZ: 10, x: 96, y: -8, duration: c.hardware - c.gallery2, ease: 'power2.inOut' }, c.gallery2);
tl.fromTo('#hardware .phone-rig', { rotationY: 23, rotationX: 6, rotationZ: 10, x: 96, y: -8 },
  { rotationY: 38, rotationX: 9, rotationZ: 15, x: 148, y: -9, duration: .94, ease: 'power2.out' }, c.hardware);
tl.to('#hardware .phone-rig', { rotationY: 31, x: 132, duration: c.prompt - c.hardware - .94, ease: 'sine.inOut' }, c.hardware + .94);
tl.fromTo('#hardware .hardware-copy', { x: -21, opacity: 0 }, { x: 0, opacity: 1, duration: .45, ease: 'power3.out' }, c.ram - .14);
tl.fromTo('#hardware .custo', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: .44 }, c.free - .13);

tl.set('#objecao .phone-rig', { x: 132, y: -9, rotationY: 31, rotationX: 9, rotationZ: 15 }, c.prompt);
tl.fromTo('#objecao .paper', { x: -580, y: 76, rotationZ: -18 },
  { x: 0, y: 0, rotationZ: -7, duration: .45, ease: 'power4.out' }, c.firstPrompt - .17);
tl.to('#objecao .paper', { x: 650, y: -205, rotationZ: 13, duration: .46, ease: 'power3.in' }, c.peel - .46);

// Parallax Device Dive, adapted: only the front layer moves at camera speed;
// the two production layers retain their own depth and settle independently.
const spread = [
  { x: 78, y: 133, scale: .96, rotationZ: 10, rotationY: -18 },
  { x: 30, y: 48, scale: .97, rotationZ: 4, rotationY: -11 },
  { x: -22, y: -46, scale: .98, rotationZ: -6, rotationY: -5 },
];
$('.layer').forEach((layer, i) => {
  tl.fromTo(layer, { x: 35, y: 20, scale: .66, rotationZ: 1 },
    { ...spread[i], duration: .76 + i * .13, ease: 'power3.out' }, c.peel);
});
tl.to('#camadas .layer.final', { x: 7, y: 28, scale: 1.34, duration: .68, ease: 'power3.in' }, c.method - .68);
tl.fromTo('#metodo .phone-rig', { scale: .93, rotationY: -7, rotationZ: -5 },
  { scale: 1.79, rotationY: 0, rotationZ: 0, y: 30, opacity: .21, duration: .85, ease: 'power2.inOut' }, c.method);
tl.fromTo('#metodo .flow-line', { scaleY: 0 }, { scaleY: 1, duration: 2.34, ease: 'power1.inOut' }, c.method + .40);
$('.node').forEach((node, i) => {
  const time = c.method + .46 + i * .53;
  tl.fromTo(node, { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: .38, ease: 'power3.out' }, time);
  tl.set(node, { className: 'node flow-light' }, time + .21);
});

tl.fromTo('#edicao .editor', { scale: .89, y: 27 }, { scale: 1, y: 0, duration: .42, ease: 'power3.out' }, c.edit);
tl.fromTo('.code-line', { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: .27, stagger: .07 }, c.edit + .09);
// Before After Wipe: both the clip and the handle consume the same split.
tl.fromTo('.splice', { '--split': '0%' }, { '--split': '62%', duration: .85, ease: 'power3.inOut' }, c.compare + .12);
tl.to('.splice', { '--split': '100%', duration: .64, ease: 'power2.in' }, c.payoff - .64);
tl.fromTo('.split-line, .version.v2', { opacity: 0 }, { opacity: 1, duration: .23 }, c.compare + .16);
tl.to('.split-line, .version.v1', { opacity: 0, duration: .22 }, c.payoff - .26);
tl.fromTo('#payoff .projection', { scale: .92, y: 16 }, { scale: 1.09, y: -6, duration: .82, ease: 'power2.out' }, c.payoff);

tl.set('#respiro .phone-rig', { scale: .86, x: -37, y: 3, rotationZ: -14, rotationX: 26, rotationY: -28 }, c.quiet);
tl.fromTo('#respiro .flicker-cover', { opacity: .11 }, { opacity: .57, duration: 1.42, ease: 'sine.out' }, c.quiet);
tl.to('#respiro .phone-rig', { scale: .82, y: 23, duration: c.belief - c.quiet, ease: 'sine.inOut' }, c.quiet);

tl.fromTo('#volta-1 .projection', { scale: .82, rotationZ: -5, x: -34, y: 30 },
  { scale: 1.04, rotationZ: 0, x: 0, y: 0, duration: .95, ease: 'power3.out' }, c.belief);
tl.fromTo('#volta-2 .projection', { scale: 1.04, y: 0 }, { scale: 1.16, y: -17, duration: 1.85, ease: 'sine.out' }, c.belief2);

tl.set('#pedido .phone-rig', { x: 214, y: 25, rotationZ: 19, rotationY: -24, opacity: .38 }, c.appeal);
tl.fromTo('#pedido .sign', { y: 7, opacity: 0 }, { y: 0, opacity: 1, duration: .48 }, c.appeal + .17);
tl.fromTo('#pedido h1 span', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .33, stagger: .08, ease: 'power3.out' }, c.follow - .10);
tl.fromTo('#pedido .underline', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .36, ease: 'power2.out' }, c.follow + .09);

tl.fromTo('#retomada .projection', { scale: 1.07, y: 19 }, { scale: 1, y: 0, duration: 1.12, ease: 'power2.out' }, c.resume);
tl.fromTo('.end-frame', { scale: 1.14, y: -20 }, { scale: 1, y: 0, duration: .91, ease: 'power3.out' }, c.end);
tl.fromTo('.guides', { opacity: 0 }, { opacity: 1, duration: .43, ease: 'power1.out' }, c.end + .24);

for (const group of $('.caption')) {
  const start = Number(group.dataset.captionStart);
  const end = Number(group.dataset.captionEnd);
  tl.set(group, { visibility: 'hidden' }, 0);
  tl.set(group, { visibility: 'visible' }, start);
  tl.set(group, { visibility: 'hidden' }, end);
  for (const word of group.querySelectorAll('span')) {
    const first = Number(word.dataset.in);
    const last = Math.min(end, Number(word.dataset.out));
    const attack = Math.min(.065, Math.max(.02, (last - first) / 3));
    tl.to(word, { color: '#a6e8d5', scale: 1.1, duration: attack, ease: 'power2.out' }, first);
    tl.to(word, { color: '#fff8eb', scale: 1, duration: attack, ease: 'power1.in' }, Math.max(first + attack, last - attack));
  }
}

window.__timelines ??= {};
window.__timelines['celular-2gb'] = tl;
