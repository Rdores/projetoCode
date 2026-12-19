import { writeFile } from 'node:fs/promises';
import { anchor } from './timing.mjs';

const RATE = 48000;
const TAU = 2 * Math.PI;
const sin = (t) => Math.sin(t * TAU);
const midi = (n) => 440 * 2 ** ((n - 69) / 12);
const clamp = (p) => Math.min(1, Math.max(0, p));
const filteredNoise = (t) =>
  sin(t * 1227) * sin(t * 937) + 0.52 * sin(t * 519) * sin(t * 1767);
const progression = [
  [42, 54, 61, 64, 69], [38, 50, 57, 64, 66],
  [45, 57, 61, 64, 71], [40, 52, 59, 61, 68]
].map((chord) => chord.map(midi));

function envelope(age, attack, sustain, release) {
  return clamp(age / attack) * clamp((sustain - age) / release);
}

function music(t, scene, side) {
  const local = t - scene.start;
  const part = Math.floor(t / 4.16);
  const chord = progression[part % 4];
  const shift = t - part * 4.16;
  const beat = t % 0.52;
  const slot = Math.floor(t / 0.52);
  const quiet = scene.id === 11 || scene.id === 12;
  const ending = scene.id === 13;
  const cut = scene.id === 4 &&
    local > scene.pauseAt - 1.02 && local < scene.pauseAt + 0.09 ? 0.045 : 1;
  const open = chord.reduce((sum, f, i) => {
    const pan = 1 + side * (i % 2 ? 0.36 : -0.26);
    const tone = sin(f * shift + 0.13 * sin(f * shift * 1.997)) * (i === 0 ? 0.033 : 0.0095);
    return sum + tone * pan;
  }, 0) * envelope(shift, 0.23, 4.16, 0.37);
  const tone = chord[(slot * 3 + Math.floor(slot / 7)) % 4 + 1];
  const note = (sin(tone * beat) + 0.27 * sin(tone * 2.02 * beat)) *
    envelope(beat, 0.022, 0.52, 0.13) * Math.exp(-beat * 7) * 0.022;
  const drum = !quiet && !ending && slot % 2 === 0
    ? 0.039 * sin(89 * beat - 66 * beat ** 2) * Math.exp(-beat * 27) * clamp(beat / 0.003)
    : 0;
  const breath = ending ? clamp((scene.duration - local - 0.32) / 1.61) : 1;
  return (open + note * (quiet ? 0.44 : 1) + drum) * cut * breath;
}

const sounds = {
  click: [0.13, (t) => (0.13 * sin(1080 * t) + 0.048 * filteredNoise(t)) * Math.exp(-t * 43)],
  sweep: [0.66, (t) => envelope(t, 0.30, 0.66, 0.24) * (0.043 * filteredNoise(t) +
    0.05 * sin(108 * t + 273 * t ** 2))],
  snap: [0.22, (t) => 0.12 * sin(218 * t - 112 * t ** 2) * Math.exp(-t * 19)],
  ring: [0.97, (t) => {
    const local = t % 0.24;
    return 0.104 * (sin(440 * t) + 0.51 * sin(593 * t)) * envelope(local, 0.008, 0.177, 0.036);
  }],
  brake: [0.34, (t) => envelope(t, 0.04, 0.34, 0.14) *
    (0.072 * sin(t * 654 - 477 * t ** 2 + 0.25 * sin(t * 86)) + 0.05 * filteredNoise(t))],
  bump: [0.29, (t) => (0.18 * sin(104 * t - 139 * t ** 2) + 0.032 * filteredNoise(t)) * Math.exp(-t * 22)],
  connect: [0.30, (t) => 0.076 * envelope(t, 0.018, 0.30, 0.15) *
    Math.exp(-t * 8) * sin(444 * t + 270 * t ** 2)]
};

