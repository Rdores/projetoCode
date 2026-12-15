"""Gera cenas SVG editoriais sincronizadas com a narração medida; sem mídia em rede."""
from __future__ import annotations
import html
import json
from pathlib import Path

HERE = Path(__file__).parent
DATA = json.loads((HERE / "assets/narracao.json").read_text())
END = 86.2
BOUNDS = [0, 8.96, 19.48, 22.98, 29.62, 34.28, 50.42, 54.10, 61.0, 75.68, END]
NAMES = ["contradicao", "geografia", "cabine", "oxigenio", "mascaras",
         "descida", "cadeia", "ventos", "alternativas", "conclusao"]
COLORS = ["#daf3fa", "#e8f4eb", "#d7f1fa", "#e8fff5", "#f3ede1",
          "#eaf4f1", "#e6f1e7", "#e1f2f6", "#e6f3ee", "#e9f6f2"]

def text(x, y, value, size=36, color="#eff9fa", cls=""):
    return f'<text x="{x}" y="{y}" fill="{color}" font-size="{size}" class="{cls}">{html.escape(value)}</text>'

def plane(x=360, y=500, s=1):
    # Airliner top silhouette: tapered fuselage, swept wings, engine nacelles and empennage.
    return f'''<g transform="translate({x} {y}) scale({s})"><g data-hero="plane">
      <path d="M-14 -176 Q-7 -193 0 -197 Q8 -193 14 -176 L18 -69
        L171 39 Q183 49 175 60 L163 64 L19 12 L17 109
        L79 154 Q85 160 79 166 L15 145 L11 175 Q7 187 0 189
        Q-7 187 -11 175 L-15 145 L-79 166 Q-85 160 -79 154
        L-17 109 L-19 12 L-163 64 L-175 60 Q-183 49 -171 39
        L-18 -69 Z" fill="#f8fcfb" stroke="#497084" stroke-width="4"/>
      <path d="M-9 -173 Q0 -189 9 -173 L10 -116 Q0 -128 -10 -116Z" fill="#284d62"/>
      <path d="M0 -100V171 M-161 52L-25 -49 M161 52L25 -49" fill="none" stroke="#a8cbd2" stroke-width="3"/>
      <path d="M-27 -30 Q-44 -30 -46 -18 L-45 41 Q-39 52 -28 46Z M27 -30 Q44 -30 46 -18 L45 41 Q39 52 28 46Z" fill="#cbd8da" stroke="#426276" stroke-width="3"/>
      <path d="M-37 -27L-37 40 M37 -27L37 40" stroke="#29516b" stroke-width="5"/>
      <path d="M-17 119 L-75 155 M17 119 L75 155" stroke="#2e5870" stroke-width="3"/>
      <circle cx="-10" cy="-99" r="3" fill="#c1d8db"/><circle cx="10" cy="-99" r="3" fill="#c1d8db"/>
    </g></g>'''

def mountains():
    return '''<g data-hero="terrain">
      <path d="M-150 920L-5 710 97 782 224 566 313 666 467 495 584 697 738 571 854 782V1280H-150Z" fill="#718e99"/>
      <path d="M-150 984L-8 819 86 910 220 650 302 753 468 575 584 774 740 675 840 843V1280H-150Z" fill="#9eb8ae"/>
      <path d="M-150 1044L0 912 118 989 225 751 322 828 466 665 564 840 712 753 850 928V1280H-150Z" fill="#416b70"/>
      <path d="M185 694L224 650 261 699 239 692 222 676 204 704Z M425 620L468 575 511 640 478 624 461 608 444 627Z M-29 860L-8 819 18 858Z" fill="#f1f9f4" opacity=".95"/>
      <path d="M0 1011L146 937 207 1014 323 846 420 1018 575 883 720 988V1280H0Z" fill="#174d5a" opacity=".8"/>
    </g>'''

