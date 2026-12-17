# Revisão técnica e artística · skincare

**Montagem:** 13 cenas, 720 × 1280, 30 fps, locução WAV Gemini 3.8 Flash TTS Charon, 242,410 s; duração da composição 243,060 s. Áudio sintetizado separadamente por cena, 0,32 s entre trechos; palavras extraídas do áudio montado com faster-whisper. Legendas em blocos de até três palavras, guiadas por timestamps medidos. O texto de fala segue o briefing; o encerramento usa a última frase completa recebida, pois a próxima instrução foi cortada.

**QA executado:** `npm test` (31/31), `.venv/bin/python miolonario/videos/ciencia-do-skincare/qa_science.py` (13 cenas, WAV e geometria angular H–O–H ≈ 104,3°), `npm run check -- miolonario/videos/ciencia-do-skincare --no-browser-gpu` (0 erros/avisos), snapshots em 0,5 / 1 / 2 / 5 / 6 / 11 / 25 / 57 / 84 / 108 / 135 / 154 / 169 / 182 / 186,5 / 198 / 217 / 229 / 234 / 238 / 241 / 242,5 s, com inspeção visual dos contact sheets. Defeito crítico corrigido: `camera.lookAt` recebia array em vez de três coordenadas, deixando o cenário 3D vazio; resnapshot confirmou ator e cenário. Outra correção: fase dos três produtos escondia o rosto, agora tem fundo gráfico próprio.

**MP4 entregue:** `out/ciencia-do-skincare.mp4` (21,1 MB). `qa_render.py` mediu 243,066667 s, H.264 720 × 1280 a 30 fps e faixa AAC; decodificação integral do vídeo com ffmpeg sem erros. Quadros extraídos do próprio MP4 em 1 / 85 / 185 / 240 s foram inspecionados: abertura com personagem, micela, cena UV e fechamento com aviso dermatológico presentes e legíveis. O mix AAC mediu média −19,4 dBFS, pico −1,0 dBFS.

**Revisão humana ainda necessária:** escuta integral e assistência em velocidade normal para julgar ritmo, atuação e mix; quadros amostrados e check não são aprovação artística ou temporal. O elenco vocal Charon foi mantido como narrador; não há fala do personagem.

**Medição preliminar de áudio:** `volumedetect` no WAV da voz: média −19,4 dBFS, pico −1,1 dBFS; trilha original antes do `data-volume="0.22"`: média −35,0 dBFS, pico −21,9 dBFS. Essa comparação não substitui a escuta do mix AAC final.

**Origem do material:** voz sintetizada via Gemini, trilha instrumental e transientes gerados em `score.mjs`, desenho vetorial próprio; runtime Three.js 0.184.0 e GSAP copiados localmente do projeto Newton sem modificá-lo. `match-cut` e `vox-annotate` foram instalados e inspecionados, mas não inseridos: o primeiro tem palco escuro/botão incompatíveis com a pele; o segundo aponta para palavra, não para anatomia 3D. Nada externo foi baixado como imagem de publicação.

**Limites explícitos:** anatomia em corte, moléculas e DNA são esquemas artísticos fora de escala; a cena cotidiana tem profundidade Three.js, mas o protagonista permanece um billboard SVG 2D articulável. Não há simulação química física nem promessa médica. Cenas com mesma pele em corte reaproveitam o diagrama, não uma medição de resposta clínica. Não afirmar visualização integral em velocidade normal por este agente.

**Correção científica após ampliar 135 s:** o desenho do ácido salicílico omitia o H da hidroxila fenólica e a segunda ligação C=O da carboxila. Ambos foram adicionados; snapshot 135 s conferido após a alteração, check passou novamente, e o render inicial foi cancelado antes de ser entregue. Somente o render posterior a essa correção pode ser considerado para entrega.

**Pendência de layout não crítica no snapshot de 222,6 s:** o aviso de reaplicação se sobrepõe momentaneamente ao rótulo “PROTEÇÃO UVA + UVB”; esse rótulo aparece sem obstrução antes no mesmo trecho, e “FPS 30+” segue legível. Corrigir no próximo ajuste de edição; não declarar esse quadro aprovado artisticamente.

## V02 — entrega para revisão

V01 preservada em `out/ciencia-do-skincare.mp4`. V02 em `out/ciencia-do-skincare-v02.mp4`: 42.521.406 bytes, 243,066667 s, H.264 720 × 1280 / 30 fps, AAC. A locução `assets/voz.wav` não foi alterada. O arquivo final foi decodificado integralmente (vídeo e áudio) pelo ffmpeg sem erros; áudio AAC medido em −19,4 dBFS de média e −1,0 dBFS de pico. Quadros extraídos do MP4 em 1, 85, 185 e 240 s; amostras inspecionadas na abertura, cena UV e fechamento. `npm test` (31 testes), `qa_science.py` e o último `npm run check -- miolonario/videos/ciencia-do-skincare --no-browser-gpu` passaram antes do render.

**Revisão humana ainda pendente:** assistir e escutar o MP4 completo em velocidade normal. Os quadros e as métricas não comprovam ritmo, atuação, continuidade de todas as transições ou aprovação para publicação. A sobreposição pontual observada em 222,6 s e cortes ainda bruscos devem ser conferidos durante essa revisão.
