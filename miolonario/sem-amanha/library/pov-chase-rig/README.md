# Rig cinematográfico exploratório para teste POV

Os dois GLBs registrados em `../characters/{clara,lucas}/rig-v1/model.glb` usam
malha humanoide **skinned**, dedos articulados e animações `Jog_Fwd_Loop` e
`Sprint_Loop` sem root motion. Não são uma atualização canônica do elenco:
textura de corpo, roupa, cabelo, expressão e aprovação final precisam de QA.
O corredor e os figurinos adicionais são gerados como fontes editáveis em
`../../tests/pov-chase/`; somente a microcena utiliza esta revisão de rigs.

Fontes originais, modelos e animações: **Quaternius**, Universal Base Characters
Standard e Universal Animation Library Standard, licença **CC0 1.0**.
Arquivos originais não foram alterados em sua licença:

- https://quaternius.com/packs/universalbasecharacters.html
- https://quaternius.com/packs/universalanimationlibrary.html
- Espelho verificável: `WaviestSun/atelier-packs`, releases `packs-2` e
  `characters-1`, contendo os ZIPs originais sem modificações.
- SHA-256 ZIP base: `fdbf1804c90dfc1ea03e992bff7da2dfd1a79318e13270a660180f9308455f40`
- SHA-256 ZIP animações: `cc73fc4e495b82958207316596317a3f40b9fa38065bde1027937452da537724`
- `npm ci` nesta pasta; extrair ambos os ZIPs no mesmo diretório;
  `node build.mjs /caminho/para/diretorio-extraido`; registrar os GLBs
  de `models/` com `../../engine/library.mjs register`.

O runtime Three.js/GLTFLoader empacotado em `runtime.mjs` pode ser regenerado
com `npm run bundle`; Three.js usa licença MIT (ver `LICENSE-THREE.txt`).
Os scripts e os materiais/cenário originais escritos para este teste permanecem
editáveis; não dependem de download durante a renderização.
