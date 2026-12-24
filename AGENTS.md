## Diretriz vigente do produtor — autonomia criativa e duração (23/12/2026)
Para episódios completos de Sem Amanhã, o roteiro e o prompt estabelecem acontecimentos, continuidade, intenções dramáticas, decisões do público e elementos explicitamente aprovados; não prescrevem toda a execução. Consultar os guias de comportamento e direção do projeto e confiar no julgamento do agente executor (inclusive Astra) para desenvolver a encenação, atuação, fotografia, montagem, som e soluções técnicas. Não transformar exemplos em ordens nem exigir autorização para cada decisão criativa. Planejar o ritmo no roteiro, mas não impor duração rígida ao episódio ou prazo arbitrário em minutos para o trabalho do agente. Estimativas são referências, não metas de corte ou encerramento. Respeitar limites reais da plataforma, testes com duração expressamente solicitada, requisitos técnicos e escolhas do produtor. Concluir e validar o trabalho com autonomia, sem desperdiçar recursos nem interromper por uma estimativa de tempo. Esta diretriz prevalece sobre orientações anteriores conflitantes para episódios completos; ver [manual da série](miolonario/sem-amanha/README.md).

## Diretriz vigente do produtor — prioridade de entrega (15/12/2026)
Para Sem Amanhã exclusivamente, esta seção prevalece sobre restrições anteriores conflitantes, inclusive gates artísticos e regras de publicação específicas da série. Entregar primeiro um MP4 integral assistível, com as cenas, diálogos e efeitos; imperfeições secundárias não impedem uma prévia identificada como tal. Corrigir problemas essenciais, simplificar ou reconstruir cenas com autonomia, sem expandir infraestrutura desnecessariamente. Não encerrar em relatórios nem exigir aprovações intermediárias. Preservar versões anteriores. Validar integridade, áudio e decodificação; informar limitações reais sem alegar aprovação artística. O produtor autoriza commit e push de fontes, roteiro do episódio atual, WAVs próprios gerados para o episódio (quando permitida a redistribuição) e MP4 no repositório. Acontecimentos do episódio atual não são spoilers impeditivos; manter apenas revelações futuras não solicitadas fora da publicação. Proteger credenciais e dados sensíveis; usar recursos de terceiros com direitos compatíveis, substituindo os indisponíveis ou não autorizados sem paralisar a produção. Não postar em redes sociais sem pedido. Entregar link verificável do MP4. Se o arquivo exceder limites do GitHub, usar meio de entrega autorizado compatível. Respiração subjetiva de Lucas próxima e parcialmente abafada, acompanhando esforço e recuperação.

## Roteamento específico: Sem Amanhã
Para a minissérie Sem Amanhã, ler `miolonario/sem-amanha/README.md`, `casting.json` e o catálogo `library/starter/catalog.json` dentro dessa pasta. Reutilizar identidades e modelos, registrar continuidade, manter POV e escolhas, um WAV original por personagem por episódio. A série tem requisitos próprios de áudio; preservar os demais fluxos do repositório. Não publicar revelações futuras não solicitadas; o episódio atual está autorizado. NÃO ler recursivamente nem carregar em memória o arquivo `miolonario/sem-amanha/arquivo-narrativo/`: é o histórico do roteirista. Para cada produção, abrir exclusivamente `episodes/epNNN/prompt.md` e `episodes/epNNN/roteiro.md` do episódio explicitamente solicitado, além dos guias e recursos técnicos pertinentes. Não percorrer, indexar, resumir ou ler prompts e roteiros de episódios anteriores ou futuros por padrão. Não carregar o arquivo narrativo na memória do agente. O recorte de continuidade necessário deve vir no prompt atual. O roteiro operacional é a fonte de produção; o arquivo narrativo é a cópia histórica do roteirista, atualizada quando houver revisão aprovada.


## Roteamento de produção Miolonário
Para 2D Rig plano, ler miolonario/engine/SCENE2D.md e miolonario/engine/PRODUCTION.md. Usar apenas guias pertinentes à tarefa; não reler todo o repositório. Validar styleframe integrado e um teste curto de runtime antes de montar todas as cenas. Não impor perspectiva volumétrica. Motores experimentais exigem testes e inspeção visual.

