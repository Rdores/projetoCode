# Biblioteca autoral Miolonário

- Personagem SVG editável: ../personagens/miolonario/miolonario-rig.svg (arte aprovada; rig ainda precisa de testes).
- Avatar SVG: avatar.svg.
- Efeitos sonoros: sfx/generate.py (gera oito WAVs localmente).
- Guia de desenho: ../direcao/ESTILO-SVG.md.

## Exportar PNGs
Com CairoSVG instalado, execute a partir da raiz:
```sh
python -m cairosvg miolonario/assets/avatar.svg -o miolonario/assets/avatar.png
python -m cairosvg miolonario/personagens/miolonario/miolonario-rig.svg -o miolonario/assets/miolonario-rig.png
python miolonario/assets/sfx/generate.py
```
Prefira SVG para animação, PNG para prévias. Não confunda referências externas com assets autorais. Não trate o rig como validado sem testar articulações e expressões. Não é obrigatório usar o personagem em todas as cenas.
