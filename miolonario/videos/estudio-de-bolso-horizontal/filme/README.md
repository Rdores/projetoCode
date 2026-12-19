# Criei vídeos com IA usando um celular fraco. (DE GRAÇA)

Filme horizontal do Miolonário, 13 cenas. A composição de cinco segundos continua na pasta-pai. O longa usa o modelo do Nokia do teste e possui seus próprios roteiro falado, arte, personagem, trilha, efeitos e montagem.

## Código de produção

- `roteiro.tsv` e `SPEC.md`: texto, elenco e mapa audiovisual.
- `audio.py`: transcrição local, pausas editoriais, envelopes da atuação, ganhos e montagem por take.
- `voz.mjs` e `split.py`: locução em lotes e corte pelos inícios transcritos. `voz.mjs` gera apenas as falas das cenas 8–13 que estiverem ausentes.
- `build.mjs`: prepara o projeto HyperFrames para render. `filme.mjs` dirige os 13 blocos em uma timeline GSAP pausada. `early.mjs`, `middle.mjs` e `last.mjs` contêm os planos; `actor.mjs`, a rua em perspectiva 2.5D e o rig vetorial.
- `mix.mjs`: trilha e efeitos originais, exportados em stems separados.

O material autorizado de Isaac Newton vem de `out/isaac-newton-com-encerramento.mp4`: pomar a partir de 67,5 s e órbita a partir de 84 s, sem o áudio original. A apresentação preserva o formato vertical do original.

## Montagem local

No diretório `voz/` da área de trabalho, coloque os WAVs já aprovados, com nomes que correspondam aos IDs do roteiro. As cenas 1–7 usam os takes Achird e Puck do Gemini 3.8 Flash TTS; para esta produção, o Flash-Lite gratuito foi autorizado para as cenas 8–13, mantendo Achird. Não há credenciais ou chamadas de TTS no projeto renderizável.

Da raiz do repositório, com a `.venv` e as dependências existentes:

```bash
P=miolonario/videos/estudio-de-bolso-horizontal
W=/tmp/opencode/bolso-filme
node "$P/prepare.mjs"
.venv/bin/python "$P/filme/split.py" "$W"
.venv/bin/python "$P/filme/audio.py" "$W"
node "$P/filme/build.mjs" "$W"
```

O projeto compilado fica em `$W/projeto`. Valide com HyperFrames 0.10.52 e renderize `index.html` a 30 fps. Snapshots, stems e intermediários ficam na área de trabalho, fora do Git.
