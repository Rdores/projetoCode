# Revisão de produção

- As 13 cenas foram montadas com 30 quadros por segundo. A fala completa, com espaço para as piadas e a revelação, levou a uma duração de 4min09,93s.
- Achird e Puck, cenas 1–7: Gemini 3.8 Flash TTS. Cenas 8–13: Achird, Gemini 3.8 Flash-Lite TTS no plano gratuito, em três chamadas. Takes anteriores preservados. O Flash-Lite apresentou frequência fundamental mediana menor na maior parte dos trechos comparados; o ajuste de montagem aproxima o ganho sem alterar o timbre.
- Cena 3: locução separada e ganho aplicado ao grito e ao sussurro; a forma de onda segue o envelope do áudio. Cena 6: boca dirigida pelo envelope do take; não é sincronização fonética. A rua foi tratada em 2.5D, e a colisão é cartunesca.
- Inspeção por snapshots das 13 cenas e dos trechos de transição. A representação de mensalidades foi corrigida para mostrar o custo acumulado a partir do exemplo de R$100 por mês. Memória e armazenamento receberam camadas separadas na vista explodida.
- `check --samples 20` sem achados na composição final; 31 testes do repositório e 18 testes do motor em verde. O ambiente permite inspeção de imagens e medição do áudio, sem audição ou revisão em velocidade normal.
- MP4: 1280×720, 30 fps, 7.498 quadros, H.264 e AAC estéreo. Foram inspecionados quadros extraídos do vídeo exportado. O detector só encontrou preto no encerramento previsto. A mixagem foi normalizada para −16,0 LUFS e −1,5 dBTP; a correlação com a locução original não detectou deslocamento nas janelas medidas das 13 cenas.
