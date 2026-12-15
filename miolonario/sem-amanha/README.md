# Sem Amanhã — biblioteca 3D persistente (protótipo)
Este módulo é independente das demais produções Miolonário. Não publique segredos da trama neste repositório público.
## Contrato de continuidade
- Antes de modelar, buscar em library por ID de personagem, lugar, objeto ou veículo. Reutilizar o original.
- Um ID descreve uma identidade; o estado muda por revisão ou por dados de cena. Nunca trocar rosto, dimensões, planta, cores ou localização geográfica arbitrariamente. Uma loja visitada novamente mantém planta e identidade. Uma loja destruída recebe revisão nova, não substitui o modelo anterior.
- Ao criar um lugar, personagem recorrente ou objeto relevante, registrar modelo GLB autocontido e metadados (dimensões, escala, âncoras, paleta, relações espaciais, origem e licença). Preservar também fontes editáveis e dependências necessárias em pastas da biblioteca; não tratar GLB como substituto do gerador.
- Registrar cenas com episódio, cena, IDs e revisões de ativos, transforms, data/dia narrativo, presentes, estado antes/depois, e eventos observáveis. Uma alteração de estado deve respeitar a cena anterior e o cânone aprovado. Não guardar spoilers nem dados privados aqui. O roteirista mantém o documento privado de cânone.
- Não inventar geografia para um local já estabelecido: consultar cenas e planta existentes. Antes de concluir episódio, atualizar os registros e realizar commit explícito dos arquivos pertinentes.
## Motor de figurantes
engine/characters.mjs exporta describe(id, options), crowd(id,count,options), buildCharacter(THREE,descriptor,{detail}), poseCharacter(group,tempo,estado,fase).
O ID determina aparência. Gerar uma vez e congelar descritores no manifesto. Não usar Math.random durante o render. Usar detail="far" para planos distantes; "near" para primeiros planos. Estados básicos: idle, walk, run, down. Poses dependem do tempo absoluto, não da quantidade de frames. Movimentação pelo cenário é responsabilidade da direção. Para multidões grandes, implementar instancing, culling e LOD antes de renderizar.
## Comandos (a partir da raiz)
```sh
node miolonario/sem-amanha/engine/library.mjs crowd campus-test 40
node miolonario/sem-amanha/engine/library.mjs register locations loja-001 v1 /tmp/loja.glb /tmp/metadata.json
node miolonario/sem-amanha/engine/library.mjs scene ep001 cena001 /tmp/scene.json
```
Exemplo de scene.json (dados fictícios):
```json
{"day":1,"assets":[{"kind":"locations","id":"loja-001","revision":"v1"},{"kind":"crowds","id":"campus-test","revision":"v1"}],"events":[]}
```
A CLI impede sobrescrever manifestos diferentes com o mesmo identificador/revisão, confere cabeçalho e hash GLB e verifica referências das cenas. Não é um validador completo de glTF, história ou geografia.
## Direção e validação
O agente continua diretor e modelador: ler miolonario/direcao/3D.md, selecionar câmera, luz, ação e materiais, aprimorar geometria e poses, consultar HyperFrames e validar frames reais. Não afirmar que o protótipo está aprovado. Three.js deve ser fornecido pelo ambiente chamador (não instalado por este módulo). As juntas são grupos hierárquicos, não um esqueleto skinned. Fazer um teste visual de 5 s antes de produzir episódio completo.

