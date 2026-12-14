# EP001 — QA parcial, sem aprovação

## Evidência

- Estudo 3D isolado: `styleframe/index.html`, renderizado com Three.js local, fontes do elenco `engine/` copiadas da biblioteca para permitir execução independente do projeto de inspeção.
- Snapshot inspecionado: `styleframe/frames/frame-00-at-0.5s.png` (0,5 s); 720 × 1280. O frame existe somente como gate de arte estática; **não é o teste animado de cinco segundos, nem um plano final**.
- `hyperframes check` no projeto de styleframe: sem erros/avisos após corrigir contraste, safe zone, bordas intencionais do canvas e sombra depreciada. O aviso informativo de ausência de áudio é esperado no estudo estático.

## Rubrica de arte (inspeção do frame real)

| Critério | Estado | Evidência / correção necessária |
| --- | --- | --- |
| POV, lente e altura | parcial | Mão e manga presentes em primeiro plano; checar proporção e contato em movimento. |
| Elenco e continuidade de roupa | parcial | Paletas do gerador mantidas; silhuetas ainda têm aspecto de boneco composto por ovais, mãos sem dedos, ombros soltos. Refinar rosto, juntas e peso antes de canonizar. |
| Universidade viva | reprovado | Dez figurantes e entrada reconhecível, mas arquitetura repetitiva e ação estática; ainda parece apresentação de modelos. Requer blocking cotidiano, materiais, expressão, atuação e composição cinematográfica. |
| Profundidade e iluminação | parcial | Profundidade geométrica e sombra presentes, mas fachada ocupa muito espaço e falta hierarquia entre sujeito e fundo; reduzir repetição, criar vida real no espaço. |
| Áudio e sincronização | não verificado | `GEMINI_API_KEY` indisponível como segredo de ambiente. Sem WAV, timestamps, cortes, mix ou audição. |
| Gate 5 s e seek fora de ordem | não verificado | Não executar animação antes de áudio e arte integrados. |
| Episódio completo e revisão temporal | não verificado | Nenhum render final; não publicar ou atualizar histórico narrativo como produzido. |

## Próximos gates obrigatórios

1. Disponibilizar `GEMINI_API_KEY` como segredo de ambiente; executar `node miolonario/sem-amanha/episodes/ep001/production/generate-voices.mjs` a partir da raiz **sem imprimir a chave**. Conferir atuação e integridade de três WAVs originais.
2. Refinar estética e atuação no styleframe integrado, validar vistas dos personagens; corrigir falhas acima antes do teste de 5 s.
3. Alinhar fala por ID a partir dos WAVs, cortar, mixar e só então determinar duração, legendas e timecode das cinco cenas.
4. Testar cinco segundos completos, verificar desempenho/seek, depois produzir e inspecionar o episódio inteiro.

HyperFrames CLI em uso: 0.10.15; 0.10.44 aparece como atualização disponível, mas a instalação raiz foi modificada por trabalho pré-existente e não foi alterada nesta etapa.
