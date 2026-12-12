# Processo e gates
1. Briefing: tema, roteiro, formato, estilo (2D Rig, 3D, 2D Motion), público, duração e objetivo. Usar 720p/30fps por padrão; briefing vence exemplos antigos.
2. Direção: referências autorizadas, proposta visual, paleta, composição e plano de atuação. Para nova identidade, apresentar 2–3 opções e obter aprovação de João ou direção já fornecida por ele/ChatGPT; não bloquear repetidamente produção com decisões já aprovadas.
3. Áudio: elenco e atuação conforme GEMINI-TTS.md; gerar, escutar, medir e transcrever antes de fixar beats. Duração explícita do briefing prevalece sobre áudio+0,5s.
4. Arte estática: model/pose/expression sheet para 2D Rig, turntable/material/luz para 3D, styleframes/grid para 2D Motion. Aprovar aparência antes de animação; protótipo exploratório pode seguir com status não aprovado explícito.
5. Construção: manifesto de assets, motion map, poses extremas, timeline determinística; consultar catálogo. MCP se disponível, senão CLI local (consultar --help e versão instalada para catalog/docs/check/snapshot/render).
6. QA técnico e visual conforme RUBRICA-QA.md; revisar vídeo em velocidade normal com áudio quando capacidade disponível. Se agente só vê frames, solicitar revisão humana e marcar gate temporal pendente. Não declarar aprovação inexistente.
7. Entrega: ffprobe, arquivos explícitos no git, relatório LEARNINGS.md técnico e artístico. Consolidar somente aprendizados transferíveis e verificados; não promover hipótese a regra. Preservar projetos antigos e não incluir segredos.
Arquitetura independente de agente: qualquer agente de produção deve seguir estes manuais, executar as etapas para as quais dispõe de ferramentas e registrar limitações reais. O objetivo é permitir produção audiovisual autônoma com conhecimento acumulado, sem dependência permanente de um modelo específico.

## Roteiro educativo e encerramento
Antes de escrever roteiro, aplicar [DIDATICA.md](DIDATICA.md). Duração decorre da clareza narrativa, dentro dos limites da plataforma. CTA comercial apenas visual; personagem opcional.