## Formato narrativo aprovado: primeira pessoa e múltipla escolha
- Narrativa imersiva pelo ponto de vista do protagonista. Câmera POV como padrão; mostrar mãos/corpo quando apropriado, respeitando a continuidade. Diálogos dos outros personagens acontecem no espaço da cena. Não trocar para terceira pessoa sem orientação criativa explícita.
- Cada escolha deve nascer de uma situação concreta, com opções plausíveis, custos e consequências narrativas. Exibir alternativas legíveis (A/B, ou A/B/C quando fizer sentido), sem transformar toda cena em questionário. Manter gancho forte desde o primeiro segundo.
- Shorts/Reels são vídeos lineares: não afirmar que botões desenhados são clicáveis. Possibilidade de votação pelos comentários ou outro mecanismo autorizado; regra de votação, cadência, ramificação e escolha canônica ainda dependem do autor. Não produzir múltiplos ramos completos por padrão.
- Registrar apenas decisões efetivamente aprovadas, com episódio/cena, opções, escolha canônica e consequências; alternativas não escolhidas não são fatos do universo. Nunca publicar spoilers.
## Desempenho obrigatório (metas iniciais, não benchmarks)
- Perfil vertical 720x1280, 30 fps. Começar com cena curta de 5 s, medir tempo de render e pico de memória quando possível, revisar snapshots reais. Comparar com baseline antes de ampliar complexidade.
- Carregar somente o setor visível/necessário do cenário; cidade modular por quarteirão, universidade por zonas. Descarregar recursos de cenas encerradas quando seguro para o seek; não destruir recursos compartilhados ainda utilizados. Não carregar o acervo inteiro.
- Perto: detalhe onde a câmera realmente mostra; longe: geometria/rig simplificados. Reutilizar malhas e materiais, instancing para objetos e multidões compatíveis, frustum culling, limites de sombras e luzes, texturas compactas. A função atual buildCharacter cria recursos por personagem: ainda não é instanced. Não usar 500 modelos completos simultâneos; testar progressivamente 10/25/50 figurantes e escolher limite com base em medidas.
- Meta inicial sugerida: texturas 512–1024 px para recursos comuns, 2048 px só se detalhe de primeiro plano justificar; reduzir antes de sacrificar identidade visual. Sem exigência de fotorealismo. Não usar números de desempenho como garantia sem medir no Codespaces real.
- Render determinístico: posição, poses e estado das escolhas baseados no tempo absoluto e IDs persistentes, sem aleatoriedade a cada frame. Validar seeks fora de ordem.
- Manter fontes editáveis e GLB reutilizáveis; não commitar caches, dependências, duplicatas ou renders temporários como assets permanentes.

## Identidade e elenco
Título oficial: **Sem Amanhã**. Referência editável: [referencias/titulo.html](referencias/titulo.html). Preservar tipografia em duas linhas, relógio discreto, paleta escura e traço vermelho; inserir título rapidamente sem atrasar gancho, atualizar número do episódio. [casting.json](casting.json) registra Lucas, Dante e Clara e as respectivas vozes. Validar audição antes de render.
## Áudio — exceção específica ao fluxo genérico de turnos
Para esta série, gerar um WAV original por personagem por episódio, com todas as falas daquele personagem em ordem e direção emocional adequada. Não sintetizar nomes ou IDs. Alinhar palavras e falas com timestamps reais, cortar com FFmpeg, montar diálogos na ordem do roteiro e preservar WAV original; se houver erro de atuação/alinhamento, corrigir apenas o necessário. Guardar roteiro com IDs de fala, manifests de cortes e mix final. Não estimar duração. Seguir GEMINI-TTS.md para modelo, segurança e QA. Não criar outro repositório. Usar episodes/epNNN/audio/original/, audio/cuts/, audio/mix.wav, scenes/ e production/. Cada episódio deve entregar evento ou consequência concreta, sem alongamento artificial. 

## Efeitos de sangue (3D estilizado)
O catálogo abaixo contém malhas glTF autocontidas, originais, leves, em metros, Y para cima. Carregar pelo GLTFLoader ou converter para GLB se precisar registrar uma revisão na CLI library.mjs (a CLI atual aceita apenas GLB e suas categorias existentes).
- [gota](library/effects/blood/gota.gltf): 216 triângulos.
- [poca](library/effects/blood/poca.gltf): 24 triângulos.
- [mancha](library/effects/blood/mancha.gltf): 24 triângulos.
Motor: [engine/blood.mjs](engine/blood.mjs). createBloodBurst(THREE,{seed,count,duration,origin,direction,intensity}) retorna {mesh,seek,dispose}. Adicionar mesh à cena e chamar seek(tempoAbsolutoDaCena - inicioDoEfeito) em cada avaliação, inclusive fora de ordem. createBloodPuddle(THREE,{seed,radius,color}) cria uma malha plana irregular. Compartilhar recursos quando possível, liberar os recursos após uso seguro. Limite de 36 partículas por efeito; instancing para reduzir draw calls. Sem simulação de ferimentos nem fluidos realistas. Usar respingos breves e discretos, manchas e poças pequenas; evitar close de lesões, mutilações, gore explícito e repetição gratuita. Validar visualmente no render; não prometer aprovação de Shorts/Reels.
A cartela [referencias/titulo.html](referencias/titulo.html) inclui "(minissérie interativa)" abaixo do título, sem atrasar o gancho.