def map_panel(extra=""):
    return f'''<g data-hero="map">
      <rect x="73" y="338" width="574" height="644" rx="24" fill="#e2e9dc" stroke="#9ab6ac" stroke-width="3"/>
      <path d="M77 703 Q201 726 286 769 Q380 786 645 802V976H77Z" fill="#7fae79"/>
      <path d="M77 661 Q219 670 274 707 Q383 755 646 743V803 Q375 790 280 767 Q150 726 77 709Z" fill="#698877"/>
      <path d="M77 340H646V742 Q406 753 282 704 Q188 672 77 661Z" fill="#c4bd97"/>
      <path d="M92 660 Q235 663 287 701 Q433 752 634 731" fill="none" stroke="#f7f5e1" stroke-width="26"/>
      <path d="M92 660 Q235 663 287 701 Q433 752 634 731" fill="none" stroke="#5f7c6e" stroke-width="4"/>
      <path d="M100 635 Q261 635 314 677 Q481 729 628 705" fill="none" stroke="#f5f5e8" stroke-width="8" opacity=".65"/>
      {text(116,430,"PLANALTO TIBETANO",23,"#41524a")}
      {text(135,832,"ÍNDIA",29,"#244c47")}
      {text(276,750,"NEPAL",20,"#18372e")}
      {text(315,616,"CHINA",25,"#556453")}
      {text(309,677,"HIMALAIA",20,"#304d4c")}
      <circle cx="368" cy="709" r="8" fill="#e9af48" stroke="#fff" stroke-width="3"/>
      {text(382,696,"EVEREST",20,"#173a39")}
      {extra}
    </g>'''

def header(number, line):
    return f'''<g>{text(80,323,f"MIOLONÁRIO  /  {number:02d}",19,"#a7d1c7")}
      {text(80,256,line,43,"#f4faf5","title")}</g>'''

def footer(label):
    return text(80,1050,label,19,"#badbd7","minor")

