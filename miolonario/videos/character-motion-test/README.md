# Character Motion — protótipo de 5 segundos

Primeiro protótipo validável do estilo **Character Motion** do Miolonário, conforme
`miolonario/CHARACTER-MOTION.md`. Não promover componentes para biblioteca antes
desta validação.

## Entrega

- `out/character-motion-test.mp4` — 1280×720, 30 fps, 150 frames, 5,000 s, H.264 + AAC.
- Frase: **“E se o dinheiro perdesse todo o seu valor?”**
- Voz: Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`), Charon, estilo documenting
  curioso e pausas naturais. Áudio medido: **3,230 s** (não estimado).

## Arquivos

| Arquivo | Papel |
|---|---|
| `index.html` | Raiz do projeto: host da cena, áudio e timeline vazia registrada |
| `compositions/character-scene.html` | Cena: SVG do cenário/rig, legendas, `<template>` |
| `compositions/character-motion.js` | Timeline GSAP pausada e seekable |
| `assets/voz.wav` | Narração Gemini (mantida como WAV PCM validado) |
| `assets/voz.json` | Duração, words e segments do faster-whisper |

## Método

1. **Consulta ao catálogo HyperFrames** via CLI (`npx hyperframes catalog --json`,
   448 itens). Não existe bloco de rig/lip-sync de personagem 2D no catálogo; o
   mais próximo é `lottie-character-walk` (asset Lottie pronto, sem expressões
   nem articulação editável). Foram inspecionados `cinematic-zoom` e
   `camera-dolly-zoom`; nenhum serve como movimento de câmera contínuo e
   determinístico em 1280×720. A câmera e o rig foram construídos em SVG+GSAP.
   As ferramentas MCP `hyperframes_catalog/install/inspect` não estavam
   disponíveis nesta sessão — o equivalente CLI foi usado.
2. **Áudio antes da animação**: `scripts/audio_pipeline.py` gerou WAV e JSON com
   9 palavras e timestamps exatos. A fala foi deslocada para 1,25 s para caber
   em 5 s sem cortar; a boca volta ao repouso em 4,23 s.
3. **Character Engine**: grupos nomeados `root, pelvis, torso, neck, head,
   upperArmL/R, forearmL/R, handL/R, thighL/R, shinL/R, footL/R`, com pivôs
   anatômicos via `svgOrigin`, juntas sobrepostas e desenho vetorial próprio
   (cabelo, rosto, camisa, cardigã, calça, sapatos, mãos com dedos) — sem
   personagem de formas geométricas básicas.
4. **Scene Engine**: sala ilustrada em `scene-bg`/`scene-mid`/`props`/`actors`/
   `foreground` — parede com rodapé, janela com cortina e luz, quadro, luminária,
   sofá com almofadas, tapete, mesinha com caneca, planta e vinheta vetorial.
5. **Expression Engine**: sobrancelhas, pupilas, pálpebras e cinco visemas
   sobrepostos (repouso, aberto, largo, redondo, dentes). Piscadas em 0,42 /
   1,78 / 2,98 / 4,72 s com fechamento completo.
6. **Animation Engine**: respiração, antecipação, gesto com ombro→cotovelo→mão,
   surpresa em 4,24 s, recuperação e push-in contínuo de câmera (1,00 → 1,075)
   com parallax discreto. Timeline única, pausada, registrada como
   `window.__timelines["character-scene"]`.

## Limitações declaradas

- **Sincronia labial aproximada**: `faster-whisper` dá tempos de palavra, não
  fonemas; RhubarbLipSync não está instalado. Os visemas são ancorados nos tempos
  reais das palavras, mas não são alinhamento fonético exato.
- O transcriptor ouviu “perder-se” onde o roteiro diz “perdesse”; as legendas
  usam a grafia correta do roteiro e os tempos medidos do áudio.
- Sem trilha musical: o propósito é testar atuação e sincronia.

## Validação

- `npx hyperframes check ... --at 0,1,2,3,4,4.9`: **0 erros, 0 avisos, 0 issues**
  de layout, contraste WCAG AA 6/6.
- Snapshots inspecionados em 0/1/1,6/2/2,6/3/3,6/4/4,3/4,9 s e closes de rosto
  nas piscadas e visemas.
- Render com `--strict-all`, sem warnings. `ffprobe`: 1280×720, 30/1 fps,
  150 frames, 5,000 s, stream AAC presente. Frames do MP4 final verificados
  em 1 s, 3 s e 4,5 s — sem tela preta ou recorte de elemento principal.
