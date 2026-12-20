# Sem Amanhã • Segunda-feira | EP001 V04

Projeto editável em `film/`. A planta é uma proposta para aprovação, não cânone. **Não** depende dos geradores ou mapas antigos. `SPEC.md` é a planta em metros, `routes.mjs` contém o percurso e os tempos, `sets.mjs` os ambientes e `gallery.mjs` a Galeria das Mangueiras. O motor usa um único espaço para o campus e câmera de Lucas. O terraço superior dá acesso à galeria; o pátio visto do abrigo fica dois níveis abaixo da entrada. O corredor de serviço fica fora de quadro. Não há escolha canônica.

## Reconstrução

A partir desta pasta, com as dependências do estúdio instaladas, executar:

```sh
node prepare.mjs
../../../../../.venv/bin/python mix.py
node audit.mjs
node capture.cjs qa
./render.sh
../../../../../.venv/bin/python verify.py
```

O exportador se recusa a substituir a entrega existente. `node prepare.mjs` materializa em `assets/` apenas os dois rigs, runtime e GSAP. `mix.py` requer NumPy, SciPy e FFmpeg. O diretório `/tmp/opencode/sem-stems` recebe os cinco stems estéreo de 48 kHz, pré-master e master; o WAV da composição é copiado para `assets/master.wav`. Os WAVs e os quadros podem ser reconstruídos sem credenciais e não são dependências externas. Para alterar os cortes, use `../production/v04-measured-cuts.json` e `../audio/cuts-v04/`. O inventário histórico em `dialogue.json` inclui palavras alinhadas e a comparação entre as duas versões, regenerável com `node inventory.mjs` no ambiente de produção. A ausência dos masters históricos no checkout não impede o render.

`index.html` registra a composição HyperFrames `segunda`. `film.mjs` chama a mesma avaliação absoluta no seek e na exportação: Three.js → canvas → quadros JPEG 0,963 → FFmpeg, sem gravar o tempo real do navegador. Chrome headless com WebGL2/SwiftShader e `puppeteer-core` são necessários. `CHROME` pode indicar o executável e `PP` o diretório contendo `puppeteer-core`; sem eles, o script procura instalações locais do HyperFrames e do npm. Os quadros de trabalho de `render.sh` ficam em `/tmp/opencode/frames/`; `FIRST_FRAME` permite retomar uma captura interrompida no mesmo projeto. Não executar duas capturas no mesmo destino. Para conferir amostras: `node capture.cjs 0,32,58,67.3,80,94.7,123,138`.

## Recursos e atribuição

- Arquitetura, mobiliário, calçada, veículos, arborização, figurinos, expressões, mãos em POV, interfaces e multidão distante: criação procedural para esta montagem. Cartela baseada na referência oficial do próprio projeto `../../../referencias/titulo.html`.
- Corpos próximos: Quaternius, Universal Base Characters e Universal Animation Library, CC0 1.0. Modelos skinned registrados em `../../../library/characters/{clara,lucas}/rig-v1/`. Reutilização da corrida Sprint_Loop para o tronco, solução de duas juntas para apoio dos pés e gestos. Three.js/GLTFLoader MIT conforme `../../../library/pov-chase-rig/LICENSE-THREE.txt`; GSAP já integrado ao projeto. Não redistribuir ferramentas como material autoral.
- Vozes: tomadas Gemini do próprio episódio, Zubenelgenubi, Fenrir e Leda, cortes preservados. Os originais contínuos foram mantidos; há retomadas anteriores documentadas no manifesto de cortes. Nenhuma chamada TTS nesta montagem. O texto do roteiro coincide com os 20 textos do manifesto V04. A gravação só foi conferida via metadados e ASR, que normaliza contrações e pode errar (por exemplo “a manhã” em L01). O texto e a interpretação ouvidos ainda precisam de conferência humana.
- Som: biblioteca sintética própria `../../../library/audio/`, síntese determinística adicional e fragmentos curtos das próprias vozes para conversas indistintas. `cues.json` registra arquivos, hashes, presença, origem, tempos, recortes, posições, ganho antes da automação, reverb e filtro. Não havia nenhum dos 12 binários externos no caminho indicado; nenhum foi incorporado. As ambiências e gritos são estilizados, não gravações documentais. Sinal elétrico único no retorno do título, respiração sem passos, esforço com queda gradual. Não há música.

## Evidências e limites

- `clearances.json`: distâncias mínimas e tempos de amostragem a 120 Hz. Centros de Lucas, Dante, Clara, professor e estudante; mesas, abertura da sala, folha aberta e varredura angular de P1. O teste não modela contatos de todos os vértices, cabelos, mãos ou todos os figurantes.
- `qa.json`: 987 amostras, todos os quadros de 69 a 96 s, hashes por amostragem de pixels em seis buscas repetidas. Em `continuity`, cada entrada contém tempo, vetores [x,y,z,orientação da rota,velocidade,orientação do corpo e direção da cabeça quando disponível] na ordem Lucas/Dante/Clara/professor/estudante e ângulo de P1. `handle` mede pulso–alvo, não a ponta do dedo. `stance` mede deslocamento em metros por quadro de apoio estimado, não todos os quadros de marcha. `speech.mjs` resume aberturas da boca a 30 Hz pela energia dos WAVs, não reconhecimento fonético.
- `delivery.json`: dados de mídia e comparação entre a voz, master e AAC decodificado, gerada por `verify.py`. Ver também `REVIEW.md`. Nenhum desses testes é aprovação artística.
