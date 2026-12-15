# EP001 V04.1 — estado de produção, não entrega

**Status:** produção integral iniciada; episódio V04 **ainda não montado nem renderizado**. Render V03 e microteste preservados. Não confundir planejamento ou WAVs isolados com episódio completo.

## Verificações efetivas

- Contrato V04.1 e direção sonora lidos. `origin/main` comparado com HEAD; nenhuma atualização remota pendente no momento da comparação.
- Os três WAVs novos Gemini 3.8 Flash TTS estão em `../audio/original-v04/`: Lucas/Zubenelgenubi 36,720 s; Dante/Fenrir 21,790 s; Clara/Leda 12,800 s. Cada um é um original contínuo por personagem para esta revisão, sem sobrescrever V03. Metadados faster-whisper, **sem audição humana**.
- Inventário estrutural via `v04-audio-audit.mjs`/`ffprobe`: 11/11 WAVs próprios presentes; 0/12 arquivos recebidos localizados no diretório padrão. O índice `recebidos-catalogo.json` não comprova disponibilidade, conteúdo ou autorização de publicação.
- A transcrição automática de Clara reconheceu “O que que é isso?”, inclusive “é”, ao contrário do microteste. Ainda assim há desvios potencialmente materiais: Lucas L01 parece ganhar “mas”, L02 pode ter “a faz”, L03 “se eu”; Lucas L06/L07 têm transcrição ruim; Clara C01/C04 apresentam palavras diferentes. **Não aprovar sem conferir a gravação**. Falas V04 não foram cortadas nem encaixadas na timeline antiga.
- Planta candidata `v04-geometry.json` define níveis 2→1→0, P207/P1/P2 e sequência causal; **não** equivale a cenário construído ou rota testada. `build-lucas-breath.py` gerou com sucesso um WAV de teste sintético privado em `/tmp/opencode/`, sem passos nem fonte externa; a camada definitiva depende dos eventos reais da animação.

## Próximas etapas obrigatórias antes de qualquer render V04

1. Conferir inteligibilidade dos originais, corrigir tomadas V04 se necessário, alinhar e cortar 20 IDs sem alterar a V03. O ASR não substitui audição.
2. Construir cenários e atuação no mundo compartilhado; validar entrada/saída, escada real, contatos, ataque, porta e telefone em movimento. Só reutilizar elementos do microteste que passaram no gate visual.
3. Fixar tempo por gesto/áudio; gerar stems de voz, ambiente, foley e respiração subjetiva marcados por eventos; medir mix.
4. Gates estático/temporal, `check`, snapshots, render integral, decode e `ffprobe`; revisão humana em velocidade normal se não houver capacidade de assistir/ouvir. Não publicar spoiler ou arquivos de licença indefinida.

## Progresso posterior — gate visual em andamento

