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

O teste de Charon também serve para conferir “Martin Heidegger” e “ser-com-os-outros”. Priorizar a audição da idade aparente de Dona Lúcia e do filho e a distinção entre os dois Gabriéis. Uma amostra aprovada na atuação e fiel ao texto pode ser incorporada ao WAV do personagem.

## Montagem e controle de qualidade

- O [manifesto](manifesto-audio.json) preserva os textos, inclusive a pontuação recebida de L12. A ordem de montagem foi inferida do diálogo: L03 entra como lembrança após L12. As duas pausas dramáticas ficam para ajuste com o áudio real.
- Após validar o elenco, agrupar as falas de cada voz com parágrafos e pausas naturais. Se a atuação pedir uma tomada separada (por exemplo, L11 ou N13), incorporar a tomada aprovada ao WAV do mesmo personagem. Preservar os originais em `audio/lotes/` e regravar só os trechos problemáticos.
- Entregar **um WAV por identidade vocal**, incluindo o narrador. Usar a transcrição do WAV consolidado e os limites de silêncio para marcar o início e o fim de cada fala no próprio arquivo, preservando respirações e finais de palavras. Conferir texto, pronúncia, continuidade de timbre, ausência de marcadores, clipping e cortes abruptos.
- Na futura renderização, reutilizar o WAV do personagem e aplicar o intervalo de cada fala indicado no manifesto. Não exportar um WAV por fala. A montagem `audio/referencia.wav` continua como guia de escuta, na ordem narrativa, sem música, eco ou efeitos.
- Preencher `wav` com o caminho relativo ao episódio, registrar a voz usada e medir os arquivos com ffprobe. `inicio_s` e `fim_s` são os limites de recorte no WAV do personagem; `inicio_na_referencia_s` e `fim_na_referencia_s` são as posições desse recorte na montagem. O JSON de palavras do pipeline usa o tempo do WAV consolidado. Campos nulos e status pendente indicam que ainda não há material validado.
