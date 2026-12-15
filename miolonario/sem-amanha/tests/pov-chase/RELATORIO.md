# Relatório de validação — microteste POV (exploratório, não canônico)

Entrega restrita a esta microcena. Composição 720×1280, 30 fps, 5 s, 150 quadros, plano único; EP001 não foi alterado.

## Evidências

- `hyperframes check`: zero erros e avisos; `npm test`: 31 testes aprovados.
- Snapshots visuais inspecionados em 0, 1, 2, 3, 4 e 4,9 s. Clara corre para a frente; o infectado entra progressivamente na periferia direita; as mãos de Lucas estão visíveis. Não há tela vazia.
- `node miolonario/sem-amanha/library/pov-chase-rig/validate-scene.mjs`: 150 poses medidas, nenhuma interseção de caixas dos três personagens entre si ou com limites do corredor e chão (teste discreto em todos os frames, **não** prova geométrica contínua entre frames).
- Modelos articulados Quaternius CC0, registrados em `library/characters/`; fontes e metadados de reconstrução em `library/pov-chase-rig/`.
- Render `out/pov-chase.mp4` confirmado por `ffprobe`: 720×1280, 30 fps, exatamente 150 frames, 5,000 s, trilhas de vídeo e áudio presentes. A presença da trilha não confirma a inteligibilidade da fala.

## Falhas e limitações abertas

1. **Contato/deslizamento dos pés: não aprovado.** O centro do pé nas poses de apoio medidas percorre mediana de aproximadamente 3,87 m/s para Clara e 2,86 m/s para o infectado em relação ao corredor, em vez de permanecer quase parado. A locomoção necessita retiming/foot locking antes de reutilização canônica.
2. **Fala: inteligibilidade incompleta.** O WAV Leda original mede 0,880 s e é uma única emissão, mas a transcrição automática reconheceu “O que que isso?”, omitindo “é”. Não é possível confirmar que a frase exata solicitada seja audível. A tentativa de gerar segunda interpretação com Gemini 3.8 Flash TTS não foi executada: `GEMINI_API_KEY` indisponível nesta sessão. Não substituir a voz por outro motor nem afirmar aprovação vocal.
3. **Corredor/atuação ainda são de protótipo.** Iluminação e materiais são simplificados; braços POV são malhas anatômicas originais guiadas pela câmera, não braços extraídos do rig de Lucas. O movimento da câmera e a reação da mão requerem revisão humana assistindo ao vídeo em velocidade normal.
4. As caixas de colisão são aproximações volumétricas, não colisão exata malha-a-malha; também não foram verificadas fisicamente todas as superfícies estáticas do cenário.

**Status artístico:** teste de integração entregue para avaliação, **não aprovado para canonização**. Não publicar em redes.