- A prévia editável isolada está em `../v04/`, com quarto, rua, corredor nível 2, sala 207, duas rampas de **degraus** com patamar (não usar rampa invisível), corredor inferior, sala A01, P1/P2 e exterior 3D. O código é um *blockout sob inspeção*, não episódio pronto: os tempos de 132 s foram colocados como **marcadores técnicos provisórios** antes do alinhamento definitivo e não podem ser entregues como montagem de voz.
- Primeiro contato visual falhou: quadros iniciais capturados antes dos GLBs carregarem, rostos/figurinos genéricos, câmera mostrando paredes/azul sem ação, personagens correndo em posição de espera. Corrigidos parcialmente carregamento assíncrono via `window.__hf.buildReady`, material da roupa/cabelo e pose congelada ao parar. Repetir snapshots para comprovar, não afirmar correção por código apenas.
- A nova tentativa de vozes gerou sete takes locais L01/L02/L03/L04/L06/L07/C01; **L02 repetiu possível desvio de texto**. C03/C04 não foram regravadas: a API respondeu `429`, cota de 10 chamadas por dia, com espera informada de aproximadamente 18 horas. Preservar os originais; não substituir por outro TTS, não declarar fala exata validada pelo ASR.
- A promessa `buildReady` corrigiu o problema de cenas vazias por GLB assíncrono; os snapshots posteriores **continuam reprovados**: aos 72 s o corpo atravessa o POV, aos 84 s uma parede preenche o quadro, aos 98 s o perseguidor cruza a câmera e aos 101 s o enquadramento mostra sobretudo uma superfície lisa. A roupa por pesos de ossos apresenta bordas serrilhadas: não promover como identidade final.
- `v04/validate-path.mjs` amostra centros de personagens e posição da câmera a 3 Hz. Uma execução após ajustes registrou **35 amostras de proximidade anormal**, sobretudo Clara/Dante no trecho de escada, embora não tenha registrado saltos grandes nem câmera baixa após 91 s. Não é prova de ausência de colisão com paredes ou de pés apoiados. O diagnóstico não pode ser silenciado simplesmente aumentando a tolerância.
- `v04/assets/lucas-breath.wav` foi gerado localmente como uma única trilha original de respiração de 132 s (22 ciclos, aproximadamente -17,5 dBFS), ainda baseada no relógio provisório; regenerar e remixar após a montagem real. Ainda faltam as **20 falas editadas e alinhadas**. A cena continua um protótipo, não existe MP4 V04 aprovado.

## Diagnóstico de cota e retomada

- O 429 anterior trazia na mensagem `limit: 10 requests per day on Free Tier` e `retry in 18h13m8s`: **RPD diário naquela tentativa**, não evidência de RPM/TPM. O processo antigo não guardou `Retry-After` nem detalhes estruturados; não inventar o valor do cabeçalho.
- `scripts/gemini_tts.mjs` agora captura apenas o status 429, `Retry-After`, `retry-after-ms`, `RetryInfo` e identificadores de `QuotaFailure`; o SDK faz uma única requisição por execução, evitando suas cinco tentativas automáticas. `production/retake-v04-voices.mjs` registra diagnóstico e janela de próxima tentativa em `audio/retakes-v04/retry-state.json` (privado/ignorado), combina o maior prazo do servidor com backoff exponencial e não tenta antes dele.
- A API aceitou posteriormente as retomadas **C03 e C04** em execuções independentes; os nove arquivos de retomada solicitados e respectivas transcrições estão locais, **nenhum aprovado por audição**. L02 já apresentava possível desvio lexical; avaliar material antes de pedir novos takes. Continuar o gate visual em paralelo; não usar áudio provisório para declarar episódio pronto.
- ASR dos takes novos: C03 ≈ “Não está chamando... Ninguém está tendendo.” contra o texto “Não tá chamando. Ninguém tá atendendo.” — potencial desvio, conferir ao ouvir; C04 ≈ “Eu tô tentando.”, aparentemente fiel. Não corrigir texto do roteiro pelo ASR.
- Houve novo ajuste de blocking de Dante para deixá-lo atrás de Clara na fuga, e da orientação da câmera do abrigo para olhar pela janela sem mirar o piso. A amostragem de centros anterior ainda apontava 35 proximidades e o frame de 84 s mostrava parede/personagem em primeiro plano; **validar novamente antes de considerar corrigido**.
- A validação posterior reduziu as proximidades detectadas de 35 para **7 amostras**, mas não passou: Clara/Dante se cruzam por volta de 85,7 s e ambos se aproximam indevidamente do perseguidor entre 88,7 e 89,7 s. A câmera não registrou saltos >1,4 m por amostra nem alturas indevidas após 91 s; isso não aprova o plano-sequência. Continuar a inspeção das capturas mais recentes.
- Capturas em 78/84/86/88/98/101 s confirmam: **84 s ainda mostra sobretudo parede e cabeça**, 86 s mostra Dante invadindo o lado direito da câmera; 101 s agora permite ver o exterior pela janela. Gate de atuação/oclusão continua falhando, apesar da melhora do enquadramento final.
