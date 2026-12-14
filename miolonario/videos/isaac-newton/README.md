# Miolonário · Isaac Newton

Produção vertical: 720 × 1280, 30 fps, MP4 H.264. O texto de `roteiro.txt` é a locução integral; cada parágrafo abre uma cena. Cortes só ganham tempo após o alinhamento da locução.

## Preparar a locução

Da raiz do repositório, com `GEMINI_API_KEY` configurada:

```sh
.venv/bin/python miolonario/videos/isaac-newton/preparar_audio.py
```

Para alinhar uma gravação aprovada, acrescente `--input-audio caminho/voz.wav`. O script chama o pipeline oficial e grava `assets/voz.wav`, `assets/voz.json` (timestamps de palavras) e `assets/cenas.json` (cortes propostos em quadros). Confira a atuação e as viradas com a faixa real. Se a transcrição falhar depois de o WAV ser salvo, execute novamente com `--input-audio miolonario/videos/isaac-newton/assets/voz.wav`; isso preserva o áudio. `--reuse` recalcula os cortes do JSON existente.

Nesta montagem, Charon faz toda a locução. Foi usada uma tomada separada para as duas frases iniciais, e a transcrição foi refeita após a montagem. As legendas usam a grafia do roteiro e os tempos da transcrição. A trilha e os efeitos são originais, gerados por `score.mjs` sem amostras de terceiros.

## Editar e exportar

Com as dependências do repositório instaladas, `node miolonario/videos/isaac-newton/build.mjs` prepara o runtime, a trilha e o `index.html` a partir dos tempos salvos. O primeiro build pode baixar o Three.js fixado pelo WorldStage. Edite `composition.html.in` para alterações estruturais, `newton.svg` para o desenho, `world.mjs` para pivôs e cenário, e `shot.mjs` e `ink.mjs` para movimento e grafismo. O leitor do protótipo é copiado sem alterações pelo build.

```sh
P=miolonario/videos/isaac-newton
node "$P/build.mjs"
npm run check -- "$P" --no-browser-gpu
npm run render -- "$P" --fps 30 --no-browser-gpu --strict --output out/isaac-newton.mp4
```

## Mapa de direção

Traço escuro arredondado, fundos luminosos, contraste entre o vermelho da maçã e os verdes/cianos, creme no figurino e amarelo quente na luz. O Newton adulto usa cabelo castanho comprido e traje inglês do século XVII; o infantil conserva os traços familiares com proporções e roupa próprias. Reaproveitar o compilador de billboards do WorldStage, com pivôs e desenho próprios.

| Cena | Ação, câmera e passagem |
| --- | --- |
| s001 · Pomar | WorldStage: aproximação ao galho, tilt acompanhando a queda e reação em pose articulada. Inscrição discreta “Lenda popular”. A maçã cruza a lente para abrir a memória. |
| s002 · Inglaterra | Travelling até a casa com berço e cadeira vazia; “Inglaterra · 1643” integrado ao espaço. A moldura da janela conduz ao batente da infância. |
| s003 · Infância | Primeiro plano do menino; a mãe se afasta no fundo. Um gesto que começa criança termina com o jovem no mesmo enquadramento. |
| s004 · Fazenda | Atuação frontal em 2D: ferramenta perde a atenção de Newton para o livro; o livro cruza o quadro e abre Cambridge. |
| s005 · Cambridge | Entrada com câmera em perspectiva; portas se fecham sobre o eixo do travelling. Rua esvaziada e tipografia editorial comunicam a peste. |
| s006 · Descoberta | De volta ao pomar: caderno, observação e tentativas antes do diagrama. Match cut da maçã para a visão orbital. Seta radial aponta ao centro da Terra, vetor de velocidade segue a tangente; indicar esquema fora de escala. |
| s007 · Universo | Recuar da Terra à órbita em torno do Sol, mantendo a Terra identificável na mudança de escala. Nome só na revelação falada. Retomar a maçã pela forma circular no fechamento. |

Catálogo consultado: `match-cut` e `iris-reveal` oferecem gramáticas para a passagem circular; `locked-nucleus-orbit` serve de referência de timing. O diagrama precisa manter os vetores físicos separados da coreografia decorativa.
