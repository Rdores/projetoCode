# A Última Bronca

Curta do Miolonário em 2D Rig, vertical, 720 × 1280 a 30 fps. `index.html` abre a reconstrução cinematográfica; `index.html.v1` preserva a entrada original para referência. As duas montagens usam a mesma faixa original.

## Arquivos da produção

- `audio/referencia.wav`: faixa única da composição. `manifesto-audio.json` e os cinco WAVs do elenco são as fontes de validação. A referência permanece intacta.
- `production/audio.py`: valida as amostras PCM e os silêncios e gera `production/cues.js`. Rodar do estúdio com `.venv/bin/python miolonario/videos/a-ultima-bronca/production/audio.py`.
- `assets/cinema-cast.js` e `assets/cinema-sets.js`: elenco multivista, os dois quartos, toalha e desenhos específicos para o plano superior e o abraço. `assets/gsap.min.js`: GSAP 3.15.1 local.
- `compositions/cinema.html`, `cinema.js`, `cinema-rig.js` e `cinema-space.js`: câmera e atuação por plano, rig de braços com dois segmentos, malha e rastro determinísticos. Visemas aproximados por palavra transcrita e energia PCM.
- [`production/storyboard-v2.md`](production/storyboard-v2.md): mapa dos planos da reconstrução. [`production/LEARNINGS.md`](production/LEARNINGS.md): reutilização da biblioteca.
- [`previews/cinema/elenco.png`](previews/cinema/elenco.png): folha de frente, três quartos, perfil e costas. [`previews/cinema/poses.jpg`](previews/cinema/poses.jpg): poses de cena e interação.

Para checar da raiz: `npm run check -- miolonario/videos/a-ultima-bronca`. O novo MP4 é `out/miolonario-a-ultima-bronca-v02.mp4`; o primeiro corte continua em `out/miolonario-a-ultima-bronca-final.mp4`.
