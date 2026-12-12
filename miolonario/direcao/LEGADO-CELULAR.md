# Arquivo histórico — não é instrução global

Preservado para consulta histórica. Briefing antigo, não aplicar ao Miolonário automaticamente.

# Regras Definitivas de Qualidade para Vídeos HyperFrames

Essas regras foram registradas após o erro na entrega anterior (`out/bolsa_valores_reels.mp4`) e devem ser seguidas rigorosamente em todos os projetos.

## 1. Use o `test.mp4` como Referência Real

Antes de escrever uma linha de HTML, inspecione como o `test.mp4` na raiz do projeto foi construído e renderizado. Reaproveite a mesma base técnica que funcionou perfeitamente nele: todo o CSS embutido inline dentro da tag `<style>` no próprio HTML (nunca dependa de CSS externo que falha no render), container travado em `width: 720px; height: 1280px; overflow: hidden;` e timeline do GSAP registrada corretamente no `window.__timelines`.

## 2. Proibido Baixar Imagens Aleatórias da Web

NÃO use `--web-image` para baixar fotos aleatórias em vídeos HyperFrames. Construa todo o visual usando fundos cinematográficos em CSS/SVG (auroras animadas, grades tecnológicas sutis, brilho neon), cards estilo glassmorphism bem centralizados e ícones vetoriais SVG nítidos desenhados no próprio código (celular, nuvem, terminal, engrenagem, foguete, check verde).

## 3. Zero Erros e Zero Avisos do HyperFrames

Leia toda a saída do terminal durante a renderização. Se o HyperFrames mostrar qualquer warning ou erro de composição, timeline ou browser, corrija a causa raiz e renderize novamente até sair limpo. Execute sempre `npm run check` após qualquer alteração e corrija todos os erros antes de apresentar o resultado. Inspecione frames de amostra com `npx hyperframes snapshot --at <segundos>` nos instantes das alterações.

## 4. Proibido Tela Preta ou Elemento Invisível

Nenhum card ou texto principal pode ficarpreso em `opacity: 0`. Garanta que todas as cenas estejam centralizadas (`display: flex; align-items: center; justify-content: center;`) com tipografia grande (`48px` a `74px` em negrito). Todas as animações devem ser no GSAP timeline pausada em `window.__timelines`, nunca `opacity: 0` sem animação garantida ao longo do tempo.

## 5. Novo Projeto: VÍDEO "FÓRMULA SECRETA NO CELULAR 100% DE GRAÇA"

### ETAPA 1: GERAR NARRAÇÃO E LEGENDAS SINCRONIZADAS

Use `.venv/bin/python scripts/audio_pipeline.py` com a voz `Charon` para gerar `assets/celular_gratis.mp3` e `assets/celular_gratis.json` com o roteiro exato especificado no projeto. A duração do áudio define a duração da composição (`duration + 0.5s` de respiro final).

### ETAPA 2: ÁUDIO COM EFEITOS SONOROS LIMPOS

Use apenas efeitos sonoros curtos já validados em `assets/sfx/` (como `whoosh.mp3` e `impacto.mp3`) e misture com `ffmpeg` junto à voz em `assets/celular_mix.mp3`, mantendo a voz 100% clara e dominante.

### ETAPA 3: DIREÇÃO DE ARTE E ANIMAÇÃO (720x1280, 30fps)

Crie a composição HTML/CSS/GSAP com duração exata de `assets/celular_gratis.json` + `0.5s` de respiro final e renderize em `out/celular_estudio_reels.mp4`:

- **Visual Base**: Fundo escuro profundo (`#07090f`) com aurora animada suave (igual ao `test.mp4`), grade tecnológica discreta e iluminação neon ciano/esmeralda.
- **Cena 1 (0s - 5s | Gancho)**: Ícone SVG grande de um PC gamer caro com um `"R$ 5.000"` riscado em vermelho e texto gigante `"ESQUEÇA ISSO!"` entrando com impacto e zoom suave.
- **Cena 2 (5s - 12s | A Descoberta)**: Título `"FÓRMULA SECRETA"` com badge dourado `"100% DE GRAÇA"` + ilustração SVG animada de um smartphone brilhando no centro da tela.
- **Cena 3 (12s - 20s | Celular + Nuvem + IA)**: Diagrama animado conectando **CELULAR 📱 ➡️ NUVEM ☁️ ➡️ IA 🤖** com linhas de energia pulsando em SVG, mostrando o processamento fora do telefone.
- **Cena 4 (20s - 29s | Checklist Automático)**: Lista animada estilo HUD moderno aparecendo item por item no centro da tela com check verde neon:  * `✓ Escreve o Código`  * `✓ Gera a Voz Neural`  * `✓ Cria as Animações`  * `✓ Sincroniza Legendas`
- **Cena 5 (29s - fim | Fechamento + CTA)**: Selo `"ZERO TRAVAMENTOS • R$ 0,00"` + chamada final `"SALVA ESSE VÍDEO"` com botão animado pulsante.
- **Legendas Dinâmicas**: Leia `assets/celular_gratis.json` e exiba legendas grandes (`42px` bold, fonte Inter/Montserrat), centralizadas no terço inferior (`bottom: 170px`), 2 a 3 palavras por bloco, com sombra forte e destaque verde/amarelo na palavra exata falada.

### ETAPA 4: AUDITORIA FINAL E ENVIO PARA O GITHUB

1. Rode `ffprobe` em `out/celular_estudio_reels.mp4` para confirmar que a duração bate com o áudio (~35-42s), resolução `720x1280` e stream de áudio presente.
2. Extraia 3 frames de amostra (`00:00:03`, `00:00:15`, `00:00:25`) com `ffmpeg` e verifique pelo tamanho/brilho dos arquivos que não há tela preta nem erro de layout.
3. Atualize o `AGENTS.md` registrando essas regras definitivas de qualidade.
4. Execute `git add AGENTS.md scripts/ && git add -f out/celular_estudio_reels.mp4 && git commit -m "feat: video estudio no celular 100% gratis" && git push` para que o vídeo já esteja disponível no GitHub.

---