## Direção artística Miolonário (precedência)
Ler miolonario/README.md, direcao/PROCESSO.md, IDENTIDADE.md, RUBRICA-QA.md e APRENDIZADOS.md (todos em miolonario/). Selecionar guia em miolonario/direcao/: 2D-RIG.md, 3D.md ou 2D-MOTION.md. Nomes oficiais: 2D Rig, 3D, 2D Motion; aliases antigos aceitos. Briefing e direção aprovada prevalecem sobre exemplos antigos de formato, paleta, câmera, legenda e duração. Regras técnicas de segurança e determinismo permanecem. Não usar test.mp4 como referência obrigatória. Consultar catálogo por MCP se disponível, senão CLI. Gate artístico estático antes de animar; gate temporal com revisão humana se agente não consegue assistir. Check não equivale a aprovação artística. Git add explícito. Consultar GEMINI-TTS.md para casting e atuação. Arquivo LEGADO-CELULAR.md é histórico, não instrução.

## Prioridade de direção — catálogo HyperFrames (24/12/2026)
Para vídeos do Miolonário, o catálogo oficial HyperFrames é a primeira fonte de soluções visuais reutilizáveis. Antes de criar manualmente um efeito, transição, tipografia animada, gráfico, mapa, overlay, movimento de câmera ou composição genérica, pesquisar por intenção visual (não apenas pelo nome de um preset) com `hyperframes_catalog`, MCP equivalente ou CLI da versão do projeto. O índice local é complementar, não o catálogo inteiro.
Consultar [direção audiovisual e retenção](miolonario/estrategia/DIRECAO-AUDIOVISUAL-E-RETENCAO.md), especialmente o fluxo de seleção e validação. Registrar no plano/manifesto apenas recursos realmente selecionados, seus nomes, motivos e status de integração; quando nenhum candidato servir, criar uma solução autoral e registrar brevemente o motivo. Não exigir efeito por cena, nem impor preset ou quota; adaptar à fotografia, ritmo e hierarquia. Inspecionar fontes, prévias disponíveis e frames reais, corrigir artes/efeitos com aparência fraca mesmo se check passar. Regras específicas de Sem Amanhã e prioridade de entrega permanecem.

# HyperFrames Composition Project

> **Regra Anti-Tela-Preta Obrigatória:** Nunca inicie containers principais ou cenas com `opacity: 0` sem animação GSAP correspondente garantida ao longo do tempo. Evite propriedades CSS pesadas (como `backdrop-filter: blur` ou `mix-blend-mode` pesados) em camadas grandes para evitar falhas de renderização em ambientes Chrome Headless. Garanta sempre o uso de cores e efeitos adequados à direção aprovada e animações GSAP limpas (`opacity`, `scale`, `x`, `y`).

