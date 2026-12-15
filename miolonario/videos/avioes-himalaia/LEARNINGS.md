# Registro de produção · aviões e Himalaia

- A narração real (85,670 s) gerou fronteiras de cenas ancoradas no áudio; a revelação das montanhas ocorre na frase “Mas existe um problema”, não após uma duração presumida.
- A pesquisa SKYbrary esclarece a formulação: em despressurização, a descida almeja aproximadamente 10.000 pés **ou uma altitude mínima segura mais alta**. O roteiro fala em 3.000 m como referência, nunca como possibilidade invariável sobre relevo elevado.
- Buscas do catálogo encontraram `caption-editorial-emphasis` e mapas genéricos; o componente de legenda instalado foi inspecionado e rejeitado por depender de layout 1920×1080, fontes remotas e outra estética. Uma faixa local com temporização palavra-a-palavra atende melhor a composição vertical e o render offline.
- A NASA não respondeu diretamente pelo servidor `eoimages.gsfc.nasa.gov`. A fotografia pública foi obtida via Wikimedia Commons, com página de origem e direitos em `FONTES.md`. Tentativa de gerar stills adicionais via serviço de imagem falhou por cota: não substituir documentação de imagem real por imagem inventada.
- Na integração SVG+GSAP, mover o grupo que também carrega `transform="translate(...) scale(...)"` pode apagar seu posicionamento. Separar grupo externo de posicionamento e grupo interno animável resolveu a aeronave que saía de quadro.
- O servidor renderizador rejeitou 0,8 GB livres no volume do workspace; o volume temporário `/tmp/opencode` tem espaço para render intermediário. Copiar somente o MP4 final para `out/` após validar.
- O check técnico não mede fidelidade 3D. Fotografia real + SVG esquemático é uma alternativa transparente, mas não cumpre integralmente a direção de modelos 3D e mapas de elevação reais; não rotular como entrega 3D final.
