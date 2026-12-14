# Segue Miolonário · encerramento oficial

`segue-miolonario.mp4` é a vinheta fixa: 8,2 s, vertical 720 × 1280, 30 fps. A sala, o personagem, o quadro, a aproximação e a voz vêm do encerramento de `001-riqueza-mundial`, também usado em `001-v3`. O texto “Segue Miolonário” substitui a publicidade no quadro. A trilha autoral e os efeitos de aproximação e giz são do próprio episódio 001.

## Anexar a um episódio

Da raiz do repositório, com Node.js e FFmpeg/ffprobe instalados:

```sh
node miolonario/branding/encerramento/anexar.mjs out/episodio.mp4 out/episodio-com-encerramento.mp4
```

O comando usa a vinheta já renderizada e copia os streams quando compatíveis. Caso contrário, converte para H.264/AAC estéreo, 720 × 1280 a 30 fps, preservando a proporção com margens quando necessário. Acrescente `--suave` para também escurecer os últimos 0,43 s da imagem do episódio até o tom de entrada da vinheta, sem encurtar a faixa de áudio. O destino precisa ser um MP4 novo em uma pasta existente.

## Editar a assinatura

Abra `index.html` no HyperFrames. `build.mjs` reaproveita as fontes do episódio 001 e monta `compositions/quadro.html` e `assets/`. Para atualizar o master após uma edição do código, execute `node miolonario/branding/encerramento/build.mjs` e renderize a pasta pelo HyperFrames. As futuras montagens só precisam do MP4 pronto.
