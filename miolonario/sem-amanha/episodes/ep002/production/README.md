# Continuidade · EP002

Executar em `miolonario/sem-amanha/episodes/ep002` de um checkout completo. Dependências: Node 24, `npm ci` na raiz (GSAP 3.15.1), Chrome headless shell 158.0.8127.107 e `puppeteer-core` 25.19.0 (detectado no cache npm ou indicar `CHROME` e `PP`, diretório de módulos), FFmpeg/ffprobe. Python apenas no ambiente `.venv` do projeto. O servidor de captura é local e temporário. Não chamar TTS para retomar.

```sh
node production/prepare.mjs
node production/dependencies.mjs
node production/capture.cjs restore
```

`prepare` resolve os GLBs, o pacote Three/GLTFLoader/SkeletonUtils versionado e o GSAP. `dependencies.json` contém os hashes SHA-256 da cena e insumos. A página `index.html` monta `scenes/main.mjs`; aguardar `window.__hf.buildReady.episode` ou `window.done`. O host lê `production/last-state.json` e injeta o objeto em `window.resume(estado)`. A função `restore` de `last-scene.mjs` reavalia texturas, skin e materiais no tempo exato, restaura os 4.838 nós locais, a lente e as luzes e devolve o palco Three vivo (world, cam, d, c, A, B, ending, set, g, lot, left, right, renderer). O novo take deve assumir o controle desses objetos após `resume`; não avançar o relógio antigo, que corta para preto. No teste em novo processo, a busca desloca a cena para outros tempos antes de restaurar e exige igualdade binária do PNG. `save` gera o checkpoint e deve ser usado somente para uma nova revisão deliberada. O frame 4079, aos 135,966667 s, precede o preto e a votação. Escolha pendente, sem destino da criança definido.

## Proveniência e montagem

Referência: `e93b6f489aac5a6eedbe87916be7a5594f2a8514:out/sem-amanha-ep001_v04.mp4`, quadro 4019 em `ep001.png`. Na ausência de save V04, usei `film/routes`, `pov`, `acting` e `sets` da mesma árvore. Posição inicial aproximada de Lucas (18,35; −1,979; 38,89), FOV 73°, alvo (16; −2; 41,67), Dante (15,8; −3,6; 39,26), Clara (17,46; −3,6; 37,55); gestos iniciais estimados. P1 x=14, janela x=20, P2 gira em (16,74; −3,6; 41,74) e fecha automaticamente. O apoio e a avenida vêm de `sets.mjs`, com abertura de vão para a P2. Não há GLB independente de Dante na V04: `actor(0)` veste a malha de Lucas, `actor(1,true)` veste Clara. Braços de Lucas extraídos de `pov.mjs`. Configurações e caminhos em `scenes/v04`, `locations`, `auto`, `end` e `move`. Novos modelos paramétricos são dependências executáveis, sem achatamento da hierarquia das portas, dos elementos faciais ou das mãos.

Os 26 cortes de `audio/falas.json` vêm de quatro originais em `audio/original`. Gemini 3.8 Flash TTS disponível; não houve modelo 3.2 na listagem da chave. Provas de Puck e Zephyr, medianas de F0 aproximadas de 273/279 Hz em trechos sonoros; Puck manteve a frase de teste na transcrição e apresentou separação do registro de Clara (235 Hz). Escolha técnica, sem avaliação auditiva. Não houve transposição de pitch. Ver direções nos JSONs dos mestres. A leitura inicial de direções em texto livre foi descartada e refeita com metadados. Whisper small para alinhamento e reconferência; ASR pode omitir, duplicar ou inventar palavras no silêncio (por exemplo, nenhum diálogo de 108,98 a 109,82 s). Fontes de verdade: `roteiro.md`, WAVs e offsets dos cortes. `audio/edit.py` extrai cortes e envelopes; `audio/mix.py` gera stems, mix estéreo e `cues.json`; `production/dialogue.py` inspeciona o stem de voz. Original, foley e ambiente preservados. Não há trilha; a pausa final é intencional.

12 arquivos recebidos conferidos por SHA-256 e decodificação; 10 utilizados conforme autorização declarada no catálogo `../../library/audio/recebidos-catalogo.json`. Complementos Freesound CC0 em `audio/foley/cc0.json`. Trinco, fechamento, vibração e toque de tela da biblioteca autoral; cadência eletrônica de falha gerada em `mix.py`. Dois recortes da partida a frio, terceira ignição, motor em marcha lenta, risada breve e choro de foley. Fotos de contato/crachá renderizadas com os mesmos modelos em cena, sem fotografia externa.

## Reproduzir e conferir

```sh
node production/routes.mjs
node production/capture.cjs qa
bash production/run.sh 0 4410
bash production/encode.sh /tmp/opencode/revisao.mp4
../../../../.venv/bin/python production/verify.py /tmp/opencode/revisao.mp4
```

Intervalos de captura [início,fim) em frames. A montagem original usou lotes e retomadas da captura WebGL direta da V04; a timeline GSAP e a captura avaliam a mesma função de tempo. Para uma revisão use uma pasta de frames vazia em `FRAMES` terminada em `/`. `retakes.json` registra os intervalos do último passe de contato. Evitar sobrepor a entrega existente. O relatório de verificação descreve o MP4 codificado e mede correlação de áudio contra o mix nos 26 intervalos. Ler `REVIEW.md` para limites.
