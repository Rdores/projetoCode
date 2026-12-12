# Miolonário · Abertura V2

Teste vertical do episódio 001: 720 × 1280, 30 fps, 10 s.

| Tempo | Cena |
|---|---|
| 0–4,66 s | Rua e redistribuição de 12 moedas: quatro para cada personagem. |
| 4,66–7,06 s | A moeda encobre o corte para Rui abrindo a carteira. |
| 7,06–10 s | Sol cruza à frente da árvore enquanto Rui e Bia observam a moeda. |

Abra `index.html` no projeto HyperFrames. `node build.mjs` (com FFmpeg no PATH) recompila os SVGs e prepara os assets locais; edite `art.mjs` para composição e `motion.js` para atuação e timing. `build.mjs --static` gera o mesmo enquadramento sem a coreografia para revisão de arte; rode `node build.mjs` depois para restaurar a versão animada.

Narração, elenco, fonte, GSAP e efeitos de base vêm dos arquivos do episódio 001; o WAV é um recorte PCM de 0 a 10 s, sem ressíntese. Os passos derivam do efeito `impact.wav` do episódio, e o tom de expectativa é sintetizado localmente. Render: [`out/miolonario-abertura-v2.mp4`](../../../out/miolonario-abertura-v2.mp4).
