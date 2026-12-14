# EP001 — QA de produção (revisão humana pendente)

## Progresso do episódio completo

- A variável `GEMINI_API_KEY` foi encontrada no ambiente sem exibir seu valor. Originais `audio/original/lucas.wav` (34,440 s), `dante.wav` (17,770 s) e `clara.wav` (14,660 s) foram sintetizados uma vez por personagem com o casting fixado. As 20 falas foram cortadas por ID em `audio/cuts/`, sincronizadas por timestamps reais em `production/alignment.json` e intercaladas no mix.
- O arquivo `audio/mix.wav` mede **96,860 s**, mono 24 kHz, pico -0,8 dBFS. Correlação por janela com os cortes mostrou deslocamento constante de ~0,005 s introduzido pelo limiter; os 20 IDs constam da montagem. Correlação baixa de C02/L06 em janelas de entrada exige escuta humana (há foley e pausas), não implica ausência da fala.
- Composição 720 × 1280 a 30 fps: `index.html` + `production/episode-world.mjs` + `production/timing.json`, 15 beats, do despertador à escolha sem resolver a votação. Render do teste real de 5 s de ataque: `production/smoke-5s-v02.mp4`, 720 × 1280, 30 fps, H.264/AAC, 5,000 s. A primeira tentativa de render foi cancelada pelo limite de 120 s do comando, **não** por erro de composição; a segunda concluiu com timeout ampliado e dois workers. Warning ambiental: WebGL GPU stall on ReadPixels.
- Análise visual do teste de cinco segundos e dos snapshots de todos os beats: diálogo e ameaça são visíveis, mas a silhueta do rig base permanece de manequim; olhos, dedos, mãos, juntas e ataque ainda não atingem atuação cinematográfica aprovada. A correção deslocou figurantes que obstruíam o infectado e moveu a mão POV para não cobrir o foco. Foi criado corpo de cadeira segurado por Dante; Clara inclina/levanta em reação e seu celular está preso ao braço. Ainda precisa de avaliação artística humana.
- Revisão narrativa estática: cartela no lugar cronológico; alerta exclusivamente visual; cidade antes da revelação do pátio; infectados visíveis em escala; duas saídas no abrigo e escolha sem desfecho. Registros em `../scenes/continuity.json` são rascunhos e **não** estabelecem canon geográfico sem aprovação.
- As legendas usam blocos de 2–3 palavras com tempos do alinhamento real, mas a grafia oficial vem do roteiro. `L01` teve início corrigido de 1,55 s para 0,69 s para incluir a primeira palavra omitida pelo ASR; `L04` teve 50% de correspondência literal devido à transcrição coloquial. Confirmar por audição, sobretudo pronúncia, pausas e fronteiras dos cortes.

## Restrições antes de aprovação