function effectCues(scenes, newton) {
  const events = [];
  for (const scene of scenes) {
    const { id, start, duration: d } = scene;
    const a = (phrase, fallback) => anchor(scene, phrase, fallback);
    const line = (id) => scene.lines.find((line) => line.id === id)?.start;
    const add = (effect, time, volume = 1, pan = 0) =>
      events.push({ effect, time: start + Math.max(0, time), volume, pan });
    if (id === 1) {
      add('snap', newton[0].start, 0.72);
      add('snap', newton[1].start, 0.82);
      add('click', newton[1].end, 0.82, 0.45);
    } else if (id === 2) {
      add('click', a('essas animações', d * 0.40), 0.75);
      add('sweep', a('essas transições', d * 0.52) - 0.08, 0.70);
      add('sweep', a('os movimentos', d * 0.62) - 0.05, 0.74);
      add('click', a('até a edição', d * 0.86) - 0.22, 0.80, 0.50);
    } else if (id === 3) {
      for (const name of ['03b', '03c', '03d']) add('click', line(name) - 0.044, 0.78, 0.55);
      add('sweep', d - 0.55, 0.57);
    } else if (id === 4) {
      add('sweep', 0.92, 0.91);
      add('connect', 3.42, 0.86);
      scene.pauseAt = a('talvez esse', d * 0.71);
      add('ring', scene.pauseAt - 1.06, 1.34);
    } else if (id === 5) {
      add('sweep', a('as possibilidades', d * 0.17) - 0.24, 0.92);
      add('connect', a('mundos inteiros', d * 0.60), 0.90);
    } else if (id === 6) {
      add('sweep', line('06d') + 0.05, 0.72);
      add('brake', line('06f') - 0.53, 1.08, 0.53);
      add('bump', line('06f') - 0.25, 0.90, 0.30);
    } else if (id === 7) {
      add('sweep', 0.22, 0.70);
      add('bump', a('a maioria', d * 0.67) + 1.03, 0.80);
    } else if (id === 8) {
      add('connect', a('tirar esse peso', d * 0.12), 0.70);
      add('connect', a('pela internet', d * 0.56), 0.73, 0.26);
    } else if (id === 9) {
      add('click', a('mas vai muito', d * 0.34) - 0.03, 0.93);
      add('sweep', a('mas vai muito', d * 0.34) + 0.03, 0.76);
    } else if (id === 10) {
      add('click', a('definitivamente não', d * 0.43) - 0.91, 0.93);
      add('bump', a('definitivamente não', d * 0.43) - 0.78, 0.74);
      add('click', a('tentativa erro', d * 0.59), 0.66);
    } else if (id === 12) {
      add('connect', a('estúdio de bolso', d * 0.15), 0.82);
      add('snap', a('quarenta e sete reais', d * 0.57), 0.68);
    } else if (id === 13) {
      add('connect', 0.71, 0.69);
      add('sweep', a('ela nasce', d * 0.65), 0.61);
    }
  }
  return events.sort((a, b) => a.time - b.time);
}

function buffer(duration) {
  const frames = Math.round(duration * RATE);
  const samples = Buffer.alloc(44 + frames * 4);
  samples.write('RIFF', 0);
  samples.writeUInt32LE(samples.length - 8, 4);
  samples.write('WAVEfmt ', 8);
  samples.writeUInt32LE(16, 16);
  samples.writeUInt16LE(1, 20);
  samples.writeUInt16LE(2, 22);
  samples.writeUInt32LE(RATE, 24);
  samples.writeUInt32LE(4 * RATE, 28);
  samples.writeUInt16LE(4, 32);
  samples.writeUInt16LE(16, 34);
  samples.write('data', 36);
  samples.writeUInt32LE(frames * 4, 40);
  return { frames, samples };
}

export async function mixTracks({ scenes, duration, newton }, directory) {
  const events = effectCues(scenes, newton);
  const score = buffer(duration);
  const fx = buffer(duration);
  let section = 0;
  let first = 0;
  for (let i = 0; i < score.frames; i++) {
    const t = i / RATE;
    if (section + 1 < scenes.length && scenes[section + 1].start <= t) section++;
    while (events[first] && t >= events[first].time + sounds[events[first].effect][0]) first++;
    for (let channel = 0; channel < 2; channel++) {
      const side = channel * 2 - 1;
      let effects = 0;
      for (let j = first; j < events.length && events[j].time <= t; j++) {
        const e = events[j];
        const [limit, sound] = sounds[e.effect];
        const age = t - e.time;
        if (age < limit) effects += sound(age) * clamp(age / 0.003) * e.volume * (1 + side * e.pan);
      }
      const offset = 44 + i * 4 + channel * 2;
      score.samples.writeInt16LE(Math.round(music(t, scenes[section], side) * 32767), offset);
      fx.samples.writeInt16LE(Math.round(Math.max(-1, Math.min(1, effects)) * 32767), offset);
    }
  }
  await Promise.all([
    writeFile(new URL('trilha.wav', directory), score.samples),
    writeFile(new URL('efeitos.wav', directory), fx.samples)
  ]);
}