def content(i):
    if i == 0:
        return (plane(340,485,.81)+header(1,"Acima do Everest.")
                +'''<g data-hero="scale"><path d="M587 359V886" stroke="#e8f6ed" stroke-width="3"/>
                <path d="M572 365H603 M572 559H603" stroke="#f5c962" stroke-width="4"/>
                <path d="M572 828H603" stroke="#f7f9f0" stroke-width="4"/></g>'''
                +text(306,383,"11.000 m  ·  AVIÃO",23,"#f9cd69")
                +text(345,590,"8.849 m  ·  EVEREST",21)
                +'<rect x="289" y="630" width="284" height="61" rx="11" fill="#123b4e" opacity=".9"/>'
                +text(302,677,"2.151 m de diferença",26,"#fff3c9")
                +footer("Altitude de cruzeiro × ponto mais alto"))
    if i == 1:
        return (header(2,"A dimensão do relevo")+map_panel('''<path data-hero="route" d="M93 898 Q132 757 200 763 Q374 823 618 870" fill="none" stroke="#f7c765" stroke-width="5" stroke-dasharray="13 8"/>
        <path d="M155 542Q332 511 558 581" fill="none" stroke="#f5f8ee" stroke-width="3" stroke-dasharray="8 10" opacity=".75"/>''')
                +footer("Rotas esquemáticas · não representam tráfego real"))
    if i == 2:
        seats = ''.join(f'<g transform="translate({x} {y})"><rect x="-36" y="-43" width="72" height="88" rx="18" fill="#a9ccd0" stroke="#346273" stroke-width="4"/><rect x="-28" y="-29" width="56" height="45" rx="13" fill="#e3f0e7"/></g>'
                        for y in (479,637,795) for x in (190,530))
        return (header(3,"Por dentro da cabine")+f'''<g data-hero="cabin">
        <rect x="79" y="349" width="562" height="640" rx="250" fill="#dcebe6" stroke="#618794" stroke-width="17"/>
        <rect x="302" y="379" width="116" height="573" rx="53" fill="#849fa1"/>
        {seats}<path d="M103 437H624 M103 899H624" stroke="#f6fded" stroke-width="4" opacity=".7"/></g>'''
                +text(84,1050,"PRESSÃO INTERNA",23,"#f6c96f")+text(426,1050,"EXTERNA",23,"#a9d8df"))
    if i == 3:
        particles = ''.join(f'<circle cx="{112+(k*89)%486}" cy="{402+(k*61)%464}" r="{5+k%4}" fill="#e8faf6" opacity=".82"/>'
                            for k in range(28))
        return (header(4,"Oxigênio sob pressão")+f'''<g data-hero="molecules">
        <circle cx="356" cy="655" r="238" fill="#397c8a" opacity=".37" stroke="#9ae0df" stroke-width="3"/>
        {particles}
        <path d="M352 411V664 M352 664 Q276 673 245 806 M352 664 Q437 673 470 806" stroke="#bedcdb" stroke-width="32" fill="none" stroke-linecap="round"/>
        <ellipse cx="242" cy="794" rx="92" ry="115" fill="#e1a7a1" opacity=".85"/>
        <ellipse cx="470" cy="794" rx="92" ry="115" fill="#e1a7a1" opacity=".85"/></g>'''
                +text(107,1069,"O₂ continua presente.",32,"#f7cf75")
                +text(80,1133,"Menor pressão → menor absorção",19,"#badbd7"))
    if i == 4:
        masks = ''.join(f'''<g data-hero="mask" transform="translate({x} 0)">
          <path d="M0 459V669" stroke="#a9d8d7" stroke-width="7"/>
          <path d="M-48 663Q0 624 48 663L36 719Q0 741 -36 719Z" fill="#f9cf7c" stroke="#fff3c7" stroke-width="5"/>
          <path d="M-33 683Q0 703 32 683" stroke="#c17d63" stroke-width="3" fill="none"/></g>'''
                        for x in (203,360,517))
        return (header(5,"Oxigênio de emergência")+f'''<g data-hero="masks">
        <rect x="72" y="333" width="576" height="156" rx="35" fill="#587b8b"/>
        <rect x="94" y="371" width="532" height="76" rx="21" fill="#dae5dc"/>
        {masks}</g><g data-hero="reserve">
        <rect x="117" y="856" width="488" height="31" rx="15" fill="#6b8381"/>
        <rect data-hero="fuel" x="117" y="856" width="488" height="31" rx="15" fill="#f5cc70"/></g>'''
                +text(154,822,"RESERVA LIMITADA",26,"#f6d68a")
                +footer("O tempo disponível varia conforme o sistema"))
    if i == 5:
        return (header(6,"A descida impossível?")
                +'''<g data-hero="profile">
                <path d="M160 367V943" stroke="#9bbabb" stroke-width="3"/>
                <path d="M150 386H600 M150 762H600 M150 898H600" stroke="#c5e2db" stroke-width="2" stroke-dasharray="9 10"/>
                <path data-hero="descent" d="M208 413 C350 469 473 605 534 873" fill="none" stroke="#f6c969" stroke-width="8" stroke-linecap="round"/>
                <path data-hero="escape" d="M355 542 Q452 552 618 468" fill="none" stroke="#8ce4bd" stroke-width="7" stroke-dasharray="14 10"/>
                <path data-hero="wall" d="M64 928L154 727 245 806 358 549 447 743 546 626 657 788V1044H64Z" fill="#527d79" stroke="#d8ecdb" stroke-width="4"/>
                <path data-hero="danger" d="M229 805L358 549 448 743 548 628V850H229Z" fill="#df6860" opacity=".34"/>
                </g>'''
                +plane(212,408,.42)
                +text(170,352,"11.000 m",28,"#f6d47e")
                +text(173,734,"3.000 m",28,"#dcf4e3")
                +'<g data-hero="terrain-label">'
                +text(361,523,"TERRENO",27,"#f9e8dd")
                +text(358,562,"> 8.000 m",22,"#ffd4c0")+'</g>'
                +text(80,1140,"Esquema vertical · altitudes não em escala",19,"#d8eae3"))
    if i == 6:
        return header(7,"Não é só o Everest")+map_panel('''<g data-hero="extent"><path d="M97 661 Q245 636 303 686 Q426 750 628 719" fill="none" stroke="#f8c770" stroke-width="18" opacity=".7"/>
        <path d="M95 660 Q260 650 314 685 Q471 742 633 722" fill="none" stroke="#fff7d2" stroke-width="3"/></g>''')+footer("Nem toda a região ultrapassa 8.000 m")
    if i == 7:
        curves = ''.join(f'<path d="M-40 {511+j*58}Q133 {483+j*58} 250 {575+j*54}T550 {543+j*58}Q631 {490+j*56} 770 {535+j*58}" fill="none" stroke="#bdece4" stroke-width="{3+j%2}" opacity=".72" data-hero="wind"/>'
                         for j in range(7))
        return header(8,"Ondas de montanha")+mountains()+curves+plane(500,463,.36)+footer("Ar sobe, oscila e perturba o voo")
    if i == 8:
        return (header(9,"Escolher uma saída")+map_panel('''<g data-hero="route">
          <path d="M451 568 Q415 601 342 633 Q274 676 203 758 Q161 805 172 850" stroke="#f6ce72" stroke-width="7" fill="none" stroke-dasharray="16 11"/>
          <circle cx="168" cy="856" r="13" fill="#e9bb6d" stroke="#fff" stroke-width="4"/>
          <circle cx="451" cy="567" r="9" fill="#a4e4d2" stroke="#fff" stroke-width="3"/></g>''')
                +text(98,1090,"RELEVO  ·  OXIGÊNIO  ·  PISTA",23,"#f3d48a")
                +text(98,1130,"Aeroporto existente ≠ adequado",21,"#e7f6e9")
                +text(94,1020,"Rota hipotética; não para navegação",19,"#f1f9ec"))
    return (header(10,"O caminho seguro")+plane(355,448,.62)
            +'''<path data-hero="route" d="M94 535Q234 481 364 485Q486 498 627 397" fill="none" stroke="#f3d57d" stroke-width="7" stroke-dasharray="18 11"/>'''
            +text(101,658,"QUANDO TUDO",51,"#f6f9ee","closing")
            +text(101,725,"DÁ ERRADO.",68,"#f9ce73","closing")
            +text(100,1105,"Trajetória ilustrativa",19,"#c9e0db"))

