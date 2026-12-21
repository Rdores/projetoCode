from pathlib import Path
import sys
from PIL import Image,ImageDraw
frames=Path('/tmp/opencode/frames')
times=[float(i) for i in sys.argv[2:]]
out=Image.new('RGB',(900,320*((len(times)+4)//5)));draw=ImageDraw.Draw(out)
for i,t in enumerate(times):
 f=frames/f'{round(t*30):05}.jpg'
 if not f.exists():continue
 xy=(i%5*180,i//5*320);out.paste(Image.open(f).resize((180,320)),xy);draw.text(xy,str(t),stroke_width=2,stroke_fill='black')
out.save(sys.argv[1],quality=90)