This folder is a [HyperFrames](https://hyperframes.heygen.com) video: HTML, CSS and seekable
animations (GSAP by default) that the `hyperframes` CLI previews in the browser and renders to
MP4.

## OpenCode — tools and production agent

When running in OpenCode, load the project skill `hyperframes-production` before video work.
The project exposes callable tools in `.opencode/tools/hyperframes.ts`:
`hyperframes_catalog`, `hyperframes_install`, `hyperframes_inspect` and `hyperframes_run`.
Use `hyperframes_catalog` to search the official registry; `studio/motion-catalog.json` is not
the complete registry. Install and inspect candidate sources before integration. Use the
check/snapshot/render loop and inspect real frames. If the tools do not appear, reload the
OpenCode session with this repository opened as the project root.

## Skills — read these first

**Invoke the relevant skill before writing or modifying compositions.** Skills encode framework-specific patterns (e.g., `window.__timelines` registration, `data-*` attribute semantics, shader-compatible CSS rules) that generic web docs don't cover, so compositions written without them break.

**Doing anything with HyperFrames?** Start at `/hyperframes`. Make any video by asking for it; the `/hyperframes` skill carries the contract and the references (each kind of film, story, motion, look, sound, review, captions, overlays). Read it first, especially when there's no project context to orient you.

- `/hyperframes` — read first for any request to make, edit, animate or render a video, motion graphic, captions or overlays. Holds the render contract and the work loop.
- `/hyperframes-cli` — the CLI by job: scaffold, check, look at frames, edit the timeline, preview, render, publish, project history.
- `/hyperframes-registry` — ready-made blocks and components installed as editable source. Search it before hand-building any named visual.
- `/media-use` — get or make any media (music, sound effects, images, voiceover, avatar and generated video, transcripts, cutouts, colour grades) and mix placed audio.
- `/reverse-any-video` — rebuild any video file as an editable HyperFrames project and check it against the original frame by frame (HyperFrames Pro).
- `/style-sampling` — make a new episode on your topic in one of five proven styles (HyperFrames Pro).
- `/figma` — bring a Figma design, frame, logo or brand into a video.
- `/slideshow` — a presentation or pitch deck. Output is a navigable deck, not a rendered MP4.
- `/remotion-to-hyperframes` — bring existing video code or footage into HyperFrames (Remotion first; also Motion Canvas, Lottie, Three.js, canvas, or renders from other tools) and verify it frame by frame against the original.

**Changing how real footage or images look or reveal?** Load `/media-use` and read its `references/media-treatments.md` before editing, even when the request only says dark, flat, boring, retro, private, or "make the reveal cooler." It governs how footage is treated, never whether media may be used. Use canonical media treatments and seek-safe motion; do not improvise equivalent CSS/SVG filters or overlays.

> **Tailwind v4 projects** (`hyperframes init --tailwind`): see `hyperframes-cli/references/init-and-scaffold.md` (Tailwind).

> Follow the loaded skill's launcher instructions for every CLI command below.

> **Using a HyperFrames plugin?** Load skills from that installed bundle and follow
> its `hyperframes/references/plugin-installation.md` execution rules. The person updates
> the plugin through its plugin manager; the standalone commands below do not apply.

> **Standalone skill missing or stale?** Installing and updating skills is the person's step:
> tell them which skill is missing or stale, and do not run the install yourself. For the user:
> `npx hyperframes skills update <name>` installs/refreshes that skill, and bare
> `npx hyperframes skills update` refreshes the core set plus everything already installed —
> neither pulls the full set. Newly installed skills load in a new agent session.

## Commands

```bash
npm run dev          # human-operated foreground preview (blocks until stopped)
npx hyperframes preview --background  # agent-safe persistent Studio preview
npx hyperframes preview --status      # verify the persistent preview is listening
npx hyperframes preview --stop        # stop it when review is finished
npx hyperframes memory --json         # what the person asked agents to remember, on every project
npm run check        # lint + runtime + layout + motion + contrast (one command)
npx hyperframes snapshot --at 1,3,5  # PNG frames at those seconds, to look at before rendering
npm run render       # render to MP4
npm run share        # share a rendered video for review and get a link
npx hyperframes lint --verbose  # include info-level findings
npx hyperframes lint --json     # machine-readable output for CI
npx hyperframes docs <topic> # reference docs in terminal
```

> **Agents must use `npx hyperframes preview --background` for Studio handoff.** It opens
> Studio the first time for this folder; after that, give the person the link. Do not rely
> on a shell/tool `run_in_background` wrapper around `npm run dev`: that foreground process
> remains owned by the invoking session and can disappear while the browser stays open,
> leaving refreshes at `ERR_CONNECTION_TIMED_OUT`. Verify with `preview --status`. The desktop
> app can't edit the project while this preview runs, so `npx hyperframes open` stops it first.
> If you hand the project to the app another way, run `preview --stop` before you do. Otherwise keep it
> alive through review, and stop it explicitly with `preview --stop` afterward.

> **Back from the desktop app.** Once this project was opened in the HyperFrames desktop app, run `npx hyperframes catch-up` before your next change here: it lists what the person asked Framey in the app and which files changed since.

> **Pinned CLI version.** These scripts pin an exact `hyperframes@X.Y.Z` so this project re-renders identically over time. Weeks later that pin lags fixes shipped since. With standalone skills, run the installed launcher with `--cli-version latest upgrade --project . --check` to see the delta. Repeat without `--check` to rewrite the pins. Plugin workflows keep their bundled CLI.

## Documentation

**For quick reference**, use the local CLI docs command (no network required):

```bash
npx hyperframes docs <topic>
```

Topics: `data-attributes`, `gsap`, `compositions`, `rendering`, `examples`, `troubleshooting`

**For full documentation**, discover pages via the machine-readable index — do NOT guess URLs:

```
https://hyperframes.heygen.com/llms.txt
```

## Project Structure

- `index.html` — main composition (root timeline)
- `compositions/` — sub-compositions referenced via `data-composition-src`
- `meta.json` — project metadata (id, name)
- `transcript.json` — whisper word-level transcript (if generated)

## Linting — ALWAYS RUN AFTER CHANGES

After creating or editing any `.html` composition, **always** run the full check before considering the task complete:

```bash
npm run check
```

Fix all errors before presenting the result. Warnings should be reviewed before rendering.

Then look at what you changed: `npx hyperframes snapshot --at <seconds>` (or `--range START,END`, `--composition <id>`) at the moments you edited, and read the frames before you reply. A passing check does not show how it looks.

## Key Rules

1. Every timed element needs `data-start` and a duration. `data-start` is what marks it as timed; `data-track-index` is an optional Studio display lane the render never reads
2. Give timed visual elements `class="clip"`. The framework keys visibility off `data-start`, not the class, but the shared `.clip` CSS is what gives a scene its full-frame box, and `lint` warns without it
3. Register one paused root timeline per composition on `window.__timelines`:
   ```js
   window.__timelines = window.__timelines || {};
   window.__timelines["composition-id"] = gsap.timeline({ paused: true });
   ```
   Scene timelines manually added to this root must not be paused. A paused
   child does not advance when the root is seeked. The runtime activates
   registered composition siblings, not arbitrary nested scene timelines.
4. A video with sound keeps it on the `<video>` (`data-has-audio="true"`, no `muted`). Use a separate `<audio>` for music, voiceover, replacement audio, J/L cuts, or audio detached in Studio. Silent footage and b-roll: `muted`.
5. Sub-compositions use `data-composition-src="compositions/file.html"` to reference other HTML files
6. Only deterministic logic — no `Date.now()`, no `Math.random()`, no network fetches

---

# Regras Permanentes do Estúdio de Vídeo por Código

Estas regras complementam o contrato HyperFrames acima e valem para toda sessão neste projeto.

## a) Infraestrutura

- **Python isolado:** todo script Python roda com `.venv/bin/python` (nunca `python3` do sistema).
  Dependências em `requirements.txt`. Manter `av==18.1.1` (< 19): o faster-whisper 1.2.1 chama
  `av.open(..., metadata_errors="ignore")`, removido no PyAV 19.
- **Chrome headless:** manter sempre `--disable-dev-shm-usage` nos args do Chrome de render/preview.
  O launcher do HyperFrames já o inclui por padrão — nunca removê-lo ao personalizar a inicialização.
- **Renders finais:** salvar em `out/<nome>.mp4`, por padrão em **720p / 30 fps**.
  Preservar a orientação e proporção pedidas no briefing: paisagem 1280×720, retrato 720×1280
  ou quadrado 720×720. Nunca converter silenciosamente um pedido paisagem em retrato (ou vice-versa).
  Declarar `data-width`/`data-height`/`data-fps` na raiz e confirmar o tamanho real com `ffprobe`.
  Resoluções maiores podem ser usadas quando solicitadas ou quando a entrega exigir.
- **Animação:** `gsap` e `lottie-web` estão em `package.json` e disponíveis também via
  `node_modules/`; carregar via `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js">`
  (ou `lottie.min.js` de `lottie-web`) quando a composição precisar de câmera/vetores.
- **Narração Gemini:** requer GEMINI_API_KEY; transcrição e render continuam locais. Cotas e preços devem ser conferidos.

## b) Autonomia de Mídia (DuckDuckGo + YTDL)

- Usar `.venv/bin/python scripts/media_hunter.py --web-image "termo" --out assets/<nome>.jpg`
  para memes, fotos específicas, fundos e prints da web. O script valida legibilidade e resolução
  mínima de 500px com Pillow, com User-Agent de navegador e retry/pausa de 1,5s em ratelimit.
- Usar `--ytdl-audio "termo ou URL" --max-duration N --out assets/sfx/<nome>.mp3` para efeitos
  sonoros e trilhas, e `--ytdl-video "termo ou URL" --max-duration N --clip-seconds N --out
  assets/<nome>.mp4` para clipes curtos (≤720p, sem áudio, 30 fps). Ambos usam yt-dlp sem chave
  (`ytsearch5:` para termos) e ffmpeg (loudnorm / corte limpo).
- Se o YouTube bloquear o IP com "Sign in to confirm you're not a bot" ou 429, o script tenta
  automaticamente `scsearch5:` (SoundCloud) para áudio, ou uma página archive.org/Vimeo encontrada
  no DuckDuckGo para vídeo. Nunca inventar credenciais.
- Usar mídia própria, licenciada ou com autorização compatível com publicação comercial; registrar origem e licença.
- **Reutilizar antes de buscar:** verificar `assets/sfx/` e `assets/cache/`; só baixar de novo se
  o arquivo não existir ou não servir. `assets/sfx/` e `assets/cache/` ficam fora do Git.

## c) Sincronia Total

- A duração da composição **nunca** é chute: rodar primeiro
  `.venv/bin/python scripts/audio_pipeline.py "<texto>" assets/voz.mp3`. O script gera
  `assets/voz.json` com `duration` (duração exata medida por ffprobe), `duration_ms` e `words`
  (`{word, start, end}` em segundos, do faster-whisper `base`/`cpu`/`int8`, `word_timestamps=True`).
- Definir duração pela montagem real de áudio, cenas e encerramento; respiro conforme briefing.
  4.800s → composição de 5.300s). Todos os clipes e o `data-duration` do HTML acompanham esse valor.
