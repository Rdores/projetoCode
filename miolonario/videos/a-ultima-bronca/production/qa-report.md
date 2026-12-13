# QA — A Última Bronca

## Ritmo, transições e som — v04

- `out/miolonario-a-ultima-bronca-v04.mp4`: 135,800 s, 4.074 quadros, 720 × 1280, 30 fps, H.264/AAC. Referência original e manifesto preservados. A única alteração de duração acrescenta 4,5 s antes de L07: o intervalo sem diálogo passa de 3 a 7,5 s. As falas seguintes deslocam-se juntas e mantêm a duração e as amostras PCM originais.
- O render parcial 15,5–25,2 s validou o som da transição e a chegada da fala adulta. Os cinco pulsos do contador foram identificados no AAC. O teste completo confirmou 28 falas com correlação mínima 0,99709 com a referência nos tempos da edição e correspondência do Foley nas duas pausas principais.
- Foram inspecionados snapshots intermediários e 24 quadros do MP4. Amostras de 18,24–18,71 s e 23,15–23,43 s mostram a entrada e saída do plano alto pela máscara de luz. Aos 71,7–75,3 s, as linhas desenhadas indicam as depressões e o vínculo entre pai e filho. A malha deforma sob os vivos, não sob a memória.
- Check sem erros. Avisos: pivôs durante a atuação e movimento global da câmera alta, área segura de plataformas para o contador e contraste de 2,6:1 num instante da entrada do primeiro número. O texto aparece inteiro no MP4. O contador completo foi amostrado nas cinco etapas. `npm test`: 31; engine: 18. FFmpeg decodificou o arquivo sem erro e não detectou tela preta ≥ 0,1 s.
- Gate em velocidade normal e aprovação artística seguem pendentes. As versões anteriores foram preservadas.

## Revisão de continuidade — v03

- Render completo: H.264/AAC, 720 × 1280, 30 fps, 3.939 quadros, 131,300 s. O manifesto e o WAV não mudaram; `verify-render.py` encontrou as 28 falas nos tempos originais, com correlação mínima de 0,99917, e silêncio no centro das duas pausas principais.
- Revisados o render parcial de 15,58–19,23 s, snapshots intermediários e 24 quadros extraídos da entrega. Às 16,2–17,5 s estão visíveis o apoio no colchão, a subida das pernas e a cabeça chegando ao travesseiro; a troca para o alto acontece depois. Em 25,58–29,88 s o close de Gabriel permanece contínuo sob a lembrança. Em 50,81–54,95 s vê-se a aproximação, o contato e a soltura dos mesmos rigs.
- `npm test`: 31; testes de engine: 18. Check sem erros. Os cinco avisos são de layout: três sobre a trajetória de partes da pose deitada (cabeça e pés se deslocam com as articulações), um sobre a extensão do cenário dentro da máscara da lembrança e um sobre a margem do contador no TikTok. O contador está inteiro na imagem sem interface.
- A busca fora de ordem preservou as mesmas poses nos oito pontos comparados. Cinco capturas apresentaram diferenças localizadas de rasterização nas bordas de linhas ou texto, sem mudança de pose ou enquadramento. Cinco alvos de braço conservaram os comprimentos 68/60. O FFmpeg decodificou todo o vídeo sem encontrar trecho preto ≥ 0,1 s.
- Aprovação artística em velocidade normal segue pendente. As versões anteriores em `out/` foram preservadas.

## Reconstrução cinematográfica — v02

- `out/miolonario-a-ultima-bronca-v02.mp4`: H.264/AAC, 720 × 1280, 30 fps, 3.939 quadros, 131,300 s. A primeira versão e o manifesto foram conferidos sem alterações.
- `verify-render.py`: as 28 falas permanecem nos intervalos originais; correlação mínima de 0,99917 após AAC; pico zero no centro das duas pausas principais. A referência usada pelo pipeline tem 131,294 s e foi preservada byte a byte.
- `npm test`: 31 resultados aprovados; testes de engine: 18. Check do HyperFrames 0.10.15 sem erros; um aviso de área segura vertical do contador durante a transição de 14 anos. O texto aparece inteiro no MP4; a assinatura passou após o reenquadramento. Os três itens de contraste passaram.
- Render parcial de 10,25 s a 19,15 s conferido via ffprobe e folha de contatos. Os pontos de alcance, pega e troca de câmera foram revistos em quadros adjacentes. A folha de elenco cobre quatro vistas; poses de interação foram inspecionadas à parte. Busca fora de ordem em 75,7 s deu o mesmo PNG.
- O FFmpeg decodificou toda a v02, sem erro nem tela preta com duração de pelo menos 0,1 s. Foram extraídos e revisados 24 quadros do MP4. Esta é uma revisão amostral; a escuta e a aprovação do ritmo e da atuação em velocidade normal permanecem pendentes.

## Primeira versão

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