## Kit inicial de produção
- [engine/wardrobe.mjs](engine/wardrobe.mjs): buildCast(THREE,id,options) para Lucas, Dante e Clara com descritores fixos; buildRole(THREE,id,role,options) para civil, militar, segurança, médico e infectados. Roles: civilian, military, security, medical, infected, infected_small, infected_large. Militar reutiliza corpo e juntas originais, textura procedural 32×32 e acessórios de figurino fictícios. Usar shared={} comum entre chamadas de dressCharacter para compartilhar recursos do figurino; o corpo-base ainda aloca seus próprios recursos. Não trocar IDs ou aparência dos protagonistas sem revisão deliberada. Os presets são propostas visuais, ainda não aprovadas por render; congelar revisão após aprovação. 
- [library/starter/catalog.json](library/starter/catalog.json): dez malhas glTF autocontidas de mobiliário, mochila, suprimentos, barreira, carro e adereços fictícios. São formas-base estilizadas, não modelos detalhados nem mecanismos funcionais; usar armas apenas como adereço narrativo. O carro é um bloco-base abandonado, sem deformações complexas. Não carregar o kit inteiro; escolher itens necessários e instanciar repetidos. Converter para GLB ao registrar na CLI existente.
- [engine/environments.mjs](engine/environments.mjs): createCampusRoom(THREE,options) e createCorridor(THREE,options) produzem blockouts dimensionados e âncoras. Não são uma planta canônica nem uma universidade completa. O diretor deve conectar corredores, portas, salas e saídas coerentemente, adaptar aberturas e iluminação, e salvar planta e revisões quando a primeira localização for aprovada.
- Não substituir direção artística por montagem de caixas: usar protótipos como base, melhorar silhueta, materiais, junções e desgaste apenas onde a câmera pede. Priorizar atuação, continuidade, áudio e enquadramento. Não antecipar personagens ou eventos ainda não aprovados.
- Para POV, manter altura de câmera consistente com Lucas; usar mãos e objetos coerentes, evitar clipping, balanço excessivo e mudanças bruscas de FOV. Escolhas em tela legíveis sem cobrir a ação.
- Gate de 5 s: validar uma fala e reação, personagem próximo, alguns figurantes distantes, cenário, câmera e efeito; medir desempenho no Codespaces antes de aumentar quantidade. Nenhum dos novos modelos foi visualmente aprovado; não afirmar que render final já funciona. 

## Arquivo narrativo do roteirista
[arquivo-narrativo/README.md](arquivo-narrativo/README.md) define o arquivo histórico de roteiros integrais e acontecimentos por episódio. Não carregar esse acervo inteiro no OpenCode. A produção recebe somente o roteiro corrente em episodes/epNNN/roteiro.md e o recorte de continuidade necessário. O histórico é mantido pelo roteirista após aprovação; não inventar acontecimentos já ocorridos. Repositório público: segredos e spoilers futuros ficam fora dele.

## Carregamento seletivo por episódio
Para cada produção, abrir exclusivamente `episodes/epNNN/prompt.md` e `episodes/epNNN/roteiro.md` do episódio explicitamente solicitado, além dos guias e recursos técnicos pertinentes. Não percorrer, indexar, resumir ou ler prompts e roteiros de episódios anteriores ou futuros por padrão. Não carregar o arquivo narrativo na memória do agente. O recorte de continuidade necessário deve vir no prompt atual. O roteiro operacional é a fonte de produção; o arquivo narrativo é a cópia histórica do roteirista, atualizada quando houver revisão aprovada.

## Identidade dramática permanente
Sem Amanhã é ficção dramática cinematográfica em POV, não uma apresentação de assets. A ação deve ser visível, com progressão, geografia compreensível, subtexto, atuação e consequências. Palavrões naturais e pontuais, nunca quota ou exagero: Lucas introspectivo e mais contido, Dante informal e impulsivo, Clara espontânea e direta. Usar silêncio, respiração, ritmo, som espacial, luz e reações para transmitir tensão. Cada episódio entrega acontecimentos significativos antes do gancho; decisões não são resolvidas sem aprovação. Duração conforme história e áudio, sem preenchimento artificial. Manter os limites de desempenho, continuidade e validação visual.

## Revisão de produção EP001 V04 (precedência atual)
O roteiro e prompt correntes em episodes/ep001/ e o plano-producao.md da mesma pasta consolidam todas as revisões narrativas aprovadas para nova produção. Exemplos anteriores são referências, não ordens para inserir ações. Teste POV commit 002a9f526c24c74e3826c422d7d2b2f922b64342 teve aprovação parcial do criador para corredor e corrida; relatório ainda aponta deslizamento, fala e limitações de rig. Preservar e aprimorar recursos, não recomeçar. Requisitos permanentes: atenção independente, plausibilidade causal, espaço persistente, câmera corporal, cor viva, som e interações simples; recursos opcionais separados de ações do roteiro. Biblioteca sonora: library/audio/catalog.json (WAVs sintéticos reais, audição pendente). Para EP001, plano-producao.md consolida referências; não ler arquivo narrativo nem revisões históricas. Plano-sequência do ataque ao fechamento do abrigo. Não sobrescrever V03 ou microteste. 
