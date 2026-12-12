# Gemini TTS: direção vocal do projeto

Decisão de 12/12/2026: usar exclusivamente `gemini-3.8-flash-tts` para novas narrações. Piper e Edge TTS estão descontinuados neste projeto; não usar como fallback. O teste aprovado por João está em `out.wav` (WAV PCM 16-bit mono 24 kHz, ~10,4 s, Charon). Não reutilizar esse áudio em roteiros diferentes.

## Configuração
Node.js, npm install @google/genai, FFmpeg/ffprobe e ambiente Python do projeto. Configure GEMINI_API_KEY como segredo do Codespace ou variável de ambiente; nunca gravar no Git, HTML, logs ou prompts. A API tem cotas por projeto; gratuito não significa ilimitado. Em 429, respeitar Retry-After, aguardar e reutilizar áudio existente; não trocar de motor silenciosamente.

## Geração e direção
```bash
.venv/bin/python scripts/audio_pipeline.py "Seu roteiro" assets/voz.wav --voice Charon --style "Brazilian Portuguese, cinematic documentary, natural pauses, clear diction"
```
O pipeline mantém JSON de duração e palavras. MP3 continua aceito para compatibilidade. Para áudio já aprovado, use --input-audio caminho.wav em vez de regenerar (o texto posicional continua sendo o roteiro de referência).

A API validada usa GoogleGenAI, v1beta, interactions.create, input user_input/content text, annotations [{type: 'speech_metadata', style: '...'}], response_format {type:'audio'}, generation_config.speech_config [{voice:'Charon'}]. Decodificar output_audio.data de base64 e verificar WAV antes de usar.

## Catálogo de vozes
Identificadores sensíveis a maiúsculas. Charon (informativa) é a referência inicial aprovada; as demais são candidatas do catálogo Gemini, não testadas neste projeto. Conferir disponibilidade no modelo antes de produção.
- Charon, Rasalgethi: informativas; documentários.
- Kore, Orus: firmes; autoridade.
- Fenrir: enérgica; Puck: animada; Zephyr: brilhante.
- Algenib: rouca; Gacrux: madura; Algieba: suave.
- Aoede: arejada; Leda: jovem; Callirrhoe: descontraída.
- Enceladus: soprosa; Sadachbia: vivaz; Sadaltager: experiente.
- Achernar: suave; Sulafat: calorosa; Vindemiatrix: gentil.
- Autonoe, Laomedeia: animadas/brilhantes; Achird: amigável.
- Alnilam: firme; Schedar: equilibrada; Umbriel: descontraída.
- Despina: suave; Erinome: clara; Iapetus: clara; Zubenelgenubi: casual; Pulcherrima: direta.

## Ofício de direção vocal
Antes de sintetizar, definir público, gênero, intenção, idioma, voz, ritmo e arco emocional. Escrever texto falável: números, siglas e nomes com grafia que favoreça pronúncia. Não narrar instruções técnicas. Usar pontuação, frases curtas e parágrafos para pausas naturais; em style pedir pausa breve antes da revelação, desacelerar em dados, acelerar em transições, enfatizar termos específicos sem gritar. Não inventar parâmetros numéricos de pitch, speed ou volume: style é linguagem natural, não garantia de tempo exato. Tags como <short pause>, <sigh>, <laugh> e <gasp> só após confirmar suporte na documentação atual e testar se não são lidas literalmente. Para pausa exata, inserir silêncio com FFmpeg na edição e retranscrever o áudio final. Para mudanças radicais de interpretação, gerar segmentos separados com mesma voz e concatenar; testar anotações por trecho antes de depender delas.

Presets de style:
- Documentário: Brazilian Portuguese, confident and informative, restrained cinematic suspense, natural pauses before revelations.
- Explicação: Brazilian Portuguese, warm and clear, moderate pace, emphasize definitions and numbers.
- Shorts: Brazilian Portuguese, energetic but natural, crisp hook, varied cadence, no shouting.
- Filosofia: Brazilian Portuguese, reflective, intimate, slower pace, thoughtful pauses.
- Investigação: Brazilian Portuguese, serious and measured, subtle tension, clear articulation.

## Controle de qualidade e HyperFrames
Gerar narração antes da composição. Escutar, conferir palavras, pronúncia, pausas, cortes e consistência. Medir duração com ffprobe e obter timestamps com faster-whisper; não estimar por caracteres. Manter áudio original, roteiro, voz e style para reprodução. Se houver cortes ou silêncio inserido, medir e transcrever novamente. Usar áudio local em <audio> separado, timeline seekable, duração da composição = duração medida + 0,5 s quando aplicável. Legendas sincronizadas pelos timestamps; trilha e SFX abaixo da voz. Validar check, snapshots e render. Não chamar API dentro do HTML/render. Se não houver chave, pedir configuração ou áudio pronto; não fingir geração.

Referência oficial: https://ai.google.dev/gemini-api/docs/speech-generation — conferir modelo, vozes, tags, cotas e termos comerciais atuais. Apenas o teste Charon e o formato WAV foram validados na sessão de 12/12/2026.

## Direção de elenco vocal (obrigatória)
Charon é referência de narrador documental, não voz universal. Antes de gerar qualquer diálogo, definir ficha vocal de cada personagem: idade aparente, personalidade, registro vocal, timbre, ritmo, energia, dicção, sotaque pertinente, intenção dramática e voz Gemini escolhida. Não confundir idade com pitch; não caricaturar idade, gênero ou origem. Escolher por audição, não apenas pelo nome da voz.

