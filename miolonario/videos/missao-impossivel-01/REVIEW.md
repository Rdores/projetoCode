# Revisão de produção · Missão impossível #01

## Evidências

- Fonte aprovada reutilizada: WorldStage SVG billboard/Three.js de `isaac-newton`; vinheta oficial independente `branding/encerramento/segue-miolonario.mp4`, 8,2 s.
- Roteiro completo em `roteiro.txt`; voz Gemini 3.8 Flash TTS narrador Charon, dicção em português brasileiro, 98,070 s. A transcrição Whisper difere pontualmente da grafia do roteiro; o áudio é a fonte de tempo, o roteiro é a fonte de texto.
- Personagem original Íon, contorno escuro, paleta coral/ciano/dourado; nenhuma amostra protegida em música/SFX.
- Frames inspecionados em 1, 14,7, 17, 33, 43, 58, 68, 75, 85, 92 e 97,5 s. A primeira rodada mostrou personagem cortado e título científico excedendo a área; câmera afastada e tipografia dimensionada pelo texto, revisadas em nova folha de contato. A câmera percorre a cidade; a passagem em 85 s oclui parcialmente o personagem atrás dos tijolos.
- A representação da matéria é esquemática. O campo seletivo é explicitamente hipotético: vibração comum gera calor, não intangibilidade; preservar as interações internas e com o chão é indispensável na lógica fictícia do roteiro.

## Gate técnico e artístico

- `npm test`: 31/31 testes.
- `npm run check -- miolonario/videos/missao-impossivel-01 --no-browser-gpu`: dois passes, ambos sem erros ou avisos.
- Render sem vinheta: 98,600 s, 720 × 1280, 30 fps, H.264/AAC estéreo; decodificação integral via FFmpeg sem erros. Conferidos frames exportados em 14,73, 44, 85 e 92 s.
- Versão final: 106,800 s, 720 × 1280, 30 fps, H.264/AAC estéreo. Decodificação integral via FFmpeg sem erros. O frame exportado de 105,7 s exibe “Segue Miolonário” com o personagem e quadro da assinatura oficial; o frame de 98,7 s mostra a entrada suave da vinheta. Fonte compartilhada: `miolonario/branding/encerramento/segue-miolonario.mp4` (SHA-256 `89079fc8b66870e526b57add4c8b99da0b64d90856b0e41edc8ec1e13e778698`).
- Legibilidade e enquadramento verificados por snapshots; a cena 85 s usa oclusão como passagem por profundidade, sem afirmar efeito real.
- Revisão em velocidade normal com audição humana: **pendente** (frames estáticos não substituem assistir/ouvir o MP4). Não declarar aprovação temporal ou artística humana.

## Aprendizados específicos

Um cenário urbano com parede física 3D e personagem 2D billboard exige afastar a câmera para manter os dois no mesmo frame vertical; um check sem erro não detecta personagem truncado nas bordas. A ressalva científica deve ser comunicada no próprio frame, além da última frase narrada.
