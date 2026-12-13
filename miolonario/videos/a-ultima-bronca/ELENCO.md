# A Última Bronca — direção vocal e estado da produção

**Estado:** 28 falas registradas; nenhum teste, WAV ou timestamp gerado. A sessão de produção não dispõe de `GEMINI_API_KEY` no ambiente. O pipeline existente fixa `gemini-3.8-flash-tts`; a disponibilidade do modelo para este episódio ainda não foi verificada.

## Fichas de elenco

Todos os papéis falam em português brasileiro. Os timbres e registros abaixo são alvos de interpretação a verificar por escuta.

| Personagem | Voz candidata | Fala de teste | Direção de base | Resultado |
|---|---|---|---|---|
| Dona Lúcia | Gacrux | L01 | Senhora madura, timbre assentado, cadência firme e dicção cotidiana. Impaciência familiar sem caricatura ou grito. | Pendente |
| Gabriel adolescente | Achird | L04 | 16 anos, registro leve, cadência rápida e espontânea, dicção coloquial. Contrariedade que cresce ao longo da briga. | Pendente |
| Gabriel adulto | Orus | L07 | 30 anos, timbre firme e conversacional, ritmo de pai no cotidiano. Preservar a identidade quando o ritmo desacelera na confissão. | Pendente |
| Filho de Gabriel | Puck | L12 | Menino ou pré-adolescente, registro leve, ritmo vivo e dicção espontânea. Juvenil sem depender de um tom muito agudo. | Pendente |
| Narrador | Charon | N02 | Voz documental adulta, dicção clara, cadência reflexiva, autoridade tranquila e emoção moderada. | Pendente |

O teste de Charon também serve para conferir “Martin Heidegger” e “ser-com-os-outros”. Priorizar a audição da idade aparente de Dona Lúcia e do filho e a distinção entre os dois Gabriéis. Uma amostra aprovada na atuação e fiel ao texto pode ser reaproveitada como a fala individual.

## Montagem e controle de qualidade

- O [manifesto](manifesto-audio.json) preserva os textos, inclusive a pontuação recebida de L12. A ordem de montagem foi inferida do diálogo: L03 entra como lembrança após L12. As duas pausas dramáticas ficam para ajuste com o áudio real.
- Após validar o elenco, agrupar interpretações compatíveis por voz com parágrafos e pausas naturais. Isolar L11, N13 e N14 pela mudança de intenção; separar outras falas se a atuação ou a segmentação do lote pedir. Preservar os WAV originais e regravar só os trechos problemáticos.
- Conferir palavra por palavra e ouvir os lotes antes de segmentar. Usar timestamps da transcrição e limites de silêncio para orientar os cortes com FFmpeg, preservando respirações e finais de palavras. Conferir pronúncia, continuidade de timbre, ausência de marcadores, clipping e cortes abruptos.
- Exportar falas em `audio/<personagem>/<ID>.wav` com JSON de palavras do pipeline existente. Guardar originais em `audio/lotes/` e montar `audio/referencia.wav` sem música, eco ou efeitos. Após montar, preencher voz usada, caminhos relativos e durações medidas com ffprobe. `inicio_s` e `fim_s` serão posições na referência; os timestamps de palavras dos JSONs serão relativos ao WAV individual. Campos nulos e status pendente indicam que ainda não há material validado.
