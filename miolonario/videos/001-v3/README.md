# Miolonário 001 · V3

Versão completa do episódio, montada a partir da abertura V2 aprovada e da narração/encerramento oficiais.

## Fonte

`assemble.mjs` lê os projetos `001-abertura-v2` e `001-riqueza-mundial`, copia a mídia para `project/` e gera as composições a partir de `shots.mjs`. Os arquivos em `project/` não são versionados; a fonte versionada está em `shots.mjs` e `assemble.mjs`.

## Mudanças principais

- Cenas 01–03: abertura V2 sem reconstrução. A caminhada experimental foi substituída por atuação estacionária (pés apoiados, olhar e gesto na direção da moeda).
- Cenas 04–19: quadros editoriais planos, com contorno, apoios e profundidade coerentes; multidão e matriz ilustrativas sem escala literal.
- Close do celular: mesma interface aprovada, com polegar e palma repintados sobre o aparelho.
- Encerramento: sala de aula e CTA visual preservados, sem narração da publicidade.
-legendas e SFX oficiais reaproveitados.

## Dados

Os números seguem UBS Global Wealth Report 2026 (dados de 2025): 56 mercados, amostra que representa mais de 92% da riqueza mundial estimada; a soma das faixas de patrimônio é US$ 516,69 trilhões, arredondada para US$ 517 trilhões na narração. A fala não foi alterada; a imagem explica o recorte da amostra. Detalhes em `../001-riqueza-mundial/FONTES.md`.

## Comandos

```sh
node --test ../../engine/*.test.mjs
node assemble.mjs
node <skill>/scripts/plugin-cli.mjs --cli-version 0.10.39 check project --json
node <skill>/scripts/plugin-cli.mjs --cli-version 0.10.39 render project --output ../../../out/miolonario-001-v3.mp4 --quality delivery
```

Saída: `out/miolonario-001-v3.mp4`. Revisão temporal em velocidade normal permanece como etapa humana; os quadros foram inspecionados por amostragem.
