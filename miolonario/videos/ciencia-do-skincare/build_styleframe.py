"""Incorpora o personagem no concept frame sem alterar o SVG canônico.

Uso: .venv/bin/python miolonario/videos/ciencia-do-skincare/build_styleframe.py
Este arquivo NÃO produz uma composição HyperFrames nem implica aprovação artística.
"""

from pathlib import Path
import copy
import xml.etree.ElementTree as ET

HERE = Path(__file__).resolve().parent
NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", NS)
frame = ET.parse(HERE / "styleframe.svg")
actor = ET.parse(HERE / "personagem.svg").getroot()
parent = frame.getroot()
image = next(node for node in parent if node.tag == f"{{{NS}}}image")
position = list(parent).index(image)
holder = ET.Element(f"{{{NS}}}g", {"clip-path": "url(#mirror-clip)"})
posed = ET.SubElement(holder, f"{{{NS}}}g", {"transform": "translate(58 328) scale(1.21875)"})
posed.append(copy.deepcopy(next(iter(actor))))
parent.remove(image)
parent.insert(position, holder)
frame.write(HERE / "styleframe-integrado.svg", encoding="unicode", xml_declaration=True)
print(HERE / "styleframe-integrado.svg")
