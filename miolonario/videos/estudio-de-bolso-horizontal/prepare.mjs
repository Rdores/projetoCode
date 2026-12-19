import { access, copyFile, mkdir, writeFile } from 'node:fs/promises';

const runtime = new URL('./assets/runtime/vendor/', import.meta.url);
const audio = new URL('./assets/audio/', import.meta.url);
await Promise.all([mkdir(runtime, { recursive: true }), mkdir(audio, { recursive: true })]);
await copyFile(new URL('../../../node_modules/gsap/dist/gsap.min.js', import.meta.url),
  new URL('gsap.min.js', runtime));

for (const name of ['build/three.module.min.js', 'build/three.core.min.js', 'LICENSE']) {
  const file = name.split('/').at(-1);
  const destination = new URL(file, runtime);
  if (await access(destination).then(() => true, () => false)) continue;
  const local = new URL(`../worldstage-test/assets/runtime/${file}`, import.meta.url);
  const reused = await copyFile(local, destination).then(() => true, (error) => {
    if (error.code !== 'ENOENT') throw error;
    return false;
  });
  if (reused) continue;
  const response = await fetch(`https://cdn.jsdelivr.net/npm/three@0.184.0/${name}`);
  if (!response.ok) throw new Error(`Three.js ${name}: HTTP ${response.status}`);
  await writeFile(destination, new Uint8Array(await response.arrayBuffer()));
}

const sampleRate = 48000;
const tau = 2 * Math.PI;
const sin = (cycles) => Math.sin(tau * cycles);
const clamp = (x) => Math.max(0, Math.min(1, x));
const midi = (n) => 440 * 2 ** ((n - 69) / 12);

function hit(age, duration, attack, sound) {
  if (age < 0 || age >= duration) return 0;
  return sin(0.25 * clamp(age / attack)) * clamp((duration - age) / (duration * 0.24)) * sound(age);
}

const notes = [[0, 42], [0.25, 54], [0.54, 61], [0.79, 66], [1.19, 57], [1.43, 64], [1.61, 69],
  [3.18, 42], [3.62, 49], [3.83, 54], [4.05, 61], [4.20, 64], [4.40, 69]];

function score(t, side) {
  const breathe = 1 - 0.99 * clamp((t - 2.26) / 0.36) * (1 - clamp((t - 3.12) / 0.77));
  const bass = (sin(t * midi(30)) + 0.18 * sin(t * midi(42))) *
    0.11 * clamp(t / 0.08) * breathe * clamp((5 - t) / 0.40);
  const melody = notes.reduce((sum, [onset, note], index) => sum + hit(t - onset, 0.69, 0.012, (age) => {
    const f = midi(note);
    const pan = 1 + 0.24 * side * Math.cos(index * 1.6);
    return pan * Math.exp(-age * 5.2) *
      (0.075 * sin(f * age + 0.13 * sin(f * 2.01 * age)) + 0.016 * sin(f * 3.01 * age));
  }), 0);
  return (bass + melody) * clamp((5 - t) / 0.12);
}

function effects(t, side) {
  const texture = (age) => (sin(age * 1613) * sin(age * 2519) + 0.6 * sin(age * 331) * sin(age * 1093));
  const sweep = (age, duration, frequency, speed) => hit(age, duration, duration * 0.47, (a) =>
    (0.042 * texture(a + side * 0.003) + 0.058 * sin(frequency * a + speed * a * a)));
  const click = (age, frequency) => hit(age, 0.13, 0.0018, (a) =>
    Math.exp(-a * 44) * (0.15 * sin(frequency * a) + 0.043 * texture(a)));
  return sweep(t - 0.41, 0.42, 182, 779)
    + sweep(t - 1.10, 0.38, 540, -458)
    + click(t - 1.62, 1180) + click(t - 2.09, 870)
    + sweep(t - 2.13, 0.30, 490, -670)
    + hit(t - 2.86, 0.12, 0.007, (a) => 0.055 * sin(a * 1140) * Math.exp(-a * 28))
    + sweep(t - 3.23, 0.87, 43, 148)
    + hit(t - 4.14, 0.77, 0.014, (a) => 0.096 * sin(91 * a - 28 * a * a) * Math.exp(-a * 4.5))
    + click(t - 4.44 + side * 0.035, 1550) * 0.48
    + click(t - 4.60 - side * 0.023, 1830) * 0.36;
}

async function wav(name, signal) {
  const frames = 5 * sampleRate;
  const pcmSize = frames * 4;
  const buffer = Buffer.alloc(44 + pcmSize);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(buffer.length - 8, 4);
  buffer.write('WAVEfmt ', 8);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(2, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 4, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(pcmSize, 40);
  for (let i = 0; i < frames; i++) {
    for (let channel = 0; channel < 2; channel++) {
      buffer.writeInt16LE(Math.round(signal(i / sampleRate, 2 * channel - 1) * 32767), 44 + i * 4 + channel * 2);
    }
  }
  await writeFile(new URL(name, audio), buffer);
}

await Promise.all([wav('trilha.wav', score), wav('efeitos.wav', effects)]);