SCENE_STYLE = '''<style>
#root{position:relative;width:720px;height:1280px;overflow:hidden;background:linear-gradient(165deg,#13526d 0%,#1b5564 48%,#102c41 100%)}
#root svg{position:absolute;inset:0;width:720px;height:1280px;display:block;font-family:Arial,sans-serif;font-weight:700;letter-spacing:-.02em}
#root .photo{position:absolute;inset:-30px;background-image:linear-gradient(180deg,#0a334d9c 0%,#16384642 42%,#102f42ce 92%),url("assets/himalayas-public-domain.jpg");background-size:cover;background-position:48% center}
#root .minor{font-weight:500;letter-spacing:.02em}
#root .title{font-weight:800}
</style>'''

def scene(i):
    name = NAMES[i]
    duration = round(BOUNDS[i+1]-BOUNDS[i], 5)
    photo = '''<div data-hero="photo" class="photo"></div>''' if i in (0,9) else ""
    body = f'{photo}<svg viewBox="0 0 720 1280" aria-label="Visualização ilustrativa: {name}">{content(i)}</svg>'
    extra = ""
    if i in (0, 9):
        extra += f'tl.fromTo("#root [data-hero=photo]",{{x:0,scale:1.04}},{{x:-30,scale:1.11,duration:{duration},ease:"none"}},0);'
        extra += f'tl.fromTo("#root [data-hero=plane]",{{x:-25,y:-12}},{{x:28,y:13,duration:{duration},ease:"sine.inOut"}},0);'
    if i in (1, 6, 8):
        extra += f'tl.fromTo("#root [data-hero=map]",{{scale:1.06,transformOrigin:"50% 54%"}},{{scale:1,duration:{duration},ease:"sine.out"}},0);'
    if i == 2:
        extra += 'tl.fromTo("#root [data-hero=cabin]",{scale:.84,transformOrigin:"50% 50%"},{scale:1,duration:2.8,ease:"power2.out"},0);'
    if i == 3:
        extra += f'tl.fromTo("#root [data-hero=molecules]",{{scale:1,transformOrigin:"50% 50%"}},{{scale:.83,duration:{duration},ease:"power1.in"}},0);'
    if i == 4:
        extra += 'tl.fromTo("#root [data-hero=masks]",{y:-120},{y:0,duration:1.4,ease:"power2.out"},.3);'
        extra += f'tl.fromTo("#root [data-hero=fuel]",{{scaleX:1,transformOrigin:"left center"}},{{scaleX:.26,duration:{duration-1:.2f},ease:"none"}},.8);'
    if i == 5:
        extra += 'tl.fromTo("#root [data-hero=plane]",{x:0,y:0,rotation:0},{x:295,y:218,rotation:7,duration:8.2,ease:"power1.inOut"},0);'
        extra += 'tl.fromTo("#root [data-hero=wall]",{y:850},{y:0,duration:1.15,ease:"power3.out"},9.4);'
        extra += 'tl.fromTo("#root [data-hero=danger]",{opacity:0},{opacity:.34,duration:.7},9.8);'
        extra += 'tl.set("#root [data-hero=terrain-label], #root [data-hero=escape]",{opacity:0},0);'
        extra += 'tl.to("#root [data-hero=terrain-label], #root [data-hero=escape]",{opacity:1,duration:.55},9.8);'
    if i == 7:
        extra += 'tl.fromTo("#root [data-hero=wind]",{x:-95},{x:85,duration:6.5,ease:"none"},0);'
        extra += 'tl.fromTo("#root [data-hero=plane]",{y:0,rotation:0},{y:13,rotation:3,duration:2,ease:"sine.inOut"},3);'
    if i == 9:
        extra += 'tl.fromTo("#root .closing",{y:32,opacity:.3},{y:0,opacity:1,duration:1,ease:"power2.out"},6);'
    return f'''<template>
<div id="root" data-composition-id="{name}" data-width="720" data-height="1280" data-duration="{duration}">
{SCENE_STYLE}
{body}
<script>
(()=>{{const tl=gsap.timeline({{paused:true}});{extra}
window.__timelines=window.__timelines||{{}};window.__timelines["{name}"]=tl;}})();
</script></div></template>'''

