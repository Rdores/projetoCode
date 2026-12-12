# Aprendizados — 12/12/2026
Fonte: ../videos/character-motion-test/LEARNINGS.md e relatório crítico HY4 fornecido por João. Estado relatado: 5s, 1280x720, 30fps, check verde; não aprovação artística.
Comprovado no relato: SVG+GSAP seek-safe, pivôs locais, subcomposição com ID de timeline correspondente, JS externo para evitar limite de tamanho observado (~300 linhas nesta versão), CLI como fallback de MCP, ffprobe e timestamps reais, Puppeteer para matrizes, snapshots com zoom e frames extraídos. Não universalizar limite sem conferir versão.
Falhas: tweens sobrepostos na mesma propriedade; corrigir intervalos ou overwrite com intenção. Renomear IDs exige atualizar CSS/JS/template. Opt-out de pivô/overflow só no elemento medido e com justificativa visual. Braço escondido por ordem de pintura e gesto pequeno; verificar silhueta, não só matrizes. Pálpebra incompleta e piscada concorrendo com surpresa; testar pico e contexto. Fendas e desmembramento percebidos por João; rig precisa pose matrix. Sofá e cardigã teal competem; contraste figura/fundo. Whisper transcreveu grafia errada; roteiro determina texto, timestamps determinam tempo após conferência. Áudio real prevalece sobre beats estimados. Lip-sync por palavra não é fonético. Não houve revisão em velocidade normal; gate pendente. Git add explícito, nunca incluir trabalho alheio.
Experimental: Rhubarb phonetic pt-BR, outros alinhadores, IK/mesh, MorphSVG, Figma, potrace/vtracer, Rive/Spine, scripts rig-check/pose-matrix, manifesto automatizado. Não afirmar disponibilidade, licença ou integração sem teste. Prioridade: arte estática e integridade do rig antes de novas dependências.
Cada episódio acrescenta LEARNINGS.md; consolidar aqui apenas fatos transferíveis, com fonte e status.

## Episódio 001 · HyperFrames 0.10.39

- **Montagem de subcomposições:** não dependa da classe ou do ID do wrapper original para encontrar o SVG. Um `data-*` na própria arte persistiu após a montagem. Verifique erros de runtime e compare um quadro anterior/posterior ao mesmo cue; a arte estática podia aparecer com todos os estados sobrepostos mesmo com lint limpo.
- **Dados sem alteração de áudio aprovado:** se uma data na fala puder ser lida de dois modos, mostre período de referência e edição da fonte separadamente. Documente o denominador, recorte da amostra e arredondamento no episódio.
- **Validação com mídia exportada:** amostre a voz decodificada contra o WAV original em várias janelas para detectar deslocamento, mudança de ganho e interferência do mix. Compare com frames extraídos do próprio MP4; essas medições não substituem escuta e revisão em velocidade normal.

Evidência, limites e decisões em [LEARNINGS do episódio 001](../videos/001-riqueza-mundial/LEARNINGS.md).
