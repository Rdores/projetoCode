# Handoff / Learning Journal — protótipo Character Motion

Documento para análise em outra IA. Registra **todos** os erros, avisos, enganos,
decisões e aprendizados do primeiro protótipo (não é spec, é relatório de obra).

## 1. Contexto

- Objetivo: primeiro protótipo validável do estilo **Character Motion** do Miolonário.
- Briefing: exatamente **5 s**, **1280×720**, **30 fps**, frase
  “E se o dinheiro perdesse todo o seu valor?”, voz Gemini TTS, catálogo consultado,
  personagem cartunizado articulado em sala ilustrada, expressões, piscadas, gestos,
  sincronia labial e câmera suave. Não usar personagem de formas geométricas básicas.
- Leitura obrigatória feita: `AGENTS.md`, `miolonario/CHARACTER-MOTION.md`,
  `GEMINI-TTS.md`, `miolonario/README.md`, `DIRECAO-CRIATIVA.md`.
- Entrega: `out/character-motion-test.mp4`, commit `0671546`.

## 2. Cronologia: erro → causa → correção

| # | Sintoma | Causa raiz | Correção | Aprendizado |
|---|---|---|---|---|
| 1 | `overlapping_gsap_tweens` em `#torso` (4,60–4,61), `#upperArmL` (4,60–4,65), `#forearmL` (4,62–4,67) | Tween de recuperação começou antes do tween de surpresa terminar | Desloquei inícios para 4,62 / 4,66 / 4,68 (alternativa: `overwrite:"auto"`) | Sempre conferir `start + duration` do tween anterior antes de encadear outro na mesma propriedade |
| 2 | `nested_structure_needs_subcomposition`: `<div id="stage-clip">` com `<svg>` dentro | Regra do HyperFrames: raiz só monta sub-composições, não cena inline | Criei `compositions/character-scene.html` com `<template>` e montei via `data-composition-src`; raiz ficou só com host, áudio e timeline vazia | Arquitetura não é detalhe estético: lint rejeita cena inline na raiz |
| 3 | `composition_file_too_large` em 524, 497, 465 e 348 linhas | Limite efetivo é ~300 linhas por arquivo de composição | Removi linhas em branco, compactei SVG e, decisiveamente, extraí o JS para `compositions/character-motion.js` (245 linhas no HTML) | Compactar markup é paliativo; separar comportamento (JS) do HTML resolve de vez e melhora leitura |
| 4 | Seletor CSS `@#stage-clip` parou de funcionar após renomear o div para `#scene-clip` | Renomeei o elemento e esqueci o CSS | Ajustei `#scene-clip { inset: 0; }` | Renomeargrupo exige busca global de referências (CSS + JS + template) |
| 5 | `timeline_id_mismatch` (erro): timeline registrada como `character-motion-test` dentro do arquivo que só tem `data-composition-id="character-scene"` | Copiei a linha de registro da raiz para a sub-composição sem trocar o ID | Sub-composição registra `window.__timelines["character-scene"]`; raiz registra `["character-motion-test"]` com timeline vazia | **Um ID por arquivo de composição**; o runtime não auto-nesteia timeline com ID de outro arquivo |
| 6 | `rotation_pivot_drift #upperArmL` — centro da bbox mudou 69 px ao girar | Lint mede centro da bounding box; braço gira em torno do ombro (pivô anatômico), não do centro | `data-layout-ignore` nos grupos que giram em juntas (`upperArmL/R`, `forearmL/R`) | Falso positivo legítimo em rig cut-out: documentar e usar opt-out estreito, não mexer no pivô |
| 7 | `container_overflow` info no `<g clip-path>` (7,19 px esq., 3,08 px dir., 3,26 px topo) causado pelo push-in da câmera | `data-layout-allow-overflow` apenas em `#camera` não silencia o grupo clips | Coloquei o atributo no `<g clip-path="url(#frameClip)">`, o wrapper menor | Opt-out vai no elemento que o lint mede, não no filho que provoca o overflow |
| 8 | As ferramentas MCP `hyperframes_catalog/install/inspect` não existiam na sessão | Só as ferramentas base do OpenCode + Code Mode estavam expostas | Usei CLI: `npx hyperframes catalog --json`, `docs`, `check`, `snapshot`, `render` | Declarar limitação honestamente; equivalente CLI cobre 95% do trabalho |
| 9 | Não havia bloco de rig/lip-sync 2D no catálogo (448 itens) | Catálogo tem `lottie-character-walk`, mas é Lottie pronto, sem expressões/articulação editável | Construí SVG + GSAP próprios; inspecionei `cinematic-zoom` e `camera-dolly-zoom` e descartei (shader de transição / 3D 1920×1080) | “Consultar catálogo” não obriga usar bloco; registrar por que foi descartado |
| 10 | Fala de 3,230 s não cabia no beat 2–4 s (terminaria em 5,23 s) | A frase tem 9 palavras; estimativa por caracteres falha | Redistribuí: fala de 1,25→4,23 s, leave 4,23–5,00 para surpresa/recuperação. Não cortei texto nem acelerei áudio | Duração medida manda; beats do spec podem ser renegociados, frase do briefing não |
| 11 | faster-whisper transcreveu “perdesse” como “perder-se” | Reconhecedor com word timestamps, não fidelity ortográfica | Legendas usam grafia correta do roteiro com os tempos medidos; limitei aquele token a “perdesse” | Separar **texto exibido** de **tokens de timing** é legítimo e deve ser documentado |
| 12 | Rhubarb Lip Sync não instalado (`command -v rhubarb` vazio) | Ferramenta externa ausente no ambiente | Implementei 5 visemas sobrepostos ancorados no início/fim de cada palavra; `tl.set` para trocar forma (seek-safe); boca volta ao repouso no silêncio | Declarar limitação: é aproximação por palavra, **não** alinhamento fonético |
| 13 | Gesto do braço “não aparecia” nos frames — **maior engano do trabalho** | Três causas somadas: (a) rotações pequenas (+20°/+30°) moviam a mão só ~15–30 px; (b) `upperArmL` estava desenhado **antes** do torso, então mão na frente do peito ficaria escondida; (c) confiei no check verde | (1) Confirmei via Puppeteer que os matrices GSAP mudavam — transform estava correto; (2) reordenei o grupo do braço para depois de `#torso`; (3) calculei ângulos por forward-kinematics/grid search: peito = upper +10°/fore −120°, levantado = +46°/−132°, retorno = −8°/−80°, surpresa = +20°/−105°, recuperação = +6°/−70° | **Check passar ≠ atuação legível.** Verificar (i) DOM, (ii) silhueta no frame, (iii) ordem de pintura. “Transform aplicado” e “gesto visível” são coisas diferentes |
| 14 | Piscadas pareciam “meio fechadas” e às vezes inexistentes | Pálpebras eram só um arco que cobria metade do olho; além disso eu amostrava em 0,45/1,82 s, quando o ease `power2.in` ainda estava no início | Troquei por paths que cobrem o olho inteiro (pivô no topo, y=258) e amostrei no pico (0,495 / 1,855 / 3,055 / 4,515 s) | Amostrar no pico da action, não no começo do ease; forma da pálpebra define se a piscada lê |
| 15 | Piscada às 4,44 s competia com a surpresa (olhos apareciam sonolentos no frame de 4,5 s) | Sobreposição de beats sem revisão de frame final | Movi a última piscada para 4,72 s (recuperação) e re-renderizei | Revisar o **frame renderizado**, não só o snapshot isolado; expressões não podem competir |
| 16 | Render emitiu aviso sobre `BeginFrame did not run` / software GPU | Chrome headless sem GPU; inerente ao ambiente, não à composição | Mantive `--disable-dev-shm-usage`, não alterei launcher; render saiu limpo quanto a lint |
| 17 | Risco de `git add .` incluir trabalho alheio (EstudioDeBolso/, backups/, voices/, teste.mjs etc. estavam untracked) | Repositório com vários arquivos do usuário fora desta entrega | `git add` explícito só dos 7 arquivos do protótipo + MP4; commit e push | Nunca usar `git add .` quando há work do usuário sem relação |