- Registrar exatamente uma timeline raiz pausada por composição em `window.__timelines` e adicionar
  as timelines de cena já tocando; nunca `repeat: -1`, timers ou `Date.now()`.
- A narração é um `<audio>` separado, com `id`, sem `crossorigin`; cada palavra do JSON é posicionada
  no tempo pelo `start`/`end`, não por estimativa de caracteres.

## d) Direção Cinematográfica & Estilos

- Câmera, overlays e estilo seguem o roteiro visual; consultar catálogo quando pertinente. Não impor zoom, neon ou efeitos contínuos.

## e) Legendas Dinâmicas

- Agrupar as palavras do JSON do faster-whisper em blocos de **2 a 3 palavras**. Cada bloco entra
  em `word.start` da primeira palavra e sai em `word.end` da última, na timeline GSAP pausada.
- Destacar a palavra ativa com cor de acento e `scale(1.1)` ( GSAP `scale: 1.1`), com retorno
  suave ao final; nada de `display`/`visibility` em `.clip`, animar um filho.
- Legendas vivem em um único host `data-track-kind="captions"`, dentro da área title-safe (80%).
  Usar `id`s estáveis e `data-var-text` para textos editáveis no Studio.
- Validar sempre com `npm run check` e inspecionar `npx hyperframes snapshot --at <segundos>`
  nos instantes das legendas antes de renderizar.

