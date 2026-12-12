# Character Motion — direção e implementação

Estilo de animação narrativa 2D cut-out, com personagens cartunizados, contornos consistentes, cores chapadas, cenários ilustrados e atuação corporal. Não confundir com Motion Editorial (tipografia, mapas, gráficos e montagem) nem Cinematic 3D (personagens e ambientes tridimensionais).

## Método obrigatório
Antes de implementar, ler AGENTS.md, GEMINI-TTS.md, consultar o catálogo HyperFrames e inspecionar os componentes existentes. Reutilizar ferramentas verificadas; não inventar APIs. Trabalhar com SVG e GSAP na timeline seekable do HyperFrames. Não usar timers independentes, aleatoriedade não determinística ou animações que dependam do relógio real.

## Character Engine
Construir SVG com grupos nomeados: root, pelvis, torso, neck, head, upperArmL/R, forearmL/R, handL/R, thighL/R, shinL/R, footL/R. Usar hierarquia de grupos e pivôs anatômicos locais, sobrepor juntas para evitar frestas. Cabeça e mãos devem ter desenho coerente com a pose. Criar silhueta expressiva, proporções constantes, paleta e espessura de traço consistentes. Não substituir desenho por caixas e círculos genéricos. Separar roupa, cabelo e acessórios. Preparar poses frontal e três quartos quando necessárias; não simular rotação 3D impossível com simples scaleX.

## Expression Engine
Separar pupilas, olhos, pálpebras, sobrancelhas e boca. Usar poses neutra, feliz, triste, surpresa, irritada e desconfiada; combinar olhar, sobrancelha, boca e inclinação da cabeça. Piscadas rápidas e naturais, sem desaparecer o rosto inteiro. Para boca, criar variantes fechada (M/B/P), aberta (A), arredondada (O/U), larga (E/I), dentes/lábio (F/V), repouso. Trocar visemas discretamente na timeline ou interpolar paths compatíveis. Usar áudio real do Gemini antes da sincronia. Rhubarb Lip Sync é candidato a testar com reconhecedor phonetic para português; não presumir instalado nem precisão perfeita. Faster-whisper dá timestamps de palavras, não fonemas. Se não houver alinhamento fonético, usar abertura aproximada por energia do áudio e declarar a limitação. Não fazer boca mexer durante silêncio.

## Scene Engine
Criar cenário em grupos background, midground, props, actors, foreground. Exemplo sala: parede, rodapé, piso em perspectiva, sofá com almofadas, tapete, quadro, luminária, janela. Usar perspectiva coerente, sombras de contato, contraste que destaque personagens, escala de objetos compatível. Objetos interativos em grupos próprios com pivôs: porta, gaveta, relógio, interruptor. Compor câmera com enquadramento, espaço para ação e área segura; parallax discreto somente quando fizer sentido. Evitar excesso de elementos e sobreposição indevida. SVG é opção inicial; imagens externas licenciadas ou geradas podem complementar, sem presumir disponibilidade de gerador.

## Animation Engine
Criar poses-chave e interpolar com GSAP; antecipação, ação, recuperação e settle. Caminhada: alternância de pernas e braços, contato do pé com piso, transferência de peso; evitar deslizar. Gestos: ombro lidera, cotovelo acompanha, mão finaliza. Respiração e piscadas discretas. Câmera: pan e zoom motivados pela narrativa, sem tremores arbitrários. Usar timeline única ou timelines filhas sincronizadas; toda cena deve ser reproduzível ao buscar qualquer instante. Não criar funções scene.load ou character.speak fictícias: implementar e testar antes de documentar como disponíveis.

## Teste inicial (5 segundos)
Formato 1280x720, 30 fps, horizontal, 150 frames. Sala ilustrada, um personagem em três quartos, plano médio.
0–1s: estabelecer ambiente, personagem em repouso e piscar.
1–2s: olhar para câmera, levantar sobrancelhas e antecipar gesto.
2–4s: falar frase curta em português com áudio Gemini aprovado, gesticular, visemas sincronizados conforme ferramenta disponível.
4–5s: expressão surpresa, recuperação do gesto e leve aproximação de câmera.
Ajustar fala para caber sem cortar; se áudio exceder janela, gerar frase mais curta ou redistribuir dentro dos cinco segundos. Não inventar duração do áudio.
Validar catálogo, check, snapshots em 0/1/2/3/4/4.9s e render. Conferir pivôs, frestas, anatomia, recortes, legibilidade, continuidade, sincronia e ausência de movimento labial no silêncio. Relatar falhas e corrigir antes de expandir. Não declarar sucesso sem render real.

## Entrega e evolução
Criar protótipo isolado em miolonario/videos/character-motion-test/. Manter SVGs, código, áudio e metadados separados. Só promover componentes para biblioteca reutilizável depois de validar o teste. Não alterar motor existente nem projetos antigos sem necessidade. Este documento é especificação de implementação, não prova de que os quatro motores já existem.
