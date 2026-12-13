# WorldStage 3D

Use quando o personagem precisa manter o desenho plano e atuar num espaço com perspectiva, paralaxe e oclusão reais. Three.js resolve cenário e câmera; GSAP coreografa poses; HyperFrames faz seek, snapshots e exportação.

## Protótipo

[Projeto isolado](../videos/worldstage-test/): plano único vertical (720 × 1280, 30 fps, 5 s), sem áudio. Uma sala editorial em verde mineral e areia enquadra gestos dos braços com elevações laterais dos pés. A câmera desliza em direção ao eixo frontal para expor as duas paredes e as diferenças de profundidade.

Da raiz do repositório, com as dependências existentes:

```sh
P=miolonario/videos/worldstage-test
node "$P/prepare.mjs"
npm run check -- "$P"
npx --no-install hyperframes@0.10.15 snapshot "$P" --at 0,1.4,2.5,3.5,4.966667 --no-end --no-browser-gpu
npx --no-install hyperframes@0.10.15 render "$P" --fps 30 --workers 1 --no-browser-gpu --strict --output out/worldstage-3d.mp4
```

`prepare.mjs` usa GSAP local, prepara o SVG canônico sem alterá-lo e guarda uma cópia local do Three.js 0.184.0 (MIT) usado pelo componente `three-orbiting-cards`. A primeira preparação precisa de acesso ao CDN para baixar Three.js; a composição preparada carrega arquivos locais.

## Reutilização

- `svg-billboard.mjs` transforma os `path`, `rect` arredondados e `ellipse` da fonte em `Path2D`, mantendo hierarquia, traços herdados e ordem de pintura. A arte permanece editável no SVG. A cada seek, os vetores são repintados com as rotações atuais em uma textura RGBA a 2× sobre um plano transparente. Não há sequência de imagens nem decalque rígido.
- Dimensione a margem da textura pelas poses extremas. Com os braços estendidos, as mãos saíram do `viewBox` de repouso em 1,4 s e 3,5 s; 104 unidades transparentes por lado resolveram o corte sem mudar a escala do ator.
- `shot.mjs` define os pivôs no sistema do `viewBox`: ombros dentro do volume da manga, cotovelos e joelhos na sobreposição dos segmentos, quadris sob o casaco. Ajuste os ângulos após inspecionar a junta; o original tem sobreposições curtas e não é um rig para dobras extremas.
- Coloque a origem do ator na sola (829 no SVG original, incluindo contorno). O plano gira só em Y, mantendo a vertical e a altura dos pés; a arte não recebe luz 3D para preservar as cores. Uma sombra difusa no chão ancora o plano sem escurecer o desenho.
- Use uma timeline raiz pausada. Atualize câmera, textura e WebGL juntos após a avaliação da pose. A renderização não depende do frame anterior. Mantenha a câmera perto da altura do personagem: vistas muito altas expõem o plano.
- O leitor deliberadamente cobre a geometria e a pintura do SVG oficial, sem ser um renderizador SVG genérico. Para outro personagem, valide recursos como transformações, máscaras e gradientes antes de reutilizar. Não há IK, piscada ou lip sync neste teste.

O catálogo ofereceu referências de órbita e cartões; a sala e a leitura da rig foram feitas para este caso. No teste fora de ordem em Chrome headless, voltar a 0 s e 1,4 s produziu pixels idênticos. Os snapshots 0, 1,4, 2,5, 3,5 e 4,967 s cobrem repouso, transição e extremos. A revisão em velocidade normal fica com o responsável pelo canal.
