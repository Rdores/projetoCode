# Miolonário · Missão impossível #01

## Projeto editável

Episódio vertical 720 × 1280 · 30 fps. `roteiro.txt` é a base falada; `voz.wav` é a interpretação Gemini 3.8 Flash TTS (Charon, narrador adulto documental com timing cômico) e `voz.json` contém o relógio medido por faster-whisper. O protagonista, chamado **Íon**, é original deste episódio; seu figurino coral com raio amarelo e capacete assimétrico não reproduz o Flash. O personagem não fala; a voz em segunda pessoa representa o espectador.

Da raiz do repositório:

```sh
node miolonario/videos/missao-impossivel-01/build.mjs
npm run check -- miolonario/videos/missao-impossivel-01 --no-browser-gpu
npm run render -- miolonario/videos/missao-impossivel-01 --fps 30 --workers 1 --no-browser-gpu --strict --output out/missao-impossivel-01-sem-vinheta.mp4
node miolonario/branding/encerramento/anexar.mjs out/missao-impossivel-01-sem-vinheta.mp4 out/missao-impossivel-01-final.mp4 --suave
```

`composition.html.in`, `shot.mjs`, `world.mjs`, `corredor.svg` e `score.mjs` são fontes editáveis. `build.mjs` reutiliza os módulos de WorldStage e SVG billboard do Isaac Newton e os assets locais licenciados do runtime. O personagem é um rig SVG com pivôs individuais para braços, cotovelos, mãos, quadris, joelhos, pés, cabeça, olhos, sobrancelhas e boca. Cidade e parede com espessura são geometria Three.js; o mergulho em escala atômica é uma representação esquemática, não uma afirmação de viabilidade física. A música e os efeitos são sintetizados localmente por `score.mjs`, sem amostras externas.

## Mapa de história

0–11 s: raio e missão; 11–24 s: corrida, colisão e falsa conclusão; 24–37 s: vibração preexistente versus calor; 37–55 s: hipótese do campo seletivo e primeira falha; 55–70 s: conservar ligações internas; 70–79 s: chão e perda de apoio; 79–91 s: corrida, salto, travessia e desativação; 91–98,6 s: recompensa e ressalva; após 98,6 s: vinheta oficial de `miolonario/branding/encerramento/segue-miolonario.mp4` (8,2 s).

Catálogo HyperFrames consultado: `echo-smear`, `whip-pan-cut` e `falling-lines`; não integrados porque o WorldStage local e a representação esquemática exigem animação por tempo absoluto e a opção WebGPU adicionaria custo de render sem clareza adicional. A vinheta oficial é preservada como asset compartilhado e não é recriada.
