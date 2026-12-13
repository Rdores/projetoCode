# QA — A Última Bronca

## Dados e composição

- 28 recortes conferidos por igualdade amostra a amostra; lacunas preenchidas por silêncio digital no WAV original. `ffprobe` mediu 131,294 s na referência. O vídeo foi quantizado para 3.939 quadros (131,300 s).
- `npm test`: 31 passaram. `node --test miolonario/engine/*.test.mjs`: 18 passaram. O episódio não usa o motor experimental Scene2D.
- Check do episódio no HyperFrames 0.10.15: passou, com 0 erros; 1 aviso de área segura TikTok no fim da palavra “MIOLONÁRIO”. A assinatura está inteira no quadro 9:16 e com contraste aprovado.
- Catálogo oficial consultado pela CLI. `cinematic-zoom` usa blur de transição, `mesh-gradient` cria campos de cor em WebGPU; nenhum descreve a câmera em plano fixo ou uma malha que permaneça ancorada ao pé. Câmera, dissoluções e malha foram construídas com SVG e GSAP.

## Quadro e rig

- Inspeção dos instantes do briefing, com amostras adicionais ao redor da piscada, da toalha, do abraço e das dissoluções. O render curto de 4,5 s foi decodificado para verificar movimento da câmera, gestos e boca em quadros do MP4.
- A folha `previews/elenco.png` foi rasterizada dos quatro SVGs exportados e conferida visualmente. A busca direta e a busca fora de ordem até 75 s produziram PNGs pixel a pixel iguais.
- Corrigida falha de montagem causada por seletor do invólucro reescrito pelo HyperFrames; a composição agora se ancora no próprio SVG. A primeira imagem foi reavaliada como detalhe da toalha, e o contraponto da lembrança foi corrigido para evitar a sobreposição de dois rostos em opacidade alta.
- O abraço tem braço frontal dedicado. As piscadas comprimem os olhos no próprio eixo. Para a boca, os tempos de palavras são filtrados por energia da onda PCM; as formas são aproximadas.
- A escuta e a revisão de atuação e ritmo, do início ao fim em velocidade normal, ficam pendentes com João. A inspeção do agente é por quadros e dados.

## MP4 renderizado

- `out/miolonario-a-ultima-bronca-final.mp4`: H.264, 720 × 1280, 30 fps, 3.939 quadros, 131,300 s; faixa AAC de 131,300 s.
- `verify-render.py` confirmou a presença das 28 falas no AAC no instante original, com correlação mínima de 0,99917 com o PCM. As duas pausas principais têm pico zero no trecho central testado.
- FFmpeg decodificou o arquivo inteiro sem erro e `blackdetect` não encontrou tela preta por 0,1 s ou mais. Foram extraídos e inspecionados 18 quadros do MP4, da toalha à assinatura.