| Papel | Candidatas iniciais | Direção de interpretação |
|---|---|---|
| Criança fictícia | Leda, Puck | Voz jovem, leve, curiosa, espontânea; sem exagero agudo |
| Adolescente | Leda, Puck, Achird | Timbre juvenil, conversa natural, energia variável; evitar impostação de locutor adulto |
| Adulto jovem | Aoede, Achird, Zubenelgenubi | Conversacional, natural, adequado à personalidade |
| Adulto maduro | Kore, Orus, Charon | Registro maduro, firme ou acolhedor conforme papel |
| Idoso | Gacrux, Algenib, Sulafat | Maturidade vocal, cadência individual; não presumir fragilidade |
| Narrador documental | Charon, Rasalgethi, Sadaltager | Clareza, autoridade e variação narrativa |
| Comédia | Puck, Fenrir, Sadachbia | Timing cômico, reação natural, sem gritar |

Candidatas são hipóteses de casting, não idades ou gêneros garantidos pelo fornecedor. Testar trechos curtos em português antes de aprovar; se nenhuma voz soar adequada, ajustar style e testar outra. Não prometer que o modelo consegue reproduzir qualquer idade. Não imitar pessoas reais sem autorização.

Exemplo de style adolescente: "Brazilian Portuguese, youthful teenage character, casual conversational delivery, spontaneous reactions, light vocal register, natural pauses, no announcer voice." Exemplo idoso: "Brazilian Portuguese, mature older character, warm conversational delivery, measured cadence, clear articulation, no caricature."

Manter ficha por personagem no projeto do episódio (character-id, voice, style-base, idade aparente, sample aprovado). Preservar voz e estilo-base entre cenas e episódios; variar intenção emocional por fala sem trocar identidade vocal. Para diálogos, gerar cada turno separadamente com a voz correspondente, manter arquivos identificados, medir durações reais, montar pausas e reações, sincronizar apenas o personagem que fala. Não narrar nomes de personagens nem instruções de atuação. Validar audição, coerência idade/voz, inteligibilidade, continuidade, volume e ausência de fala durante silêncio. Registrar limitações e resultados no relatório técnico e artístico. Economizar cotas testando poucas candidatas por vez.

## Casting feminino e masculino
Selecionar timbre conforme personagem e audição em português. Candidatas femininas para experimentar: Leda (juvenil), Kore (firme), Aoede (leve), Despina (suave), Achernar (delicada), Gacrux (madura), Sulafat (calorosa). Candidatos masculinos: Puck (animado), Charon (informativo), Orus (firme), Fenrir (enérgico), Algenib (rouco), Sadaltager (informativo). São hipóteses perceptivas de casting, não classificação oficial garantida; idade e adequação devem ser verificadas por audição. Não usar uma única voz para todas as mulheres ou homens.

## Direção de atuação emocional
Preservar identidade vocal e variar interpretação por fala usando speech_metadata.style. Combinar idioma, ficha vocal, contexto, emoção, intensidade, ritmo, articulação e pausas. Intensidade 1–5 é convenção interna de direção, não parâmetro nativo da API.

| Emoção/ação | Exemplo de direção em style |
|---|---|
| Raiva contida | restrained anger, tense delivery, clipped words, controlled volume |
| Grito de raiva | shout angrily, explosive emphasis, urgent delivery, intelligible words |
| Briga/discussão | confrontational, frustrated, escalating intensity, sharp emphasis |
| Medo | frightened, trembling voice, hesitant breathing, urgent pauses |
| Pânico | panicked, rapid uneven delivery, desperate urgency |
| Tristeza | subdued, sorrowful, slower cadence, fragile delivery |
| Choro | tearful, voice breaking naturally, restrained sobs if supported |
| Alegria | joyful, smiling voice, lively cadence |
| Gargalhada | genuine amused laughter if supported, playful delivery |
| Surpresa | startled, sudden rise in energy, brief pause |
| Sussurro | intimate whisper, quiet breathy delivery, clear articulation |
| Sarcasmo | dry irony, deliberate emphasis, subtle amused tone |
| Desprezo | cold dismissive delivery, restrained emphasis |
| Confusão | puzzled, hesitant, questioning intonation |
| Desespero | desperate, pleading, escalating urgency |
| Alívio | relieved, relaxed cadence, gentle exhale if supported |
| Suspense | low intensity, measured delivery, deliberate pauses |

Exemplo: personagem adolescente feminina, Leda candidata, fala "EU NÃO ACREDITO QUE VOCÊ FEZ ISSO!" com style "Brazilian Portuguese, youthful feminine teenage character, furious and betrayed, shout the opening words, then lower intensity into hurt disbelief, natural acting, clear articulation." Não colocar instruções de atuação no texto falado. Não depender de maiúsculas para produzir grito. Não aumentar ganho artificialmente como substituto de atuação; evitar clipping. Para mudanças bruscas, gerar trechos separados se necessário, preservar voz e montar com pausas naturais. Tags de risada, suspiro e choro não são garantidas: testar suporte e rejeitar leitura literal. Escutar e aprovar cada atuação antes de animar. Sincronizar expressão facial, postura, gesto e reação dos demais personagens com a emoção e áudio reais. Se a emoção não for convincente, ajustar style ou casting; não afirmar sucesso sem audição. Exemplos acima são direções propostas, ainda não validadas neste projeto.
