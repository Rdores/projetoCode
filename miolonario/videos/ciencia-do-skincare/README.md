# Miolonário · A ciência por trás do skincare

Produção solicitada: documentário científico animado, 720 × 1280, 30 fps, treze cenas. **Estado: V02 em `out/ciencia-do-skincare-v02.mp4` verificada tecnicamente e aguardando revisão humana em velocidade normal.** A V01 permanece em `out/ciencia-do-skincare.mp4`; não está aprovada para publicação. O roteiro verbal é o briefing recebido; não inventar um trecho extra para a frase final cortada.

## Direção

O mesmo protagonista atravessa banheiro, microscópio e rua: a gota que escorre do rosto abre a anatomia; a gota de sebo leva à água e à química; a espuma abre a micela; o tijolo da barreira vira um corte de pele; o sol abre o espectro e o DNA. A recompensa é compreender, não apagar a acne. Tom luminoso e curioso, sem ridicularizar a pele nem a masculinidade. Texto do balão inicial e seu retorno no final são apenas visuais.

Paleta por função: água `#28B8D4` / `#BDF2F4`; sebo `#F2B84A`; pele `#F1A690` / `#BC6D68`; cuidado `#36B999`; UV `#8755BC`; inflamação `#D95657`; contorno `#263C49`; ambientes `#F6EBD7` / `#D9F2ED`. O quadro cotidiano deve continuar claro; contraste e contornos permanecem legíveis no celular. Tipografia editorial sem cards genéricos sobre o assunto.

O personagem em `personagem.svg` é **arte conceitual original, ainda não aprovada**. Contém somente `g`, `path`, `rect`, `ellipse`, sem `transform`, compatíveis com o compilador `svg-billboard.mjs` de Newton. Os 18 pivôs previstos são `hipL`, `kneeL`, `footL`, `hipR`, `kneeR`, `footR`, `armL`, `elbowL`, `handL`, `armR`, `elbowR`, `handR`, `head`, `eyeL`, `eyeR`, `browL`, `browR`, `mouth`. `styleframe-integrado.svg` é a **prévia estática 2D** para aprovar aparência e composição; NÃO é cenário 3D nem teste de runtime: execute `.venv/bin/python miolonario/videos/ciencia-do-skincare/build_styleframe.py` para reconstruí-la. Antes de animar, conferir continuidade das juntas em poses extremas, mãos no rosto e espelho; o SVG plano não deve ser apresentado como modelo 3D. Banheiro e exterior terão geometria, câmera e oclusão Three.js próprias; cortes anatômicos e moléculas receberão modelagem científica original.

## Produção em gates

1. **Iniciar / direção:** fixar roteiro recebido, fontes, storyboard, casting e visual; confirmar o fragmento final do briefing, interrompido em “Encerre com uma composição”.
2. **Preparar:** com direção e estilo aprovados, gerar locução Gemini `gemini-3.8-flash-tts`, escutar, medir WAV e alinhar palavras; nenhum tempo de cena será estimado como definitivo.
3. **Cortes → motion-mapa → assets:** anotar cortes por quadro a partir do áudio, trajetórias, poses, fontes e licença; aprovar o styleframe integrado antes de animar.
4. **Motion-render → câmera → sfx:** testar 3–4 segundos do runtime antes de montar as treze cenas; executar check, amostrar snapshots, render, verificar ffprobe e pedir revisão temporal humana caso não seja possível assistir e ouvir a montagem.

Os arquivos em `../isaac-newton/` são referência de arquitetura **somente leitura**. A raiz do repositório contém outras produções e alterações preexistentes; não sobrescrever a V01 ao gerar novas versões em `out/`.

## Voz e som

Narrador documental brasileiro: Charon como candidato inicial, voz calorosa e clara, curiosidade nas descobertas, pausa antes de “Calma lá”, humor seco no fecho. Testar audição antes de aprovar; protagonista não fala, balões não são lidos. Trilha e foley originais compostos localmente, sem amostras externas; uma voz WAV aprovada e alinhada, SFX abaixo dela. Sem `GEMINI_API_KEY` ou sem audição aprovada, não substituir a voz por outro motor.

## Recurso de catálogo

