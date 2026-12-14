# Sem Amanhã — EP001 | Plano de produção

Status: preparação técnica e arte estática; **não é episódio produzido nem visual aprovado**.
Fonte operacional exclusiva: `../prompt.md` e `../roteiro.md`.

## Contrato

- Short/Reel 720 × 1280, 30 fps, POV de Lucas a aproximadamente 1,65 m; lente moderada, sem órbita de personagens.
- 3D estilizado com profundidade real, luz diurna inicialmente acolhedora, progressivamente mais fria no interior; vermelho restrito a sinais de ameaça e ao traço da cartela oficial.
- Sem narrador externo, gore explícito, fala inteligível de figurantes/professor/infectados, flashforward ou decisão da votação.
- Duração e limites de planos **a determinar pelo WAV original de cada personagem, cortes e mix medidos**; alvo editorial flexível de 90–120 s, sem preencher tempo.
- Lucas: pele `#c68f68`, cabelo escuro cacheado, camisa `#344f43`. Dante: pele `#d4a17d`, cabelo castanho curto, camisa `#713b42`. Clara: pele `#d6a382`, cabelo castanho longo, camisa `#c49a48`. Preservar o restante de `engine/wardrobe.mjs`; casts ainda não aprovados em render.

## Espaço e progressão

| Cena | Espaço e eixo de câmera | Ação e foco | Áudio e passagem |
| --- | --- | --- | --- |
| 01 | Quarto → saída da casa → rua; despertar 6h30 em primeiro plano, mão de Lucas | Celular, mochila, pedestres/carro/lojas; ambulância cruza a rua | Despertador, cidade e ambulância sob L01–L03; cartela oficial após a introdução |
| 02 | Entrada da universidade → mesmo eixo pelo corredor | Dante aguarda sentado, levanta e caminha com Lucas; Clara passa apressada sem se apresentar | D01/L04/D02/L05/D03; vida cotidiana e passos |
| 03 | Sala de aula, porta à vista; corredor alcançável pela mesma porta | Celulares/sirenes, primeiro estudante cambaleia, ataca professor fora do foco, Dante afasta com cadeira e Lucas levanta Clara | D04/C01/D05/C02/D06; grito sem palavras, cadeira e corrida |
| 04 | Corredor contínuo → sala vazia de abrigo: porta principal atrás, janela para cidade e pátio à frente, porta de serviço na lateral já estabelecida | Fuga dos três, infectados inequivocamente visíveis; porta fecha; pausa, janela revela cidade, tilt ao pátio e multidão; alerta visual; pressão na porta | Respiração e silêncio seguidos de L06/D07/L07/C03/D08/C04/C05, cidade, passos e pancadas |
| 05 | Mesmo abrigo, porta sob pressão e rota lateral no mesmo campo | A/B exatamente conforme roteiro; nenhuma saída consumada | Última pancada e corte seco para preto; pedir comentário |

## Construção e gates

1. Confirmar `GEMINI_API_KEY` apenas como segredo de ambiente (não registrar valor). Gerar exatamente um WAV original por Lucas (`Zubenelgenubi`), Dante (`Fenrir`) e Clara (`Leda`), cada qual com falas em ordem individual. Audição de cada identidade e interpretação antes de animar.
2. Medir WAVs com ffprobe; alinhar falas e palavras por áudio, conferir manualmente texto e IDs; extrair cortes sem perder os originais. Montar pausas/reações, efeitos e `audio/mix.wav`; guardar mapa preciso de tempo.
3. Styleframe integrado, vistas frontal/lateral/três quartos, silhueta em miniatura e grayscale, câmera em altura correta. Melhorar mãos, junções, materiais e contato antes da animação. Registrar fontes e revisões sem canonizar um protótipo não aprovado.
4. Teste de 5 s com atuação, POV, personagem próximo, dez figurantes distantes e ameaça; medir seek fora de ordem, snapshot, desempenho e áudio. Escalar para 25/50 figurantes somente se a medição justificar; usar LOD/instancing para multidão distante.
5. Produzir cinco cenas no tempo **do mix**, com subcomposições e timeline seekable; cartela de `../../referencias/titulo.html` adaptada sem alterar tipografia/subtítulo. Texto da escolha e alerta apenas onde o roteiro exige.
6. `check`, snapshots de todas as cenas e transições, revisão de enquadramento e atuação, render final em `out/` do episódio, ffprobe de duração/720×1280/30 fps/áudio. Revisão humana temporal se o agente não puder assistir/ouvir. Não publicar sem autorização.

## Recursos investigados

- Catálogo HyperFrames: `camera-shake` (movimento seekable; inspecionar antes de usar), `rack-focus` (o bloco contém cenário próprio e não serve como cena POV), `vignette` (usar somente se necessário após inspeção). Não integrar transições demonstrativas em lugar da atuação 3D.
- Biblioteca da série: geradores `characters.mjs`, `wardrobe.mjs`, `environments.mjs` e adereços do starter; usar setores visíveis e só incorporar modelos após verificar escala/silhueta no quadro.
- O arquivo `audio/falas.json` fixa texto e ordem, **não contém tempos estimados**. Tempos e duração surgem apenas dos WAVs.

## Pendências reais

- `GEMINI_API_KEY` não está disponível no ambiente deste processo; a chave enviada em chat não será escrita em comando, arquivo, log ou composição.
- Casting está escolhido mas audição pendente. Arte e gate temporal não aprovados. Sem áudio original não é válido fixar duração, legendas, render final ou declarar episódio completo.