## 3. Decisões de direção (e por quê)

- **Áudio antes de animar:** gerei WAV + JSON primeiro e só depois escrevi a timeline. Duração e words vieram de medição real, não de palpite.
- **Tempo:** fala 1,25–4,23 s; antecipação 1,0–1,6 s levemente sobreposta ao início da fala (natural); 4,24 s surpresa; 4,6–5,0 s recuperação; câmera 1,00→1,075 em 5 s com `sine.inOut`.
- **Estrutura Visual:** `scene-bg` (parede/janela/quadro/luminária/luz), `scene-mid` (piso/tapete/sofá), `props` (mesinha/caneca/planta), `actor`, `foreground` (folhas + vinheta vetorial). Parallax discreto: bg −11 px, mid −4 px.
- **Expressões:** sobrancelhas, pupilas, pálpebras separadas; 5 visemas (repouso, aberto, largo, redondo, dentes); boca **nunca** mexe em silêncio.
- **Anatomia:** juntas sobrepostas, braço distante mais escuro, braço próximo mais claro, três quartos sem `scaleX` falso.
- **Legendas:** 3 blocos de 2–3 palavras em host único `data-track-kind="captions"`, palavra ativa em `#ffd166` + `scale:1.1`; animação em filhos, nunca em `.clip`.
- **Determinismo:** timeline pausada por composição, `repeat:1` finito (respiração), `tl.set` para visemas, sem `Date.now`/`Math.random`/fetch/`repeat:-1`.
- **Segurança:** não sobrescrevi `index.html` raiz do outro projeto; protótipo isolado em `miolonario/videos/character-motion-test/`.

