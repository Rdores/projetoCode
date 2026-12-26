# Tá difícil · Miolonário

Vídeo autoral vertical. Composição isolada em `index.html`, com roteiro e narração próprios. Referência de produção: `miolonario/briefs/2026-12-26-celular-2gb.md` em `c11b912`. `roteiro.txt` contém toda a narração aprovada.

## Edição e exportação

- `composition.html.in` define palco, tipografia e mídia; `build.mjs` lê a transcrição e grava `index.html` e `cues.json`.
- `motion.js` controla câmera, cortes, planos e realce de palavras em uma timeline GSAP pausada. A carcaça do celular usa planos com profundidade e perspectiva CSS 3D; a bancada é uma reconstituição, sem modelo de aparelho identificável.
- `assets/voz.wav` é a tomada original, Gemini 3.8 Flash TTS / Charon. O estilo de interpretação enviado ao Gemini e a transcrição do faster-whisper estão em `assets/voz.json`. O áudio original permanece separado do som de cena.
- `sound.py` gera a trilha original e o Foley de acordo com as deixas da montagem. Os trechos de filmes anteriores foram importados sem suas faixas de áudio.

Da raiz do repositório:

```bash
P=miolonario/videos/celular-2gb
HF="$HOME/.config/opencode/skills/hyperframes/scripts/plugin-cli.mjs"
npm run build --prefix "$P"
.venv/bin/python "$P/sound.py"
npm run check --prefix "$P" -- --no-browser-gpu
node "$HF" --cli-version 0.10.75 render "$P" --quality delivery --strict \
  --no-browser-gpu --no-best-effort -o /tmp/opencode/celular-2gb-hyperframes.mp4
```

A masterização do MP4 soma os stems WAV com o ganho de voz da composição (0,88), normaliza o mix a −16 LUFS / teto de −1,5 dBTP, codifica AAC estéreo e mantém a imagem H.264 sem recodificar.

```bash
ffmpeg -n -i /tmp/opencode/celular-2gb-hyperframes.mp4 \
  -i "$P/assets/voz.wav" -i "$P/assets/som.wav" \
  -filter_complex '[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.88[voice];[voice][2:a]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=8,aresample=48000[mix]' \
  -map 0:v:0 -map '[mix]' -c:v copy -c:a aac -b:a 192k \
  -movflags +faststart out/ta-dificil-celular-2gb.mp4
```

## Origem visual

| Arquivo | Origem no acervo do projeto |
| --- | --- |
| `orbita.mp4`, `orbita-detalhe.mp4` | `out/isaac-newton-com-encerramento.mp4`, a partir de 84 s; dois enquadramentos |
| `pomar.mp4` | Mesmo render, a partir de 67,6 s |
| `riqueza.mp4` | `out/miolonario-001-v3.mp4`, a partir de 5 s |
| `skincare.mp4` | `out/ciencia-do-skincare-v02.mp4`, a partir de 184 s |
| `micela-a.jpg`, `micela-b.jpg` | Quadro em 85 s, `out/ciencia-do-skincare.mp4` e `out/ciencia-do-skincare-v02.mp4` |
| `micela.mp4` | `out/ciencia-do-skincare-v02.mp4`, a partir de 84,8 s |
| Caixa de código | Trechos de `miolonario/videos/ciencia-do-skincare/shot.mjs`, com cortes indicados por reticências |
| Fonte e animação | Space Grotesk do projeto Riqueza mundial; GSAP da dependência local |

O vídeo mantém as alegações do roteiro em primeira pessoa. O acervo confirma que os renders e o código existem; não confirma a RAM física do aparelho, quais ferramentas foram gratuitas em cada produção nem as métricas de alcance. O fluxo animado mostra o ambiente remoto e não sugere que o celular tenha processado os renders localmente.