def captions():
    words = DATA["words"]
    # Faster-whisper anchors the timing, the approved script supplies spelling.
    spelling = {28: "Himalaia?", 48: "Imagine", 58: "A", 92: "",
                93: "descer", 186: "aviação,"}
    chunks = [words[i:i+3] for i in range(0,len(words),3)]
    # Avoid a block crossing a long pause or shot boundary.
    chunks = []
    group = []
    for ix, raw in enumerate(words):
        w = dict(raw)
        w["word"] = spelling.get(ix, raw["word"])
        if group and (len(group) == 3 or w["start"]-group[-1]["end"] > .42
                      or any(group[0]["start"] < b <= w["start"] for b in BOUNDS[1:-1])):
            chunks.append(group); group = []
        group.append(w)
    if group: chunks.append(group)
    clips = []
    for i, group in enumerate(chunks):
        start, end = group[0]["start"], group[-1]["end"]
        if end <= start: continue
        words_html = " ".join(f'<span class="spoken" id="word-{i}-{j}">{html.escape(w["word"].strip())}</span>'
                              for j,w in enumerate(group))
        clips.append(f'<div id="cap-{i}" class="clip caption" data-start="{start:.3f}" data-duration="{end-start:.3f}" data-track-kind="captions"><div class="caption-text" data-var-text="true">{words_html}</div></div>')
    cue = ''.join(f'tl.fromTo("#word-{i}-{j}",{{color:"#f3f8ec",scale:1}},{{color:"#ffd373",scale:1.1,duration:.02,yoyo:true,repeat:1,ease:"power1.out"}},{w["start"]:.3f});'
                  for i,g in enumerate(chunks) for j,w in enumerate(g))
    return f'''<template><div id="root" data-composition-id="legendas" data-width="720" data-height="1280" data-duration="{END}">
<style>#root{{width:720px;height:1280px;pointer-events:none;font-family:Arial,sans-serif}}
.caption{{position:absolute;left:80px;top:745px;width:560px;text-align:center}}
.caption-text{{display:inline-flex;gap:8px;align-items:center;background:#123644;color:#f3f8ec;border-radius:9px;padding:9px 17px;font-size:29px;font-weight:700;line-height:1.18;box-shadow:0 3px 14px #12364455}}
.spoken{{display:inline-block}}</style>
{''.join(clips)}
<script>(()=>{{const tl=gsap.timeline({{paused:true}});{cue}
window.__timelines=window.__timelines||{{}};window.__timelines.legendas=tl;}})();</script>
</div></template>'''

