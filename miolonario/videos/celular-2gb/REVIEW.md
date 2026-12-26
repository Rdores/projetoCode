# Revisão de entrega · Tá difícil

**Arquivo:** `out/ta-dificil-celular-2gb.mp4` · 57,300 s · H.264 720 × 1280 a 30 fps, 1.719 quadros · AAC estéreo, 48 kHz · 11.728.324 bytes. Bitrate de vídeo medido: 1,44 Mbit/s.

**Imagem:** 31 quadros do MP4 foram inspecionados, incluindo o primeiro e o último, a passagem da órbita para o visor (0,73–1,30 s), o cartão do prompt (17,13–17,23 s), a comparação V01/V02 e sua passagem para o render em movimento (29,20–32,70 s), o pedido (48,02 s) e a volta à órbita (54,10–57,23 s). Foi possível decodificar todo o arquivo sem erros. A varredura de todos os quadros não encontrou nenhum com mais de 98,5% dos pixels quase pretos.

**Som:** a voz Charon do Gemini 3.8 Flash TTS dura 56,780 s. O relógio da composição acrescenta 0,500 s e o MP4 arredonda a duração para a grade de 30 fps. No MP4, o áudio mede −15,8 LUFS integrados, −1,4 dBTP e 3,8 LU de faixa de loudness. A comparação da voz original com o AAC em 11 janelas retornou atraso de 0 ms na resolução de 0,125 ms e correlação entre 0,929 e 0,999. Isso verifica deslocamento da faixa, sem julgar percepção de voz ou musicalidade.

**Correções:** a composição removeu o conflito de relógios em wrappers de vídeo, recuou os recortes do visor, retirou rótulos que cobriam a arte da prévia, trocou o comparativo UV pela micela e ajustou área segura e espaçamento das legendas. O teste curto e os snapshots confirmaram essas mudanças antes do render final.

**Checks:** `npm test` passou nos 31 testes. O `npm run check` da versão entregue passou com zero erros. Em 22,276 s, o verificador apontou quatro pixels de overflow do grupo “desenvolver meu próprio” e a última palavra na borda da área segura do TikTok; o quadro está legível e a checagem não apontou essa ocorrência para Reels ou Shorts. O outro aviso informativo é a leitura de alfa indisponível no vídeo transformado em 3D; a imagem do visor foi confirmada no arquivo decodificado.

**Revisão humana:** falta assistir e ouvir integralmente em velocidade normal. Em particular, o Whisper base inseriu “eu” no início onde o large-v3 não inseriu; os modelos também registraram “estou” para “tô” por volta de 41,6 s. O texto submetido ao Gemini e o das legendas mantêm as palavras do roteiro aprovado. Confirmar a leitura por escuta antes de publicar. Confirmar também se os 2 GB são RAM física e a afirmação de gratuidade das ferramentas. Nenhuma métrica ou captura usada como evidência foi fabricada.
