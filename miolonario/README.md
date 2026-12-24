# Miolonário — Enriqueça sua mente

Canal autoral de João. Este workspace pertence ao projeto de produção projetoCode, separado da cópia educacional Estúdio de Bolso IA.

## Identidade editorial
História, economia, filosofia e geografia. Explicar assuntos complexos com clareza, curiosidade, rigor factual e narrativa audiovisual envolvente. Não inventar fatos, números ou fontes. Identidade visual e voz definitiva ainda serão definidas.

## Formatos
- Miolonário YouTube: horizontal 16:9, 1280×720, 30 fps; explicações mais longas.
- Miolonário Shorts: vertical 9:16, 720×1280, 30 fps.
- Miolonário Reels: vertical 9:16, 720×1280, 30 fps.
Duração conforme briefing. Shorts e Reels podem compartilhar uma produção quando adequado, sem obrigatoriedade.

## Estratégia editorial e retenção
Quando o produtor pedir um vídeo usando as técnicas, consultar [base viva de retenção, ganchos e ideias](estrategia/RETENCAO-E-IDEIAS.md) antes de escolher o tema e escrever o roteiro. Aplicar técnicas pertinentes como heurísticas, não fórmulas obrigatórias; registrar novos aprendizados reutilizáveis com fontes e limites. Preservar regras específicas de cada formato e proteger dados privados.

## Produção
1. Escolher tema, pesquisar fontes e definir gancho.
2. Escrever roteiro falável e aprovar direção narrativa.
3. Gerar áudio com Gemini 3.8 Flash TTS conforme [manual](../GEMINI-TTS.md). Charon é a referência inicial, não uma voz definitiva.
4. Medir áudio e transcrever palavras com o pipeline existente.
5. Planejar cenas, buscar recursos do catálogo HyperFrames, animar e sincronizar.
6. Validar check, snapshots, áudio e render antes de publicar.

Preservar orientação solicitada mesmo quando regras antigas mencionarem somente vídeo vertical. Não impor duração ou estilo visual sem briefing. Guardar roteiros e pesquisas por episódio em miolonario/videos/<slug>/ quando criados. Não armazenar chaves ou estratégias confidenciais neste repositório público.

## Estilos oficiais de produção
- 2D Motion (Motion Editorial): motion design editorial, tipografia, gráficos, mapas e montagem.
- 3D (Cinematic 3D): personagens e cenários tridimensionais com direção cinematográfica.
- 2D Rig (Character Motion): animação 2D de personagens articulados e cenários ilustrados. Ler [manual técnico](CHARACTER-MOTION.md) antes de implementar. Primeiro validar o teste de cinco segundos.
- WorldStage 3D: personagens SVG 2D articulados em ambientes tridimensionais, com câmera em perspectiva. Ver [guia técnico e protótipo](direcao/WORLDSTAGE-3D.md).

Direção obrigatória: [PROCESSO](direcao/PROCESSO.md), [IDENTIDADE](direcao/IDENTIDADE.md), [QA](direcao/RUBRICA-QA.md), [APRENDIZADOS](direcao/APRENDIZADOS.md). Guias: [2D Rig](direcao/2D-RIG.md), [3D](direcao/3D.md), [2D Motion](direcao/2D-MOTION.md).