def main():
    out = HERE / "compositions"
    out.mkdir(exist_ok=True)
    for i,n in enumerate(NAMES):
        (out / f"{n}.html").write_text(scene(i))
    (out / "legendas.html").write_text(captions())
    mounts = '\n'.join(f'<div class="clip" id="shot-{i+1:02d}" data-composition-id="{n}" data-composition-src="compositions/{n}.html" data-start="{BOUNDS[i]:.3f}" data-duration="{BOUNDS[i+1]-BOUNDS[i]:.3f}" data-track-index="0" data-track-kind="graphics" style="inset:0"></div>'
                       for i,n in enumerate(NAMES))
    markup = f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=720, initial-scale=1">
<title>Miolonário · Por que aviões evitam o Himalaia?</title><script src="assets/gsap.min.js"></script>
<style>html,body{{margin:0;width:720px;height:1280px;overflow:hidden;background:#174c60}}
.clip{{position:absolute}}audio{{display:none}}</style></head>
<body><main id="stage" data-composition-id="avioes-himalaia" data-width="720" data-height="1280" data-fps="30" data-start="0" data-duration="{END}" style="position:relative;width:720px;height:1280px">
{mounts}
<div class="clip" id="faixa-legendas" data-composition-id="legendas" data-composition-src="compositions/legendas.html" data-start="0" data-duration="{END}" data-track-index="1" data-track-kind="captions" style="inset:0;z-index:10"></div>
<audio id="narracao" src="assets/narracao.wav" data-start="0" data-duration="{DATA['duration']}" data-track-index="2" data-volume="1"></audio>
<audio id="trilha" src="assets/trilha.wav" data-start="0" data-duration="{END}" data-track-index="3" data-volume="1"></audio>
<audio id="sfx-turbinas" src="assets/sfx/turbinas.wav" data-start="0" data-duration="9" data-track-index="4" data-volume=".34"></audio>
<audio id="sfx-ar" src="assets/sfx/ar.wav" data-start="19.7" data-duration="3" data-track-index="4" data-volume=".32"></audio>
<audio id="sfx-mascaras" src="assets/sfx/mascaras.wav" data-start="29.8" data-duration="2" data-track-index="4" data-volume=".38"></audio>
<audio id="sfx-impacto" src="assets/sfx/impacto.wav" data-start="43.7" data-duration="3" data-track-index="4" data-volume=".65"></audio>
<audio id="sfx-vento" src="assets/sfx/vento.wav" data-start="54.1" data-duration="7" data-track-index="4" data-volume=".3"></audio>
</main><script>window.__timelines=window.__timelines||{{}};window.__timelines["avioes-himalaia"]=gsap.timeline({{paused:true}});</script></body></html>'''
    (HERE / "index.html").write_text(markup)
    (HERE / "meta.json").write_text(json.dumps({"id":"avioes-himalaia","name":"Por que tantos aviões evitam o Himalaia?"},ensure_ascii=False,indent=2))

if __name__ == "__main__":
    main()
