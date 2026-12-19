# Estúdio de Bolso · estudo de movimento

Protótipo para aprovação: plano contínuo de 5 s, 1280×720, 30 fps.

| Tempo | Ação |
|---|---|
| 0–1,53 s | A palavra passa de tinta texturizada sobre pêssego a metal sobre lilás e depois a um desenho editorial. A órbita muda junto com a matéria. |
| 1,53–2,67 s | O cursor seleciona a palavra. A caixa usa os limites reais do texto e acompanha a retração até o controle de excluir. |
| 2,67–3,12 s | Branco, pausa, ponto. |
| 3,12–5 s | A câmera avança no espaço 3D até o Nokia. Os pulsos percorrem as curvas até os módulos. |

Arte, modelo, trilha e efeitos originais. O ensaio não tem locução nem contém trechos do longa. O catálogo foi usado para comparar `cursor-context-menu`, `kinetic-type-swap` e soluções de câmera; a interação foi desenhada para a geometria desta palavra. A cena reaproveita o padrão de GSAP + câmera Three.js do WorldStage.

Da pasta deste projeto, rode `node prepare.mjs`. O preparo copia GSAP e Three.js locais e sintetiza dois WAVs separados. Na ausência do Three.js local do WorldStage, baixa a mesma versão fixa (0.184.0, MIT). Render e visualização não dependem de acesso ao CDN após o preparo.
