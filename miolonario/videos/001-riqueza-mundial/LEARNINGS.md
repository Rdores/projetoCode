# Diário de produção — Miolonário 001

## Escolhas

- A casa é o objeto recorrente: estoque na maquete (10–24 s), imóvel que Bia possui (40–45 s), valor a liquidar (47–52 s), fila de vendedores (61–71 s), porta aberta (76–81 s) e destino da ponte (110–120 s). A mesma ficha liga fração, recebimento e oportunidade; uma ficha por pessoa não é uma nota de banco.
- O elenco foi desenhado antes da montagem das timelines. A folha estática inclui grupos frontais e em três quartos, silhuetas, expressões e extremos dos segmentos usados. Bia segura o celular no mesmo grupo do antebraço; o corte para a tela usa a mão redesenhada em primeiro plano. O Miolonário mantém cabelo, óculos, pele, casaco e camisa do SVG aprovado; boca e pálpebras receberam camadas separadas na versão do episódio.
- Sem elenco sintético novo. WAVs escalonados na linha do tempo como dois clipes independentes. Legendas partem do SRT por frase, JSON por palavra e correções pontuais do roteiro. Boca do professor estima os momentos abertos pela energia RMS do WAV e escolhe entre três formas pela sequência aproximada de vogais; fecha fora da fala. Sem alinhador fonético para português nesta versão.
- O encerramento foi dividido em atuação frontal e uma aproximação que termina antes da leitura. A escrita acontece linha a linha no quadro; o anúncio não faz parte do áudio aprovado.
- Trilha autoral com cinco passagens e pausa no bloqueio da ficha. Os efeitos da biblioteca do estúdio marcam ações concretas: chegada das fichas, toque no celular, placas, pressão de preço, apoios da ponte e giz.

## Problemas encontrados e resolvidos

| Evidência | Causa | Correção |
|---|---|---|
| Primeiro snapshot de 17,8 s e 124,36 s: textos sobrepostos, braços estáticos. Lint limpo; runtime com 20 erros. | O compilador remonta as subcomposições em wrappers; o script dependia da classe e do `data-composition-id` no mesmo elemento. | O SVG agora tem `data-scene-svg` próprio. A timeline busca dentro desse SVG; as legendas usam `.caption-copy`. Reinspeção mostrou fases separadas, palavra ativa e gesto. |
| Cena de 70 s ainda duplicava dois títulos na segunda rodada. | Uma curva tentava localizar `seller-r/head` como um nome literal e interrompia a montagem de toda a cena. | Resolução de caminho de partes compartilhada com o motor de poses. Snapshot revisado mostra um título, o comprador e as placas sincronizadas. |
| Abertura, números, fontes e CTA: alguns elementos competiam no quadro de prova. | Título cortando a lua, torre e nota disputando a mesma faixa, legenda baixa demais para interface social. | Lua deslocada, nota da amostra encurtada, fonte/marcadores acima da legenda, movimento do quadro recalculado. A faixa de legenda foi subida e deslocada à esquerda, preservando o centro de interesse. |
| Nos frames de 43,6 s e 80 s do primeiro export, cabelo/acessórios e barba não acompanhavam toda a inclinação; a mesa parecia suspensa. | Detalhes da cabeça estavam no grupo do tronco; faltavam apoios e sombra da mesa. | Detalhes movidos para a hierarquia da cabeça, capuz redesenhado atrás do rosto e mesa apoiada com pernas e sombra. Complementos de texto recuados das áreas ocupadas pelas interfaces sociais. Segundo render completo. |
| A fala parece datar o relatório de 2025. | **2025** é o ano dos dados; o documento que sustenta o número é a edição **2026**. | Referência e ano dos dados explícitos no vídeo, com método e limitações em `FONTES.md`. Nenhuma alteração de voz. |
| Catálogo esperava layouts 1920 × 1080 ou animação de rodagem pronta. | As composições de exemplo não compartilham perspectiva, escala e atuação do episódio. | Busca via CLI (`catalog`), instalação para inspeção em pasta temporária (`add --dir`). `count-up`: interpolação determinística; `chart-story`: path e valor entram em ordem; `directional-wipe`: máscara só na direção necessária; `hw-path-text`: revelação progressiva. Técnicas adaptadas ao SVG vertical; `cinematic-zoom` com shader e a tipografia dupla de `caption-editorial-emphasis` ficaram como comparação. |

## Evidência e limites

| Critério | Verificação |
|---|---|
| Arte e hierarquia | Folha estática do elenco, snapshots de 0 a 132,9 s e contact sheets. Destaque no US$ 63 mil, contraste entre cores de carteira/valor e pausa visual na fenda. |
| Didática | Fontes conferidas em documentos primários. Casa e saldo separados; gráfico de trajetórias sem escala numérica; cidades rotuladas como hipótese. |
| Rig e enquadramento | Closes em 36,35 s (bebê), 43,60 s (mão e celular), 75,40 s (ficha), 123,5–124,53 s (pálpebras e juntas do professor). Verificação de poses amostradas; os personagens de rua usam atuação limitada ao enquadramento. |
| Leitura móvel | Legendas com fundo sólido e uma palavra ativa, região aproximadamente x=80–520 / y=782–833. Placas pequenas à distância são cenário; “Muitas casas. Poucos compradores.” e “Preços podem cair” veiculam a mensagem principal. Alertas de área segura em alguns textos limítrofes são específicos dos recortes das plataformas; interface real em aparelho não testada. |
| Check HyperFrames | v0.10.39: zero erros, 37 de 37 amostras de contraste aprovadas e nenhuma falha de execução, áudio ou motion. Restam 20 avisos de layout (10 limites de grupos SVG, 6 cruzamentos com traços detectados pela caixa e 4 áreas seguras, na etiqueta “Aplicações” e em placas de cenário) e 1 aviso de letra pequena nas placas distantes. |
| Export local | Segundo render em HyperFrames, perfil delivery: H.264/yuv420p, 720 × 1280, 30 fps, 3.998 quadros, 133,266667 s. AAC estéreo, 48 kHz. Software GPU e capture por screenshot; a busca por `caption-overrides.json` foi não bloqueante, pois as legendas são próprias. |
| Áudio no MP4 | −15,6 LUFS, pico verdadeiro −1,5 dBTP. Alinhamento com os WAVs: 0 ms nos pontos da narração e 0,33 ms no encerramento. Oito pontos de comparação mantiveram a voz entre 20,6 e 26,3 dB acima do residual da mistura. Em janelas de fala ativa de 500 ms, similaridade mínima 0,949 na narração (217 janelas) e 0,996 no encerramento (8 janelas). |
| Continuidade por amostragem | 3.998 quadros decodificados e nenhum quadro uniforme. Inspeção de [19 pares de corte](qa/mp4-cortes.jpg), [26 pontos da história](qa/mp4-atos-1-e-2.jpg) e [closes](qa/mp4-closes.jpg) extraídos do export, incluindo a piscada sem invasão do nariz e o anúncio completo sem sobreposição de legendas. |
| Revisão temporal humana | **Pendente**. O ambiente permite inspecionar frames e analisar a forma de onda, mas não assistir ouvindo o filme em velocidade normal. Isso limita o julgamento de ritmo, raccord, conforto de leitura contínua, naturalidade do lip-sync e percepção subjetiva dos efeitos. |

SHA-256 do [MP4 final](out/miolonario-001-riqueza-mundial.mp4): `2bb25a45769e3647c26a3611ddb2c2c2df5a07f1cf14830f348f02c1bc5e398d`.
