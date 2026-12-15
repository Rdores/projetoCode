# Miolonário · Por que tantos aviões evitam o Himalaia?

Produção vertical 720 × 1280, 30 fps. Narração aprovada pelo texto fornecido e sintetizada com `gemini-3.8-flash-tts`, Charon, **85,670 s**; duração da composição **86,2 s**.

## Operação

- `index.html`: composição principal e trilhas.
- `compositions/`: dez cenas editáveis e uma faixa única de legendas; `build.py` é a fonte das cenas geradas.
- `assets/narracao.wav` / `assets/narracao.json`: áudio original e timestamps palavra a palavra.
- `score.py`: síntese de trilha e efeitos originais.
- `FONTES.md`: pesquisa, direitos e limites dos mapas.

Reprodução: `.venv/bin/python miolonario/videos/avioes-himalaia/build.py`, com Python isolado do repositório. Depois, na pasta deste vídeo, executar os comandos HyperFrames conforme launcher da skill.

## Estado artístico

**Versão de visualização editorial, não aprovação artística final do briefing 3D.** A abertura e o encerramento combinam fotografia NASA/domínio público e avião vetorial esquemático. O mapa desenhado identifica regiões de modo simplificado; não é mapa georreferenciado nem malha SRTM. A cabine, máscaras, pulmões e ventos são diagramas explicativos, não modelos fotorealistas/3D. O vídeo evita afirmar que sobrevoos são universalmente proibidos. Nenhum aeroporto real foi promovido a alternativa operacional sem validação.

As referências de texto pequenas próximas às bordas são notas de fonte/escopo, não legendas críticas. O gate temporal (assistir e ouvir o MP4 inteiro em velocidade normal) exige revisão humana se o agente só consegue amostrar frames e áudio numericamente.
