# QA independente — versão v02

## Técnico

- Check HyperFrames: **aprovado**, 0 erros de lint, runtime, layout, contraste, craft e áudio. Restam avisos de texto secundário nas bordas e sobre traços de diagrama; não são legendas fora da faixa editorial.
- Quadros inspecionados por snapshot: 1 s (avião sobre fotografia), 12 s (mapa esquemático), 21 s (cabine), 26 s (oxigênio e pulmões), 32 s (máscaras), 37 s (descida inicial sem relevo), 43,4 s (antes da revelação), 45 s (montanhas + conflito), 52 s (cadeia), 57 s (vento), 66 s/73 s (alternativas), 84 s e 85,95 s (frase final).
- Tempo de narração medido: 85,670 s. Arquivo v02 conferido com `ffprobe`: 86,200 s, vídeo H.264 **720×1280 / 30 fps**, áudio AAC, **18.187.030 bytes**; SHA-256 `c028e7e02e2a18dfec2f3ab442ad6339b8de2b27f4bbabd4dfa13e73c5846719`.
- Quadros decodificados do próprio MP4 aos 45 s e 84 s: conflito visual e encerramento presentes, sem tela preta; essas amostras não substituem revisão temporal integral.

## Gate artístico

- **Aprovado como protótipo editorial:** foco da descida e impossibilidade de descer diretamente com montanhas visíveis, distinção entre pressão e proporção de oxigênio, nenhuma rota tratada como tráfego observado.
- **Não aprovado para o briefing 3D cinematográfico:** avião é SVG vetorial, não modelo 3D; mapa é esquema não georreferenciado; não há malha DEM, cabine volumétrica, alvéolos detalhados nem aeroporto real verificado na animação. A fotografia NASA não é confundida com prova da escala do avião sobreposto.
- **Revisão temporal humana pendente:** snapshots e `ffprobe` não equivalem a assistir/escutar o MP4 inteiro em velocidade normal. Não declarar que isso aconteceu.

## Recomendação

Se a exigência de realismo tridimensional for um gate obrigatório para publicação, substituir avião e terreno por modelos com licença e levantamento DEM real; reinspecionar todas as cenas antes de chamar esta edição de versão final documental.
