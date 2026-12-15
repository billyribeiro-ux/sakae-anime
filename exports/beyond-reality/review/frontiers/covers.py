from lab import *
from PIL import Image,ImageDraw
def show(keys,src):
 im=Image.new('RGB',(4*317,196*((len(keys)+3)//4)),'#232323')
 for n,id in enumerate(keys):
    f=base/src/(id+'.webp')
    if not f.exists():f=base/'tabletwebp'/(id+'.webp')
    img=Image.open(f)
    img.thumbnail((314,174))
    x=n%4*317;y=n//4*196
    im.paste(img,(x+(317-img.width)//2,y))
    ImageDraw.Draw(im).text((x+6,y+176),id,fill='white')
 im.save('covers.jpg',quality=90)
if __name__=='__main__':show(json.load(open('picks.json'))[int(sys.argv[1]):int(sys.argv[1])+16],'thumbs')