---

# Qualidade global

Validar check, snapshots e render; seguir rubrica artística e técnica do Miolonário. Mídia deve ser pertinente e licenciada. Não impor estética ou formato de projetos anteriores.


# Fluxo de Edição (fluxo-de-edicao)

O `fluxo-de-edicao` é o principal conjunto de regras e guias para editar vídeos com o Claude Code. Ele define 8 etapas que devem ser seguidas em ordem, com gates técnicos e artísticos; aprovação humana quando necessária ou solicitada.

## Etapas do Fluxo

| Etapa | Foco | Ação Principal |
|-------|------|----------------|
| **iniciar** | Abrir projeto, organizar briefing | Setup da pasta, briefing inicial |
| **preparar** | Inventário, transcrição, sincronia | Gerar `assets/voz.json` via `audio_pipeline.py`, definir `data-duration` |
| **cortes** | Define takes, remove erros/pauses | Cortes ancorados no tempo, IDs estáveis (`s001`, `s002`) |
| **motion-mapa** | Planejamento de animações | Planejar o que anima onde, usando blocks oficiais; NÃO animar ainda |
| **assets** | Busca/cria mídia | Ícones, cards, fundos SVG/CSS, efeitos sonoros |
| **motion-render** | Constrói animações | GSAP timelines em `window.__timelines`, CSS embutido, render via `npx hyperframes` |
| **câmera** | Zoom & movimento | `cinematic-zoom` block; speed ramps (`power4.in` → `expo.out`); punch (~25%) |
| **sfx** | Efeitos sonoros | SFX pertinentes, mix por episódio, voz dominante |

