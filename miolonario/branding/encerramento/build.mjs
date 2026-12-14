import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { classroom } from '../../videos/001-riqueza-mundial/src/classroom.mjs';
import { part, text } from '../../videos/001-riqueza-mundial/src/art.mjs';

const original = new URL('../../videos/001-riqueza-mundial/', import.meta.url);
const here = new URL('./', import.meta.url);
const assetPaths = [
  'assets/vendor/gsap.min.js', 'assets/motion.js',
  'assets/fonts/space-grotesk.woff2', 'assets/fonts/SpaceGrotesk-OFL.txt',
  'assets/sfx/whoosh.wav', 'assets/sfx/giz.wav', 'audio/encerramento.wav',
];
for (const path of assetPaths) {
  const target = new URL(path === 'audio/encerramento.wav' ? 'assets/voz.wav' : path, here);
  mkdirSync(new URL('./', target), { recursive:true });
  copyFileSync(new URL(path, original), target);
}

const duration = 8.2;
const scriptStart = 3695 / 30;
execFileSync('ffmpeg', ['-v','error','-nostdin','-y','-ss',String(scriptStart),
  '-i',fileURLToPath(new URL('assets/score.mp3', original)),
  '-t',String(duration),'-af','afade=in:d=0.25,afade=out:st=7.55:d=0.65',
  '-c:a','pcm_s16le',fileURLToPath(new URL('assets/trilha.wav', here))]);

const ad = /<g data-part="cta-line-1a"[\s\S]*?(?=<g data-part="underline")/;
if (!ad.test(classroom.art)) throw new Error('O bloco original do quadro mudou.');
const art = classroom.art.replace(ad,
  part('cta-line-1a', text(101, 311, 'Segue', 68, '#fcf5d6')) +
  part('cta-line-3a', text(98, 435, 'Miolonário', 88, '#ffd178')))
  .replace('M101 553Q251 544 431 553','M101 470Q290 455 527 468');

const keep = new Set(['prof','classroom-camera','course-intro','cta-line-1a','cta-line-3a','underline']);
const moves = classroom.moves.filter(([,part])=>keep.has(part))
  .map(move=>move[1]==='cta-line-3a' ? [...move.slice(0,2),5.16,move[3]]
    : move[1]==='underline' ? [...move.slice(0,2),5.62,move[3]] : move);
const source = readFileSync(new URL('compositions/encerramento-miolonario.html',original),'utf8');
const visemes = source.match(/,\s*(\[\[0\.0333333,"wide"\].*?\])\);/);
if (!visemes) throw new Error('Marcações originais de boca não encontradas.');

mkdirSync(new URL('compositions/',here),{recursive:true});
writeFileSync(new URL('compositions/quadro.html',here),`<template>
  <div data-composition-id="quadro" data-width="720" data-height="1280" data-duration="${duration}">
    <svg class="scene-svg" data-scene-svg="quadro" width="720" height="1280" viewBox="0 0 720 1280" role="img" aria-label="Segue Miolonário">${art}</svg>
    <script>window.mountMiolonarioScene("quadro", ${JSON.stringify(moves)}, ${duration}, ${visemes[1]});</script>
  </div>
</template>
`);
