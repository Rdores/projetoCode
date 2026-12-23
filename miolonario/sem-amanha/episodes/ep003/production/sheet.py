from PIL import Image,ImageDraw
import sys,math
times=sys.argv[1].split(',')
w,h=198,352
cols=min(6,len(times))
sheet=Image.new('RGB',(w*cols,h*math.ceil(len(times)/cols)))
for i,t in enumerate(times):
 frame=Image.open('/tmp/opencode/frames/'+('s'+t if len(sys.argv)<3 else f'{round(float(t)*30):05d}')+'.jpg').resize((w,h))
 ImageDraw.Draw(frame).text((4,3),t,fill='white',stroke_width=2,stroke_fill='black')
 sheet.paste(frame,(i%cols*w,i//cols*h))
sheet.save('/tmp/opencode/sheet.jpg',quality=92)
