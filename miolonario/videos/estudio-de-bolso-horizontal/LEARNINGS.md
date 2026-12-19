# Revisão do teste de cinco segundos

- **0–1,48 s:** o desenho muda em três tratamentos (tinta texturizada, cromo e editorial). As máscaras complementares preservam a direção da transformação e evitam sobrepor as fontes na mesma região.
- **1,62–2,40 s:** o quadro de seleção é desenhado a partir da caixa SVG medida uma vez e compartilha a transformação da palavra até o controle de excluir.
- **2,72–4,40 s:** a primeira inspeção mostrou a aproximação quase toda invisível antes do plano final. A câmera passou a ganhar escala em dois trechos, e o ponto passou a permanecer visível até o início da revelação. Conferido entre 2,67 e 4,33 s nos quadros do MP4.
- **3,58–5,00 s:** cabos e pulsos usam as mesmas curvas 3D. As posições são avaliadas por distância no cabo, sem depender de quadros anteriores.

HyperFrames 0.10.52: `check --samples 15` sem achados; 31 testes do repositório passaram. O primeiro destino de exportação falhou por espaço livre insuficiente no volume do workspace. O render foi feito em `/tmp/opencode` e o MP4 final foi copiado para `out/`.

`ffprobe`: H.264, 1280×720, 30 fps, 150 quadros, 5,000 s, AAC estéreo. Trinta quadros do MP4 foram inspecionados em sequência; o áudio decodificado mediu −21,9 LUFS integrados e −9,2 dB de pico verdadeiro. Reprodução em velocidade normal e escuta ainda aguardam revisão humana.
