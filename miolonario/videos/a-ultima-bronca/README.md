# A Última Bronca

Curta do Miolonário em 2D Rig, vertical, 720 × 1280 a 30 fps. `index.html` abre a v04; `index.html.v1` preserva a primeira entrada, e as fontes da v02 e v03 estão nos commits `17943ae` e `e81cc12`.

## Arquivos da produção

- `audio/referencia.wav`: montagem original, preservada. `manifesto-audio.json` e os cinco WAVs do elenco são as fontes de validação. A v04 usa duas faixas: `audio/falas-v04.flac` (PCM original com 4,5 s inseridos antes de L07, sem alterar vozes) e `audio/efeitos-v04.flac` (efeitos originais sintetizados localmente). Para reproduzir as faixas: `.venv/bin/python miolonario/videos/a-ultima-bronca/production/sound-v04.py`.
- `production/audio.py`: valida as amostras PCM e os silêncios e gera `production/cues.js`. Rodar do estúdio com `.venv/bin/python miolonario/videos/a-ultima-bronca/production/audio.py`.
- `assets/cinema-cast.js` e `assets/cinema-sets.js`: elenco multivista, os dois quartos, toalha e desenhos específicos para o plano superior e o abraço. `assets/gsap.min.js`: GSAP 3.15.1 local.
- `assets/cinema-blocking.js`: poses contínuas de Gabriel sentando, apoiando o braço e deitando, antes do plano alto. `compositions/cinema.html`, `cinema.js`, `cinema-rig.js` e `cinema-space.js`: câmera e atuação por plano, braços hierárquicos, malha e rastro determinísticos. Visemas aproximados por palavra transcrita e energia PCM.
- [`production/storyboard-v2.md`](production/storyboard-v2.md): mapa dos planos da reconstrução. [`production/LEARNINGS.md`](production/LEARNINGS.md): reutilização da biblioteca.
- [`previews/cinema/elenco.png`](previews/cinema/elenco.png) e [`previews/cinema/poses.jpg`](previews/cinema/poses.jpg): pranchas da v02, mantidas como referência histórica.

Para checar da raiz: `npm run check -- miolonario/videos/a-ultima-bronca`. O novo MP4 é `out/miolonario-a-ultima-bronca-v04.mp4`; os cortes anteriores permanecem em `out/`.
