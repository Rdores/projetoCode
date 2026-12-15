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