## 4. Aprendizados que valem para o próximo vídeo

1. **Check verde não é QA.** Sempre snapshot + leitura de frame, inclusive do MP4 renderizado.
2. **Separe HTML de comportamento** para passar no limite de ~300 linhas e manter editabilidade.
3. **ID de timeline = ID do `data-composition-id` do arquivo.** Erro fácil de copiar entre arquivos.
4. **Pivô anatômico é legítimo**; use `data-layout-ignore` em juntas e `data-layout-allow-overflow` no wrapper que o lint mede.
5. **Gesto precisa de engenharia:** calcule ângulos (ou itere com snapshots) e garanta que a mão esteja na camada correta de pintura. Rotação matematicamente correta pode ser dramaticamente invisível.
6. **Piscada = forma + amostragem.** Path cobre o olho; snapshot no pico do ease.
7. **Bloqueios de ferramenta são comuns:** MCP ausente → CLI; Rhubarb ausente → aproximação declarada. Nunca finja geração/alinhamento.
8. **Whisper erra grafia:** mantenha o roteiro como fonte do texto visível e o JSON como fonte do tempo.
9. **Duração do briefing > beat ideal.** Redistribua dentro do tempo fixo antes de alterar frase ou acelerar voz.
10. **Git cirúrgico:** `git add <arquivos>`, nunca `git add .`, em repo com trabalho de terceiros.
11. **Re-renderizar após cada correção de expressão** e conferir o frame final extraído com ffmpeg.
12. **Escrever limitações no README** evita que a próxima IA (ou o próprio João) trate aproximação como fidelidade.

## 5. Estado final / validação

- `npx hyperframes check ... --at 0,1,2,3,4,4.9`: 0 erros, 0 avisos, 0 issues de layout, contraste 6/6.
- `npx hyperframes render ... --strict-all`: sem warnings de composição.
- `ffprobe`: 1280×720, `30/1`, 150 frames, `5.000000 s`, AAC.
- Frames do MP4 em 1 s, 3 s, 4,5 s inspecionados — sem tela preta/recorte.
- Commit `0671546`, push para `origin/main`.

## 6. Pendências / ideias para a próxima IA

- Validar com Rhubarb (ou outro alinhador fonético pt-BR) para trocar visemas aproximados por fonemas reais.
- Refinar desenho da mão (dedos ainda pequenos quando a mão vem ao peito) e suavizar transição do visema.
- Se aprovado, transformar o rig em componente reutilizável — **após** validação, não antes.
- Considerar extrair o SVG do cenário para sub-composição separada caso o projeto cresça (hoje 245 linhas, dentro do limite).
- Repetir o teste com outra frase/voz para medir se o tempo de fala de ~3,2 s é estável.