## Regras Críticas (do fluxo-de-edicao/guias/principios-do-fluxo.md)

1. **Uma skill por etapa** - Etapas pequenas entregam muito mais que habilidades que tentam fazer tudo
2. **Planejar inteiro, executar por partes** - Visão do todo, execução por trechos (segments)
3. **Memória em arquivos, não na conversa** - Estado fica em `_CLAUDE/projeto.json`, não na memória da conversa
4. **Claude decide, scripts calculam** - Claude escolhe conteúdo; scripts fazem timing, frames, áudio levels
5. **Ponto salvo, pendência, `/clear`** - Clear between steps; pending items tracked until resolved
6. **Learning journal** - Correções que servem para futuros videos se tornam learnings; per-video tweaks não
7. **Taste vs. craft** - Craft (como ir) vai nas skills; taste (cores, fonts, style) vai no **perfil**
8. **Trend, não rule** - Skills e profile são ponto de partida; regras absolutas fazem todo video sair igual
9. **Security** - Nunca renomear/apagar arquivos da pessoa; nunca sobrescrever files entregues
10. **Verify before trust** - Novo formato sempre começa com video teste curto (3-4s); comparar antes/depois
11. **Limit economy** - `/clear` between steps; ler summaries não arquivos inteiros; render em background
12. **Tendency, not rule** - Skills e profile são ponto de partida; regras absolutas fazem todo video sair igual

## Regras de Entrevista (do fluxo-de-edicao/guias/decisoes.md)

1. **Contexto do projeto** - HyperFrames renderiza direto pra MP4, nenhum editor intermediário; state em `_CLAUDE/projeto.json`
2. **Tipo de vídeo e formato** - Formato e duração conforme briefing; 720p/30 fps por padrão
3. **Pasta e organização** - `assets/` (mídia), `compositions/` (sub-composições), `_CLAUDE/` (estado do vídeo)
4. **Transcrição** - Timestamps medidos e conferidos; mix por episódio; verificar com `ffprobe`
5. **Notas faladas durante gravação** - Combinar frases de abertura e fechamento com a pessoa
6. **Cortes** - Quanto ar entre frases; cortar ou não hesitações; IDs estáveis (`s001`, `s002`)
7. **Animações (motion)** - HyperFrames só; blocks: `cinematic-zoom`, `organic-light-leak-overlay`, `editorial-flash-overlay`, `mk-callout-highlight`, `data-chart`; **NUNCA `opacity: 0` sem animação GSAP garantida**; lógico apenas (sem `Math.random()`, `Date.now()`, network)
8. **Câmera** - Câmera motivada pela narrativa; zoom e speed ramps somente quando pertinentes
9. **Som** - SFX de `assets/sfx/` (whoosh.mp3, impacto.mp3); voice dominante; música separada; legends por regras
10. **Revisão e aprovação** - Pessoa assiste video renderizado; ajustes via chat citando tempos; ajustes da pessoa valem mais que sugestões do Claude
11. **Naming & commands** - Skills seguem padrão `edit-` (ex: `/edit-iniciar`); skill mestra nomeada pelo usuário (não `fluxo-de-edicao`)

## Motivos pelos quais vídeos falham (do fluxo-de-edicao/guias/oficio-motion.md)

- **`opacity: 0` sem animação GSAP** - Elemento preso invisível
- **CSS externo `<link>`** - Quebra o render do HyperFrames
- **`Math.random()` / `Date.now()`** - Quebra a determinismo do render
- **`repeat: -1` / timers / `Date.now()`** - Animações não determinísticas
- **Textos fora da safe zone** - Legendas/elementos cortados em dispositivos móveis
- **Transições não encadeadas** - Elementos que começam e param separados
- **CSS `backdrop-filter: blur` em cards com texto** - Deixa texto ilegível
- **`filter: drop-shadow` em texto com gradiente** - Deixa caixa visível por trás do texto
- **Motion blur no modo errado** - Usar `data-motion-blur-tier="filter"` e não o padrão
- **Vigneta com `box-shadow`** - Deixa texto encoberto; usar `box-shadow: inset`
- **Luz/reflexo dentro de card** - `z-index` abaixo do texto
- **Brilho dentro de janela `overflow: hidden`** - Recorta o brilho nas laterais

---

