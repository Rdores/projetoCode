# Sem Amanhã · O banco vazio · continuidade da V01

Dia 1. Abrir no checkout completo, em `miolonario/sem-amanha/episodes/ep003`. Versão de partida: `77aaed7`; o estado do estacionamento é o da produção `2c6ef05`, quadro 4079. O documento preserva o motor ligado e a porta aberta. O fechamento da porta não é uma nova ignição.

## Retomada

1. Node 24, dependências da raiz (incluindo GSAP), FFmpeg e Chrome headless shell com WebGL. Usar `node production/prepare.mjs` para resolver GLBs, módulos do palco e save anterior em `assets` e `base` locais. O comando também reconstrói o HTML da duração gravada. Não é preciso sintetizar, transcrever nem remixar para retomar.
2. Servir `index.html` por HTTP local. Aguardar `window.__hf.buildReady.episode`. Injetar como objeto `window.resume(estado)` com `production/last-state.json`. O retorno contém cena `city`, câmera `eye`, sedã `A`, Dante `d`, Clara `c`, celulares `cell` e `own`, `renderer` e `ctx`. Assumir esse palco antes de avançar; o próximo plano do episódio corrente é a votação.
3. O save contém 4.827 transforms em pré-ordem, posição local, quaternion, escala e visibilidade. A restauração reavalia a função de tempo **no quadro 5147**, aos 171,5667 s, para reconstruir também materiais, pele, telas e luz. As poses são referência, não um arquivo de edição de animação. `node ../ep002/production/capture.cjs restore` usa a captura compartilhada, solicita seeks fora de ordem e compara o PNG do novo processo a `last-frame.png`. `save` grava novamente; reservar para revisão.

No take da rua, eixo Y para cima, +Z à frente, +X à esquerda de Lucas. Origem solidária ao sedã vermelho AVA • 4162; rua se desloca em −Z. A distância integrada no trecho de viagem é 780,775 m; faltam 9,2 m para o início da ilha, em movimento muito lento, **sem conversão**. Referencial da rua após elipse de montagem, não georreferenciado ao campus. Dante ao volante, Lucas no banco dianteiro direito, Clara atrás, assentos vagos. Portas fechadas, reserva acesa, rádio ligado, sinal interrompido. O aparelho da mulher ficou no estacionamento; não confundir com o de Lucas.

## Acontecimentos e vínculos

- B do EP002 confirmada. A mulher se volta para o impacto. Não há nova fala da criança, localização ou destino confirmados.
- Lucas e Dante, amigos, tentam se recompor. O argumento prático de Dante não dissolve a culpa do amigo. Clara relata uma hipótese sobre o processamento visual daquela mulher; não há prova ou regra geral. Clara e Lucas compartilham a preocupação com as mães.
- O boletim local menciona o ginásio e perde o sinal antes de concluir a informação de acesso. A voz recebida por Clara menciona a farmácia da praça e orienta que não vá. Não sabemos o estado posterior de ninguém. Clara quer passar lá; Dante teme comprometer a volta. A retransmissão ficcional menciona Recife, não identifica a cidade do trio.
- A: seguir para o ginásio e buscar abrigo e ajuda. B: ir à farmácia e tentar buscar a mãe de Clara. Resultado pendente.

## Fontes e som

- `scenes/main.mjs` importa a cena e a restauração do EP002, anima o estacionamento e transfere os atores e o carro para a rua. `cabin.mjs` dirige câmera, telefones, mãos e expressões; `avenida.mjs` integra deslocamento e cria quarteirões modulares e bifurcação. `ui.mjs` reutiliza a arte canvas de `ep002/scenes/choice.mjs`, substituindo apenas a redação da votação final. O relógio, o título e a linha vermelha da abertura derivam da mesma identidade. Sem assets de terceiros adicionados aos modelos da série.
- `audio/original`: seis originais Gemini 3.8 Flash TTS, um por voz, com identificação, direção e palavras do Whisper small. Lucas/Zubenelgenubi, Dante/Fenrir, Clara/Leda. Mãe de Clara/Sulafat (45, íntima, cautelosa); locutor/Orus (40, emissão firme); repórter/Aoede (32, sotaque recifense solicitado, sem imitação). Não chamar `audio/voices.mjs` para simples reprodução.
- `audio/edit.json`: offsets medidos, texto dramático e posição dos 36 cortes. Pausas dos masters e ASR conferidas em conjunto: a marca inicial de “Lucas” na transcrição, por exemplo, é tardia em relação à energia real. `scenes/cues.mjs`: envelopes a 30 Hz para a boca. `production/dialogue-asr.json`: nova transcrição do stem editado; não substituir o roteiro por reconhecimento automático.
- `audio/mix.py` e `audio/cues.json`: posição, recorte, banda, ganho, panorama e sala por evento. Ver `../../library/audio/recebidos-catalogo.json` (12 hashes e decodificações verificados com `../ep002/audio/check.py`; licença conforme declaração do produtor), `../../library/audio/wav` (efeitos autorais), `../ep002/audio/foley/cc0.json` (idle, knock, laugh). Respiração próxima filtrada, ruído remoto, passos e portas, marcha lenta mais rotação e rolamento sintetizados. Faixa indicada ausente neste checkout e sem licença demonstrada. Em seu lugar, composição instrumental original no mixer, notas amortecidas sobre quintas sustentadas, 16–34 s. Volta progressiva de motor e pneus antes da câmera próxima e do POV. Sem amostras musicais externas.

## Reprodução

```sh
# Opcional: recriar cortes e stems com o ambiente Python isolado da raiz
../../../../.venv/bin/python audio/edit.py
../../../../.venv/bin/python audio/mix.py
../../../../.venv/bin/python production/dialogue.py
node production/prepare.mjs
# Captura por tempo absoluto; puppeteer-core detectado no cache npx ou via PP.
# CHROME pode indicar o shell local. FRAMES deve terminar em /.
export FRAMES=/tmp/opencode/ep003-revisao/
mkdir -p "$FRAMES"
node ../ep002/production/capture.cjs 0 5358
bash production/encode.sh /tmp/opencode/ep003-revisao.mp4
```

`production/encode.sh` recusa destino existente. `verify.py` decodifica o filme completo, compara o áudio AAC de cada intervalo com o mix, mede o piso de luminância e grava `verified.json`. A captura JPEG usa o mesmo `frame(t)` do relógio GSAP, sem reprodução em tempo real.