- Nenhuma audição humana das vozes nem revisão temporal integral do MP4 foi feita neste ambiente; não declarar aprovação artística/temporal. Além disso, o modelo dos personagens, embora funcional, ainda se parece com um protótipo de bonecos articulados, não com personagens vivos aprovados. Feedback humano deve definir necessidade de revisão de modelagem/atuação.
- Os cenários e adereços adicionais são fontes procedurais de produção nesta revisão, ainda não modelos GLB aprovados na biblioteca persistente. Não promover revisões nem atualizar o arquivo narrativo histórico como episódio aprovado.
- A prévia local serve para avaliação privada. Não publicar vídeo, spoilers ou resultados da votação; **não executar push público** sem permissão.
- O pré-teste incremental de figurantes (`crowd` + `buildCharacter`, detalhe `far`) montou 10/25/50 instâncias com 239/601/1197 meshes em 18/24/35 ms respectivamente no Node deste Codespace. **Isto mede apenas construção em CPU, não FPS de WebGL nem draw calls**; o render real de 5 s exibiu avisos de stall de leitura da GPU. A produção usa 10 figurantes na universidade e 32 no pátio, sem carregar o acervo inteiro.
- Check do projeto após as correções finais: **0 erros**, runtime/layout/craft/audio sem avisos. Restam **cinco avisos estruturais** de lint (`timeline_track_too_dense` e quatro `nested_structure_needs_subcomposition`): overlays e grupo de legendas estão editáveis porém montados no documento principal; refatoração em subcomposições é recomendada na revisão seguinte, não é aprovação de arte.
- Inspeção dos snapshots 0,8/1,6/70/81 s: mão alcança o despertador, tela apaga; mão flutuante foi removida da revelação no pátio; alerta foi estreitado para manter texto na safe area. Ainda há limites de rig/figurantes; não confundir check técnico com aprovação.
- Inspeção adicional do roteiro por palavra revelou que a primeira legenda de L01 começava 0,86 s após a palavra real: em `build-episode.mjs` a primeira legenda de cada fala passa a ser ancorada à primeira palavra **medida** do WAV, mesmo se o ASR não reconhecer sua grafia.
- A ficha de vistas `styleframe/character-views.html` mostra frente, perfil e ¾ de cada identidade. A primeira inspeção confirmou que o cabelo de Clara parecia curto e todos os rostos se assemelhavam demais; o gerador copiado **apenas para este episódio** recebeu volumes de cabelo longo e dedos de primeiro plano. A biblioteca original não foi sobrescrita nem canonizada.
- Seek fora de ordem testado em `91 → 0,8 → 70 s` contra `0,8 → 70 → 91 s`: os três PNGs correspondentes têm hashes SHA-256 idênticos, confirmando estado visual determinístico nesses pontos (não equivale a revisão temporal integral).
- **Render integral privado concluído:** `out/sem-amanha-ep001_v03.mp4`, H.264 720 × 1280/30 fps, 2.906 quadros, 96,866667 s, 22.060.318 bytes; áudio AAC estéreo 48 kHz, pico decodificado -1,2 dBFS e nível médio -18,7 dB. `ffmpeg` decodificou vídeo e áudio até o fim sem erros. Frames extraídos do próprio MP4 em 0,8/48,33/70/81/91 s foram inspecionados: início, perseguição, multidão, alerta e escolha estão presentes, sem tela preta. A iluminação/cenários e, sobretudo, os personagens e multidão ainda têm aparência de protótipo; o vídeo **não recebeu aprovação artística**. Há avisos de desempenho `GPU stall due to ReadPixels`, sem impedir a conclusão do arquivo.
- `npm test` após a montagem: 31 testes aprovados, 0 falhas. O último check HyperFrames antes do render teve 0 erros, 5 avisos estruturais de lint e nenhum aviso de runtime, layout, craft ou áudio.

## Evidência

- Estudo 3D isolado: `styleframe/index.html`, renderizado com Three.js local, fontes do elenco `engine/` copiadas da biblioteca para permitir execução independente do projeto de inspeção.
- Snapshot inspecionado: `styleframe/frames/frame-00-at-0.5s.png` (0,5 s); 720 × 1280. O frame existe somente como gate de arte estática; **não é o teste animado de cinco segundos, nem um plano final**.
- `hyperframes check` no projeto de styleframe: sem erros/avisos após corrigir contraste, safe zone, bordas intencionais do canvas e sombra depreciada. O aviso informativo de ausência de áudio é esperado no estudo estático.

## Rubrica de arte (inspeção do frame real)

| Critério | Estado | Evidência / correção necessária |
| --- | --- | --- |
| POV, lente e altura | parcial | Mão e manga presentes em primeiro plano; checar proporção e contato em movimento. |
| Elenco e continuidade de roupa | parcial | Paletas do gerador mantidas; dedos simples foram adicionados nas vistas próximas, mas silhuetas ainda parecem bonecos compostos por ovais e ombros soltos. Refinar rosto, juntas e peso antes de canonizar. |
| Universidade viva | reprovado | Dez figurantes e entrada reconhecível, mas arquitetura repetitiva e ação estática; ainda parece apresentação de modelos. Requer blocking cotidiano, materiais, expressão, atuação e composição cinematográfica. |
| Profundidade e iluminação | parcial | Profundidade geométrica e sombra presentes, mas fachada ocupa muito espaço e falta hierarquia entre sujeito e fundo; reduzir repetição, criar vida real no espaço. |
| Áudio e sincronização | parcial | Três WAVs originais, cortes e mix presentes; durações e deslocamento medidos, mas atuação e pronúncia dependem de audição humana. |
| Gate 5 s e seek fora de ordem | parcial | MP4 5 s renderizado com áudio; snapshots de tempos não monotônicos gerados. Revisão temporal/artística pendente. |
| Episódio completo e revisão temporal | técnico concluído; arte pendente | MP4 integral decodificado sem erros e cinco quadros reais inspecionados; falta assistir integralmente em velocidade normal, avaliar vozes/atuação e aprovar arte. |

## Próximos gates obrigatórios

1. Assistir ao MP4 integral em velocidade normal e ouvir os três WAVs e o mix; corrigir qualquer interpretação, palavra ou junção problemática preservando o original e identidade vocal.
2. Refinar a modelagem/atuação após feedback visual e temporal; não canonizar geometria ou decisões ainda provisórias.

HyperFrames CLI em uso: 0.10.15; 0.10.44 aparece como atualização disponível, mas a instalação raiz foi modificada por trabalho pré-existente e não foi alterada nesta etapa.
