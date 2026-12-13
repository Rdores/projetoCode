# A Última Bronca — entrega de áudio

**Referência sequencial: [2min11,294s](audio/referencia.wav).** As 28 falas estão montadas a partir de cinco WAVs PCM, 16 bits, mono, 24 kHz. Todos foram gerados para a produção com `gemini-3.8-flash-tts`, após a aprovação do elenco. As amostras de casting foram retiradas da pasta.

## Fichas de elenco

Todos os papéis falam em português brasileiro. Os timbres e registros abaixo são alvos de interpretação a verificar por escuta.

| Personagem | Voz testada e aprovada | WAV de produção | Direção de base |
|---|---|---|---|
| Dona Lúcia | Gacrux | [12,387 s](audio/dona-lucia.wav) | Senhora madura, timbre assentado, cadência firme e dicção cotidiana. Impaciência familiar sem caricatura ou grito. |
| Gabriel adolescente | Achird | [8,250 s](audio/gabriel-adolescente.wav) | 16 anos, registro leve, cadência rápida e espontânea, dicção coloquial. Contrariedade que cresce ao longo da briga. |
| Gabriel adulto | Orus | [20,075 s](audio/gabriel-adulto.wav) | 30 anos, timbre firme e conversacional, ritmo de pai no cotidiano. Preservar a identidade quando o ritmo desacelera na confissão. |
| Filho de Gabriel | Puck | [7,420 s](audio/filho-de-gabriel.wav) | Menino ou pré-adolescente, registro leve, ritmo vivo e dicção espontânea. Juvenil sem depender de um tom muito agudo. |
| Narrador | Charon | [79,132 s](audio/narrador.wav) | Voz documental adulta, dicção clara e cadência reflexiva, com emoção moderada. |

## Montagem e sincronização

- O [manifesto](manifesto-audio.json) traz texto oficial, direção, voz usada, fonte, duração e intervalos das 28 falas. `inicio_s` e `fim_s` servem para recortar o WAV do personagem. `inicio_na_referencia_s` e `fim_na_referencia_s` localizam o recorte na montagem. `palavras` contém a transcrição com tempos relativos ao WAV do personagem; o texto oficial está no campo `texto`.
- A montagem usa 3,000 s de silêncio digital após L06 para a passagem de 14 anos e 1,650 s após L11 para o respiro antes do narrador. Os recortes também retêm o silêncio natural deixado nas bordas. A referência não contém música, eco ou efeitos.
- L11, N13 e N14 foram dirigidas em tomadas próprias. L03 usa a primeira frase da nova tomada de produção de L01, terminando no silêncio antes de “Quantas”. Isso reproduz exatamente a bronca que Gabriel ouve na lembrança. O lote original de Dona Lúcia tinha um provável “é” extra nessa frase, detectado por dois modelos de transcrição. Uma tomada separada de L03 não chegou a ser gerada devido à cota do Gemini (429).
- Os WAVs originais e suas transcrições por lote ficam em [`audio/lotes/`](audio/lotes/). Os cortes foram feitos com FFmpeg nas pausas medidas com `silencedetect` e nos limites das falas indicados pelo faster-whisper. As durações foram medidas com ffprobe. Os 28 trechos da referência foram conferidos amostra por amostra contra os WAVs dos personagens; os silêncios inseridos e a ausência de saturação digital também foram verificados.
- A aprovação de elenco se refere aos testes. A escuta artística dos WAVs finais continua pendente, em especial a atuação de L11, a idade aparente das vozes e a pronúncia de “Martin Heidegger” e “ser-com-os-outros” em N02. As transcrições de L07 divergiram sobre um possível “é” entre “toalha” e “molhada”; conferir na escuta antes de fechar o episódio. A transcrição não indicou marcadores técnicos pronunciados.
