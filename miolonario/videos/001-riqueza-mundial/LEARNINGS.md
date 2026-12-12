# Aprendizados — Miolonário 001

**Objeto:** MP4 entregue em `ae581dd` (`out/miolonario-001-riqueza-mundial.mp4`, SHA-256 `2bb25a45769e3647c26a3611ddb2c2c2df5a07f1cf14830f348f02c1bc5e398d`) e fonte correspondente. Evidência: código, checks, matrizes SVG e quadros extraídos do MP4. Não houve revisão audiovisual contínua em velocidade normal; juízos de ritmo e naturalidade sonora exigem revisão humana.

## 1. Principais erros de produção e causas

- **Validação técnica veio depois de montar as 20 cenas.** O primeiro runtime registrou 20 erros: o script procurava o SVG em um wrapper que o compilador remontava. `data-scene-svg` corrigiu a seleção. Outro acesso literal a `seller-r/head` interrompeu a cena da rua (`reading 'dataset'`); `targetsFor` corrigiu a resolução de partes. São erros de integração, não de direção artística.
- **Styleframe integrado não validado antes da animação.** Elenco, casas, piso e objetos foram concebidos sem um contrato comum de contato, escala e camadas. Animações e ajustes tipográficos foram aplicados a cenas cujo espaço ainda não estava resolvido. Check verde verifica execução, contraste e limites, **não** valida se pés apoiam no chão nem se uma fachada é coerente.
- **Sobreposição e acabamento:** títulos/legendas disputaram áreas com objetos, cabelo e acessórios estavam fora do grupo da cabeça em algumas poses, e a mesa inicialmente não tinha pernas nem sombra. Hierarquia do rig e mesa foram corrigidas no segundo render; ajustes de leitura móvel e CTA foram correções necessárias, não prova de que toda iteração foi desperdício.
- **Desvio estético plausível:** casas, torres, caixas e ruas receberam faces laterais, tampos inclinados e sombras pseudoisométricas mesmo quando o 2D Rig pedia leitura cartoon frontal. A geometria adicional multiplicou arestas a reconciliar e enfraqueceu a unidade visual. É avaliação artística apoiada nos quadros e no SVG, não demonstração de que perspectiva 3D seja sempre errada.

## 2. Por que alguns personagens/objetos parecem flutuar e o espaço falha?

- `place(x,y,scale)` (`src/art.mjs:13–14`) só aplica translação/escala; não conhece solas, piso, telhado, porta ou apoio. `shadow()` (`:38`) desenha uma elipse local; a ordem de pintura depende da concatenação de strings, não de oclusão semântica. Rig e cenário podem se mover juntos mantendo contato errado. **Nem todos os personagens flutuam:** a sala de aula tem piso, professor e sombra coerentes; a ficha toca visualmente a mão na divisão, embora sem vínculo geométrico.
- **Gancho:** as solas de Vera caem sobre a fachada da cobertura, cerca de 43 px abaixo até do extremo inferior do telhado; o tween do conjunto preserva esse erro. **Inventário:** a base da torre repousa cerca de 22 px acima da plataforma após o bounce. Esses casos foram confirmados por coordenadas transformadas e pixels do MP4, não apenas por impressão visual.
- **Rua:** a faixa pintada, o eixo do trapézio e as fileiras de casas usam referências distintas; casas dos dois lados repetem o mesmo sentido de extrusão. Compradora desloca-se sem ciclo de pernas/reescala; sombra acompanha o rig, não um chão parametrizado. **Ponte:** solas da viajante ficam bem abaixo da borda superior da margem; a ficha final não acompanha uma trajetória presa ao tabuleiro. Uma porta da cena familiar abre com `scaleX` sem resolver parede, soleira e piso.
- Em `house()` e `tower()`, arestas que pretendem sugerir uma mesma profundidade não convergem de modo consistente; isso pesa quando o desenho promete volume, mas **não** é defeito obrigatório em pictogramas planos. O requisito correto para 2D Rig é identificar chão, paredes, portas, telhados, assentos e superfícies de apoio, com contato e oclusão legíveis — não simular um mundo tridimensional.

## 3. Por que os mesmos arquivos foram alterados repetidamente?

