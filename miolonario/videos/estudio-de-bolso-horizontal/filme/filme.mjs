import { clamp, mix } from './art.mjs';
import { anchor } from './timing.mjs';
import { proof, editorial, voicePanel, oldPhone, possibilities } from './early.mjs';
import { actor, street } from './actor.mjs';
import { overloaded, offload, agents } from './middle.mjs';
import { magic, candid, pocket, closing } from './last.mjs';
import { makeWorld } from './world.mjs';

const montage = JSON.parse(document.querySelector('#montagem').textContent);
const canvas = document.querySelector('#visual');
const c = canvas.getContext('2d');
const worldCanvas = document.querySelector('#nokia-3d');
const world = makeWorld(worldCanvas);
const poster = document.querySelector('#newton-congelado');
await poster.decode();
const media = { newton: montage.newton, poster };
const artists = [proof, editorial, voicePanel, oldPhone, possibilities, street, overloaded,
  offload, agents, magic, candid, pocket, closing];

const cuts = montage.scenes.map((scene) => {
  const cache = new Map();
  const cue = (phrase, fallback) => {
    if (!cache.has(phrase)) cache.set(phrase, anchor(scene, phrase, fallback));
    return cache.get(phrase);
  };
  const turn = (id) => scene.lines.find((line) => line.id === id);
  const speaker = (t) => scene.lines.find((line) => t >= line.start && t < line.end);
  const voice = (t) => {
    const line = speaker(t);
    if (!line) return 0;
    const data = line.jaw ?? line.level;
    const p = (t - line.start) * (line.jaw ? 120 : 30);
    const i = Math.floor(p);
    return mix(data?.[i] ?? 0, data?.[i + 1] ?? 0, p - i);
  };
  return { ...scene, d: scene.duration, cue, turn, speaker, voice, media, actor, world };
});

function paint(seconds) {
  const scene = cuts.find((entry) => seconds < entry.start + entry.duration) ?? cuts.at(-1);
  const t = clamp((seconds - scene.start) / scene.duration) * scene.duration;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = 1;
  c.clearRect(0, 0, canvas.width, canvas.height);
  worldCanvas.style.opacity = scene.id === 4 ? '1' : '0';
  artists[scene.id - 1](c, { ...scene, t });
}

const playhead = { time: 0 };
const tl = window.gsap.timeline({ paused: true });
tl.to(playhead, { time: montage.duration, duration: montage.duration, ease: 'none',
  onUpdate: () => paint(playhead.time) });
paint(0);
window.__timelines ||= {};
window.__timelines['estudio-de-bolso-filme'] = tl;
