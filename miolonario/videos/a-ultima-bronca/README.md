# A Última Bronca

Curta do Miolonário em 2D Rig, vertical, 720 × 1280 a 30 fps. A composição está isolada em `index.html`; o arquivo principal do estúdio não é a entrada deste episódio.

## Arquivos da produção

- `audio/referencia.wav`: faixa única da composição. `manifesto-audio.json` e os cinco WAVs do elenco são as fontes de validação. A referência permanece intacta.
- `production/audio.py`: valida as amostras PCM e os silêncios e gera `production/cues.js`. Rodar do estúdio com `.venv/bin/python miolonario/videos/a-ultima-bronca/production/audio.py`.
- `assets/characters.js` e `assets/scenery.js`: originais vetoriais; os grupos SVG de cada personagem são montados na composição. `assets/gsap.min.js`: GSAP 3.15.1, distribuído localmente com o cabeçalho de licença original.
- `compositions/film.html` e `compositions/film.js`: arte em camadas, direção de câmera e atuação determinística. A boca usa aproximação por palavra transcrita e energia do PCM, sem alinhamento fonético.
- `production/storyboard.md`: plano de montagem e paleta do episódio.
- `previews/elenco.png` e os SVGs ao lado: folha de personagens e poses exportadas da própria arte do episódio.

Para checar da raiz: `npm run check -- miolonario/videos/a-ultima-bronca`. Para renderizar: `npm run render -- miolonario/videos/a-ultima-bronca --strict --no-best-effort -o out/miolonario-a-ultima-bronca-final.mp4`.
