# Miolonário 001 — E se toda a riqueza do mundo fosse dividida igualmente?

- **Exibição:** [`out/miolonario-001-riqueza-mundial.mp4`](out/miolonario-001-riqueza-mundial.mp4) · 720 × 1280 · 30 fps.
- **Projeto HyperFrames:** [`index.html`](index.html) e `compositions/`.
- **Edição pelo código:** `src/first-act.mjs`, `src/second-act.mjs`, `src/third-act.mjs` e `src/classroom.mjs` são as fontes das cenas; `assets/motion.js` executa a atuação e as curvas. Depois de editar, rode `node src/build.mjs` nesta pasta. O compilador usa WAV, SRT e JSON originais de `audio/`.
- **Fontes e ressalvas:** [`FONTES.md`](FONTES.md). **Direção:** [`SPEC.md`](SPEC.md). **Validação:** [`LEARNINGS.md`](LEARNINGS.md).
- **Evidência visual:** [elenco e poses](qa/elenco-e-poses.jpg), [atos 1–2](qa/mp4-atos-1-e-2.jpg), [ato 3 e encerramento](qa/mp4-ato-3-e-encerramento.jpg), [closes](qa/mp4-closes.jpg) e [pares antes/depois dos cortes](qa/mp4-cortes.jpg), extraídos do MP4.

## Ver, conferir e renderizar

Nesta pasta, com Node 22.19+, FFmpeg e Chrome Headless:

```sh
npx --yes hyperframes@0.10.39 preview --background
npx --yes hyperframes@0.10.39 check --caption-zone 'x0=.10;y0=.60;x1=.74;y1=.66'
npx --yes hyperframes@0.10.39 snapshot --at 0,7.9,22,34.5,36.35,45.4,70,80,95.4,109.25,119.5,124.36,132.9
npx --yes hyperframes@0.10.39 render --quality delivery --strict -o out/miolonario-001-riqueza-mundial-revisao.mp4
```

Fontes, GSAP e mídia no projeto são locais. A trilha é uma composição autoral renderizada com `src/score.py`; os efeitos WAV vêm de `miolonario/assets/sfx/generate.py`. As duas vozes WAV já aprovadas entram completas, sem alteração de velocidade, com ajuste de ganho apenas na voz de encerramento do mix.

## Reutilizar o encerramento

Copie `compositions/encerramento-miolonario.html`, `assets/motion.js`, `assets/vendor/gsap.min.js`, os arquivos de `assets/fonts/` (incluindo licenças), `audio/encerramento.wav` e, para legendas, a dupla `audio/encerramento.srt` + `audio/encerramento.words.json`. Preserve os caminhos. Carregue os dois scripts nessa ordem no documento raiz (GSAP primeiro), reaproveite os `@font-face` e as regras `.episode-scene` / `.scene-svg` de `index.html`. Monte a cena por **303 quadros (10,1 s)** e a voz por **3,760 s** no mesmo `data-start`. A escrita e a aproximação são internas à cena; os SFX podem ser montados separadamente (+3,8 s, +4,56 s e +5,62 s, conforme `src/build.mjs`).

Exemplo para um episódio com encerramento a partir de 60 s:

```html
<div class="clip" id="plano-encerramento-miolonario" data-composition-id="encerramento-miolonario"
     data-composition-src="compositions/encerramento-miolonario.html" data-start="60" data-duration="10.1"
     data-track-kind="graphics" data-track-index="0" style="inset:0"></div>
<audio id="voz-encerramento" src="audio/encerramento.wav" data-start="60" data-duration="3.76"
       data-volume=".82" data-track-index="2" preload="metadata"></audio>
```

Em outros formatos ou com outro áudio, revise posição do quadro, janela de publicidade e curvas de boca antes de renderizar. A publicidade permanece visual.