- `src/art.mjs`, atos, `src/rigs.mjs`, `assets/motion.js` e `src/build.mjs` concentram geometria, direção de cena, hierarquia, seleção de alvos e montagem; corrigir uma pose, apoio ou faixa de texto atravessa camadas. A primeira folha aprovava o elenco isolado, não a interação personagem–cenário. Faltou um gate artístico de quadro completo antes dos tweens e do export.
- Parte da repetição foi **retrabalho evitável** (apoiar objetos e personagens depois de animados, consertar seletores tardiamente); parte foi **verificação produtiva** (check, snapshots, closes, correção de safe area e segundo render para conferir juntas/mesa). Limites do CLI e de captura também exigiram contornos. Sem telemetria confiável de tokens ou registro completo de todas as edições, não há porcentagem defensável de desperdício.

## 4. Técnicas que funcionaram e devem ser preservadas

- **Personagens aprovados:** silhuetas, expressões, pivôs e hierarquia de partes; manter identidade visual do elenco. Bia segura o celular no antebraço; boca e pálpebras do professor têm camadas independentes. Não redesenhar elenco para resolver cenário.
- **Sala de aula aprovada:** janela, luz, rodapé, piso, quadro, professor e sombra compartilham uma composição espacial legível; câmera comum e atuação do encerramento servem de referência **de integração**, não de obrigação de profundidade. Gráficos, contagem progressiva, escrita no quadro, pausa na fenda, cortes narrativos e alguns movimentos aprovados devem permanecer como repertório.
- Timelines GSAP seekable, IDs de partes, WAVs sincronizados, legenda de palavra ativa, SFX pontuais, inspeção de frames do MP4 e checks detectaram defeitos reais. Entrega: 720×1280/30 fps, 3.998 quadros, nenhum quadro uniforme; check final sem erros (37/37 amostras de contraste), mas com 20 avisos de layout e um de placas pequenas. Isso **não** equivale a aprovação espacial ou temporal.

## 5. Ferramentas reutilizáveis de maior impacto (propostas; não implementadas aqui)

1. **Contrato de cena 2D plana, prioritário:** `Scene2D` com faixa de chão, parede, soleira, telhado, tampo e assento nomeados; `placeOn(anchor, footOrBase)` posiciona por ponto de contato. Entrada: objetos com âncoras locais e cenário com pontos/linhas de apoio; saída: transformações determinísticas e aviso de distância de apoio. Não precisa de eixo Z nem de câmera 3D.
2. **Camadas/oclusão declarativas:** fundo → arquitetura posterior → atores/objetos → arquitetura frontal → tipografia; máscaras de porta, mesa e corrimão quando necessárias. Testes amostram solas, bases, sombras e atravessamentos em tempos-chave; exceções explícitas para ficha suspensa ou composição simbólica.
3. **Kit arquitetônico cartoon parametrizável:** fachadas frontais, paredes, telhados orgânicos, portas com vão/soleira, chão, mesas e assentos com medidas, paleta sólida e contorno comum. Profundidade/perspectiva somente quando a direção a escolher e após prova de estilo. Menos faces, vértices, transformações e sombras **tendem** a reduzir SVG, variantes e prompts corretivos; não há medição suficiente para quantificar economia de tokens.
4. **Gate antes de animar + regressão visual:** styleframe de personagem, apoio, fundo, camada, legenda e objetivo didático por cenário; comparar frame planejado com snapshots e MP4 nos contatos e cortes. `miolonario/engine/` chegou ao remoto **depois** do episódio e é experimental: já inclui protótipos de âncoras e `Scene2D`, mas não foi integrado nem validado visualmente neste filme; testar seus limites antes de promovê-lo. Para 3D, manter validações específicas separadas; 2D Motion pode reutilizar camadas e âncoras sem exigir arquitetura de fachadas.

## 6. O que faltou no roteiro visual

- Para cada trecho: tempo da fala/ação e corte, **objetivo didático**, tipo de enquadramento e câmera motivada, plano de fundo, linguagem escolhida (frontal plana ou perspectiva excepcional), paleta/luz e contorno, referência de escala, ponto de apoio de pés/objetos, piso/parede/porta/tampo e ordem de camadas.
- Também faltaram trajetória e pose inicial/final, vínculo da ficha à mão/ponte, regra de sombra, transição, texto e área segura, SFX e critério visual de aceite. Um frame integrado por tipo de ambiente e um teste curto de contato teriam exposto os erros sem impor tridimensionalidade aos cenários.

**Limite da auditoria:** medidas espaciais acima referem-se a casos identificados, não a uma condenação de todas as 20 cenas; ritmo, atuação e impacto didático contínuo precisam de apreciação humana do vídeo com áudio.
