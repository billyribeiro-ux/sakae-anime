from lab import *
from PIL import Image, ImageDraw
import math
ids=set(sys.argv[1:])
items=[d for d in scenes() if d.parents[1].name=='studio' and any(d.name.startswith('SFT-'+k) or d.name[4:] in ids for k in ids) and (d/'renders/enterprise_desktop_1440x900_t1500.png').exists()]
for start in range(0,len(items),30):
 files=items[start:start+30]
 im=Image.new('RGB',(5*304,math.ceil(len(files)/5)*179),'#353535')
 for i,d in enumerate(files):
    x=i%5*304;y=i//5*179
    for j,fn in enumerate(('enterprise_desktop_1440x900_t1500.png','mobile_390x844_t600.png')):
        a=Image.open(d/'renders'/fn)
        a.thumbnail((228,158))
        im.paste(a,(x+229*j,y))
    ImageDraw.Draw(im).text((x+5,y+158),d.name,fill='white')
 im.save('look'+str(start//30)+'.jpg',quality=89)
print(len(items))