# Pós-Produção e Git

## Comandos Git Obrigatórios

Todo final de etapa ou após mudanças significativas, executar:

```bash
git add <arquivos específicos>
git commit -m "descrição clara do que mudou"
git push
```

## Itens que SEMPRE vão pro git

- `index.html` (a composição principal)
- `compositions/` (sub-composições)
- `assets/` (mídia, SFX, áudio processado)
- `out/` (pastas de render, versão _v01, _v02, etc)
- `AGENTS.md` (regras e estado da montagem)
- `meta.json` (metadados do projeto)

## Itens que NÃO vão pro Git

- `.venv/` (dependências Python do sistema)
- `node_modules/` (dependências Node do sistema)
- `.__pycache__/` (cache Python)
- Arquivos de teste temporários que não façam parte do projeto final

## Como um novo agente deve proceder

1. **Ler este `AGENTS.md` completamente** — todas as regras estão documentadas aqui
2. **Executar `npm run check`** após qualquer alteração de HTML — corrigir todos os erros antes de continuar
3. **Seguir as 8 etapas do fluxo em ordem** — nunca pular ou reordenar etapas sem autorização
4. **Nunca usar `opacity: 0` sem animação GSAP garantida** — isso é a regra #1 que causa entregas falhas
5. **Usar mídia pertinente e licenciada** — não baixar imagens aleatórias
6. **Sempre testar com `npx hyperframes snapshot --at <segundos>`** antes de renderizar — inspecionar os frames
7. **Manter o `data-duration` conforme briefing e áudio medido** — respiro de 0,5s apenas quando adequado
8. **Registrar timelines em `window.__timelines`** — paused, por composition-id
9. **Quando em dúvida, perguntar** — antes de fazer mudanças arriscadas, confirmar o que fazer

## Etapas que NÃO podem ser puladas

- **iniciar** → **preparar** → **cortes** → **motion-mapa** → **assets** → **motion-render** → **câmera** → **sfx**
- A aprovação da etapa anterior é obrigatória antes de avançar
- `/clear` deve ser sugerido ao final de cada etapa aprovada

---

# Histórico de Versões das Regras

- **1.0.0** (2026-12-05): Regras iniciais do projeto
- **1.1.0** (2026-12-08): Regras definitivas de qualidade após erro na entrega anterior
- **1.1.1** (2026-12-08): Adição das regras de anti-tela-preta e proibição de imagens aleatórias
- **1.2.0** (2026-12-08): Estrutura completa do fluxo-de-edicao com 8 etapas e regras de motion design

---
## Narração oficial (obrigatório)

Usar exclusivamente Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`) para novas narrações. Piper e Edge TTS estão descontinuados. Ler [manual de direção vocal](GEMINI-TTS.md) antes de gerar áudio. Voz inicial Charon, `--style` para interpretação, chave em GEMINI_API_KEY. Gerar ou importar áudio antes de animar; medir duração e transcrever com faster-whisper. Não substituir motor silenciosamente.

## Identidade editorial: Miolonário

Este repositório é o estúdio autoral do Miolonário, separado da cópia do curso. Para qualquer produção do canal, ler primeiro [miolonario/README.md](miolonario/README.md). As orientações de formato do canal prevalecem sobre antigas regras exclusivamente verticais: YouTube horizontal, Shorts e Reels verticais, 720p/30 fps por padrão. Consultar também [GEMINI-TTS.md](GEMINI-TTS.md). Não presumir identidade visual ou voz definitiva ainda não aprovada.

### Estilos Miolonário
Reconhecer Motion Editorial, Cinematic 3D e Character Motion como estilos distintos. Para Character Motion, ler obrigatoriamente [miolonario/CHARACTER-MOTION.md](miolonario/CHARACTER-MOTION.md), implementar e validar o protótipo antes de promover componentes reutilizáveis. Não afirmar que motores conceituais já existem.

### Elenco vocal obrigatório
Antes de sintetizar narração ou diálogo em qualquer estilo (2D Rig, 3D, 2D Motion), consultar a seção Direção de elenco vocal de [GEMINI-TTS.md](GEMINI-TTS.md). Selecionar voz por idade aparente, personalidade e intenção; testar e manter identidade vocal por personagem. Charon não é voz universal. Registrar decisões e limitações no handoff.
