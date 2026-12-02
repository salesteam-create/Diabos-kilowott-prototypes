import sys
from PIL import Image
f=sys.argv[1]; scale=float(sys.argv[2]) if len(sys.argv)>2 else .5; step=int(sys.argv[3]) if len(sys.argv)>3 else 2400
im=Image.open(f); w,h=im.size; n=(h+step-1)//step
for i in range(n):
    c=im.crop((0,i*step,w,min(h,(i+1)*step))); c=c.resize((int(c.width*scale),int(c.height*scale))); c.convert('RGB').save(f.replace('.png',f'_{i}.jpg'),quality=72)
print(n, h)
