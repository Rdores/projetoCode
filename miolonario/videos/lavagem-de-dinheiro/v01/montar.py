import json,pathlib as p
w=json.load(open('tempo.json'))
for i,s in {5:'reais.',6:'Mas',15:'centavo.',16:'Porque',34:'veio.',35:'Mas',68:'produtos.',91:'iguais.',92:'Só',121:'pergunta:',131:'a',133:'empresa.',151:'Por',156:'Coaf',161:'suspeitas',162:'e,',170:'às',173:'Mas',186:'um',209:'bitcoins',220:'apreenderam',227:'momento,',228:'três',231:'seiscentos',258:'legal.',259:'Só',274:'história.',275:'Investigar',278:'reconstruí-la.',291:'Miolonário.'}.items():w[i][2]=s
w[278][1]=w[279][1];del w[279]
w[2][2]='dez'
groups=[]
cuts=[0,2,4,6,9,11,13,16,19,21,24,26,29,31,33,35,38,41,44,47,50,53,55,58,60,63,65,67,69,71,73,75,78,81,83,85,87,89,92,94,96,98,100,103,105,107,110,113,115,117,119,122,125,127,129,132,134,137,139,141,143,146,148,151,153,155,158,160,162,165,168,170,173,176,178,180,182,184,186,188,191,193,196,198,200,203,205,207,210,212,215,218,221,224,226,228,230,232,235,237,239,241,243,245,247,249,252,254,256,259,262,264,266,268,270,273,275,277,279,282,285,288,291]
for a,b in zip(cuts,cuts[1:]):groups.append(w[a:b])
clips=''.join(f'<video muted playsinline class="clip" id="plano{j}" data-start="{a}" data-duration="{d}" data-track-index="0" src="assets/c{i}.mp4"></video>\n' for j,(a,i,d) in enumerate([(0,0,3),(3,1,3),(6,2,3.6),(24.2,3,3.2),(27.4,4,3),(33.2,5,2.4),(43,9,6.4),(49.4,6,5.6),(62.2,7,5.2),(106.4,0,3),(109.4,2,3.6),(119,8,4)]))
html='''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Miolonário • A origem</title><style>
@font-face{font-family:Manrope;src:url(assets/fonts/manrope.woff2)}@font-face{font-family:Space;src:url(assets/fonts/space-grotesk.woff2)}
*{margin:0}body,main{background:#102733;width:720px;height:1280px;overflow:hidden}main,video,canvas{position:absolute;inset:0;width:720px;height:1280px}canvas{z-index:2}#legendas{z-index:3}
</style><script src="assets/gsap.min.js"></script></head><body><main data-composition-id="origem" data-width="720" data-height="1280" data-fps="30" data-start="0" data-duration="128">
'''+clips+'''<canvas data-layout-allow-overflow id="arte" width="720" height="1280" class="clip" data-track-index="1" data-track-kind="graphics" data-start="0" data-duration="128"></canvas>
<canvas id="legendas" width="720" height="1280" class="clip" data-track-index="2" data-track-kind="captions" data-start="0" data-duration="128"></canvas>
<audio id="mix" src="assets/master.wav" data-start="0" data-duration="128" data-track-index="3"></audio></main>
<script src="falas.js"></script><script src="arte.js"></script></body></html>'''
p.Path('index.html').write_text(html)
p.Path('falas.js').write_text('const falas='+json.dumps(groups,ensure_ascii=False)+';')