Pesquisa no catálogo oficial (tier local `words`): `match-cut` (componente, continuidade circular), `vox-annotate` (componente, anotações de **texto**, não rótulos ancorados no espaço 3D), `exploded-stack` (bloco 3D para camadas) e `particle-image-reveal` (partículas determinísticas). Os dois primeiros foram instalados e inspecionados em `compositions/components/`, mas **ainda não integrados**: `match-cut` usa fundo escuro e cena de botão/sucesso incompatíveis com a narrativa, exigindo adaptação da troca geométrica e da paleta; `vox-annotate` ancora o conector em uma palavra, não em um poro projetado, então só pode servir a um rótulo editorial, não ao callout anatômico. Não há item apropriado para construir moléculas de água, glicerina, ácido salicílico, micelas nem anatomia folicular cientificamente correta: desenhar essas representações especificamente e validar com fontes. Não usar `exploded-stack` literalmente como pele sem substituir sua geometria e seus rótulos.

## Fontes e cuidados científicos

- [American Academy of Dermatology — diagnóstico e tratamento da acne](https://www.aad.org/public/diseases/acne/derm-treat/treat): ácido salicílico pode desobstruir poros e esfoliar; sem promessa de resultado imediato.
- [AAD — acne que não melhora](https://www.aad.org/public/diseases/acne/diy/wont-clear): óleo, obstrução, bactérias e inflamação são fatores; acne não é julgamento de higiene.
- [AAD — cuidados com exposição solar](https://www.aad.org/public/everyday-care/skin-care-secrets/routine/workout-affect-skin): amplo espectro, FPS ≥ 30, reaplicação e proteção complementar.
- [Understanding the Epidermal Barrier](https://pmc.ncbi.nlm.nih.gov/articles/PMC5608132/): corneócitos são “tijolos”; lipídios intercelulares, inclusive ceramidas, fazem parte da matriz (“cimento”).
- [NCI — Genetics of Skin Cancer](https://www.cancer.gov/types/skin/hp/skin-genetics-pdq): fotoprodutos UV em pirimidinas adjacentes; dano não equivale automaticamente a câncer.
- [Sunscreens: A narrative review](https://pmc.ncbi.nlm.nih.gov/articles/PMC11608887/): absorção é importante para filtros minerais e orgânicos; não desenhar todos os minerais como espelhos.

**Revisão de roteiro visual:** o sebo e os lipídios entre corneócitos são compartimentos diferentes, não um único “cimento”; água polar e óleo não são ímãs que se repelem; o H₂O é neutro no conjunto apesar de δ−/δ+; o ácido salicílico não “derrete” tecido; a molécula C₇H₆O₃ é ácido *orto*-hidroxibenzoico (OH adjacente a COOH); UV é invisível e violeta é codificação visual; UVB pode gerar dímeros de pirimidina, UVA também causa danos oxidativos. Micela é modelo ilustrativo; limpeza real depende de formulação, concentração e uso. Nenhuma escala anatômica será sugerida como real sem legenda “esquemático / fora de escala”.

## Checklist de aprovação pendente

- [ ] Encerramento completo do briefing (última frase veio truncada).
- [ ] Aprovação humana visual do personagem, banheiro e pele em corte (a composição foi animada a pedido de conclusão sem novas pausas).
- [ ] Teste de atuação e aprovação auditiva da locução.
- [ ] Revisão científica dos frames de H₂O, ácido salicílico, micela, estrato córneo e DNA.
- [x] Check, snapshots, render e verificação técnica do MP4 final.
- [ ] Revisão humana do MP4 completo em velocidade normal.

## Reconstruir e validar

Após instalar as dependências já usadas na raiz:

```sh
.venv/bin/python miolonario/videos/ciencia-do-skincare/preparar_audio.py  # só se faltar voz; reutiliza trechos
node miolonario/videos/ciencia-do-skincare/build.mjs
.venv/bin/python miolonario/videos/ciencia-do-skincare/qa_science.py
npm run check -- miolonario/videos/ciencia-do-skincare --no-browser-gpu
npm run render -- miolonario/videos/ciencia-do-skincare --fps 30 --workers 3 --no-browser-gpu --strict --output /tmp/opencode/ciencia-do-skincare-v02.mp4
.venv/bin/python miolonario/videos/ciencia-do-skincare/qa_render.py /tmp/opencode/ciencia-do-skincare-v02.mp4 out/ciencia-do-skincare-v02.mp4
```

Se `out/` não tiver espaço suficiente para intermediários, renderizar para `/tmp/opencode/ciencia-do-skincare.mp4`, verificar o resultado e então copiar o MP4 para `out/`. Não eliminar renders antigos para liberar espaço sem autorização. Revisões e limites reais estão em `REVIEW.md`.
