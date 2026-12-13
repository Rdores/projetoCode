# Reconstrução 2D Rig — aprendizados reutilizáveis

## V04 — ritmo de montagem e som

- Alongar a passagem de tempo sem desacelerar as vozes: a edição insere 4,5 s antes de L07 e transpõe os marcadores posteriores. A pausa agora vai de 15,977 a 23,477 s. O WAV e o manifesto continuam congelados; o FLAC das falas recompõe as mesmas amostras com um bloco de silêncio adicional e é conferido contra a fonte.
- O contador começa depois de Gabriel fechar os olhos. O quarto em diagonal e a vista superior coexistem apenas durante a passagem da máscara; o recorte leva a luz da janela junto com a mudança de câmera. A mesma lógica devolve o espectador ao quarto do presente antes da primeira fala.
- Abertura: corte de detalhe para conjunto quando Lúcia aponta o problema, seguido de uma abertura de câmera. Confissão e abraço: a abertura começa no enquadramento em que Gabriel termina a fala. Na malha, os enquadramentos adjacentes reutilizam a posição final da câmera anterior.
- Do catálogo oficial HyperFrames: `organic-light-leak-overlay` inspirou a luz que percorre a cama; foi adaptado para gradiente SVG e envelope GSAP, sem `mix-blend-mode` nem blur. `svg-stroke-trace` forneceu o desenho por comprimento de caminho medido, usado nas linhas da malha. As duas fontes foram instaladas num projeto temporário, inspecionadas e portadas para o enquadramento vertical e o relógio da composição.
- Foley e tons são originais, sintetizados em `sound-v04.py`. O tecido acompanha a toalha, o colchão e o abraço; o relógio marca os cinco estados; tons discretos acompanham a lembrança e as conexões na malha. Separar a faixa de efeitos permite testar continuidade e nível sem tocar no PCM das falas.

## V03 — continuidade de ação

- O quarto deve ser reconhecível antes de mudar a câmera. Gabriel agora volta à cama depois da reação da mãe e a lente fica na diagonal enquanto ele apoia o braço, leva as pernas ao colchão, desce a cabeça e fecha os olhos. O plano alto começa só depois de a ação se completar. O eixo e a posição inicial da câmera superior foram aproximados do plano anterior.
- Em vez de trocar o casal de SVGs no contato, o abraço reaproveita pai e filho do diálogo. Ambos aproximam o peso e estreitam a distância entre os rostos; a mesma peça frontal do braço do pai é pintada sobre o filho com uma área de oclusão limitada ao ombro e tronco. Na saída o movimento é revertido progressivamente.
- Na lembrança de 25–30 s, a reação do adulto continua sendo o plano base. Um fragmento quente do passado entra atrás da linha visual dominante e se apaga antes da pergunta do menino. A voz original fica no mesmo lugar da montagem.
- Na V3 do episódio 001, a abertura usa peças persistentes com hierarquia e pivôs explícitos. O SVG canônico do Miolonário organiza ombro → cotovelo → mão. Aqui, o solver calcula apenas ângulos; manga, antebraço e mão preservam seus contornos desenhados. A mão é devolvida para a cena já com escala, espelhamento e inclinação do ator aplicados. A família tem personagens originais.

## V02 — desenho e encenação

- Começar pelos planos que exigem outro desenho. Na primeira montagem, o giro da silhueta em pé deixou Gabriel suspenso acima da cama. Na v02, a vista superior tem piso, colchão, volume do travesseiro, corpo em repouso e cobertor em primeiro plano. O corte de correspondência reaproveita as coordenadas do objeto, não o SVG em pé. Conferir 16,65 s, 17,25 s e 18,58 s.
- Preservar traços identificadores sob a troca de perspectiva e de idade: topete assimétrico nos dois Gabriéis; barba curta e camisa clara só no adulto; coque baixo e brinco de Lúcia; cachos e moletom ocre do filho. Cada cabeça tem contorno independente por vista. O traço do cenário é menos escuro que o dos atores.
- Fixar âncoras do cenário — porta à esquerda, janela atrás da cama e mesinha na junção — e variar têxteis, decoração e temperatura. Tecidos precisam de superfície, borda sobreposta, sombra de contato e dobras que acompanhem o plano.
- Abraço em contato pede arte dedicada: o filho tem cabeça de costas, o antebraço dele cruza à frente e a mão de Gabriel desaparece naturalmente atrás do ombro. Checar a preparação no perfil antes de trocar para o contato. O desenho final pode ser reutilizado como referência de oclusão, mas é específico para estas proporções.

## Usar as peças existentes

| Fonte | Interface e limites |
|---|---|
| `assets/cinema-cast.js` | `cinemaCast.draw(nome, vista, sentado)` cria grupos SVG. Vistas `front`, `quarter`, `profile`, `back`; o eixo do personagem em pé está nos pés, e o da cabeça fica próximo ao pescoço. A pose sentada desenhada foi usada em Gabriel adolescente. |
| `compositions/cinema-rig.js` | `mount(host, nome, vista, sentado)` captura as partes; `pose(rig, estado)` aplica posição, olhar, expressão e alvo da mão e devolve o punho para ancorar objetos. Pivôs do ombro definidos por vista; cotovelo resolvido com comprimentos de 68/60 unidades, alvo fora da faixa limitado à extensão possível. Para prender a toalha, o plano mantém o pivô do corpo sem inclinação; se um novo plano inclinar o corpo, transformar o punho para a coordenada real da cena. |
| `assets/cinema-sets.js` | `room(presente, camada)`, `overhead(presente)` e desenhos `asleep(nome)`/`hug()`. Compor na ordem parede/piso → cama → toalha → atores → primeiro plano. As artes superior e diagonal não compartilham geometria de cama. |
| `compositions/cinema-space.js` | `lattice()` aplica depressões em duas posições e desenha a ondulação separadamente. Memória translúcida não entra na lista de posições que deformam a malha. |

## Falha, correção e verificação

- Um comprimento correto ainda pode gerar uma pose ruim: a dobra original jogava o cotovelo para cima ao apontar, formando uma quina perto do pescoço. Corrigimos o lado da dobra para o braço próximo e substituímos a manga cilíndrica pelo contorno afunilado com punho. Rever quadros de 9,20 s e 10,80–12,45 s.
- A mão cruza a dobra da toalha antes de ela sair da cama. Depois da pega, a transformação da toalha usa o punho calculado, enquanto a mancha continua no colchão. Conferimos extremos intermediários em 11,30/11,35/11,40 s e o contraplano em 13,50 s.
- Isolar a entrada antiga: dois HTML de raiz com `data-composition-id` foram detectados pelo lint; a primeira entrada foi preservada como `index.html.v1` e só a reconstrução permanece montada. As vozes não foram alteradas.
- A busca fora de ordem reproduziu os mesmos pixels em 75,7 s. Isso testa a independência do quadro em relação ao histórico do player, não substitui assistir ao curta.

O catálogo oficial foi consultado. Os candidatos de zoom com blur, caminhada Lottie e mesh gradient não servem ao bloqueio dos atores nem à geometria da malha. As peças acima são originais deste episódio; a referência artística foi o desenho Miolonário, com inspeção do protótipo `character-motion-test`.
