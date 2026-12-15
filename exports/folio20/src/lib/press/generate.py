# Mobile first 390×844 → 768×1024 → 1440×900, 0px overflow, 44px targets,
# hover: hover + pointer: fine, 100dvh frame, fluid clamp type, reduced motion
from pathlib import Path
import random,json,colorsys
subjects="Summit Dunes Fjord Orchard Narrows Koi Moth Swallow Fox Whale Poppy Iris Magnolia Sunflower Lily Tenements Atrium Courtyard Docks Arcade Pear Lemons Coffee Violin Vinyl".split()
media="Woodcut|Manga|Halftone|Risograph|Pointillism|Gouache|Watercolor|Pencil sketch|Oil paint|Chiaroscuro|Collage|Cel shading|Cyanotype|Crosshatching|Embroidery|Linocut|Stained glass|Pixel art|Screen print|Ink wash".split('|')
hues="Alpine Velvet Sea Lunar Moss Pure Cobalt Salt Fern Silver Dawn Lilac Fire Pale Rose Azure Rain Autumn Amber Deep".split()
palette="""142d40 ffefcd 9eb8ab ef4e33 346673
211f29 fcf8eb bbb7b2 595661 838088
13155b fcf5d8 66cadd f82a22 3345b9
291648 fef0de ff86a4 f33836 6556db
183c28 ffeecd 91b287 fa6450 338786
262135 ffecc3 f3aa69 b43e47 6660a0
19194b ecf1f4 7ea4db ef8053 394cb4
302e37 f6ecd7 d2cabc 63565a 939193
141e18 f9e0ad e3b058 e05828 337051
131219 f1c58e 9e5141 e99a49 482735
160f33 f7f0cd 88e8aa f04132 4a43b0
291533 ffe1c1 eeb1c9 e64c5d 80488b
0d185c ebfffe 7ebff3 a7fff6 2949bf
312535 f6e9ce d19785 c84e26 636278
162439 fff8e9 9bc7b2 f56b92 3366b4
18202e f4eadd e2c281 ea4a2f 2a5e77
182031 fef8d8 f6b852 f13740 168690
180e39 fff0ce f99565 ef415e 3b36a6
171919 f6efdf faf036 e6321e 0772eb
181e20 f7f1db c6c0b2 ba402c 616b67""".splitlines()
def tint(hexcode,angle):
 h,s,v=colorsys.rgb_to_hsv(*(int(hexcode[i:i+2],16) for i in [0,2,4]))
 return '#%02x%02x%02x'%tuple(round(x) for x in colorsys.hsv_to_rgb((h+angle)%1,s,v))
works=[]
for i in range(2500):
 a,b,c=i%25,(i//25+7*(i%25))%20,i//500
 r=random.Random(i*21113+599)
 angle=[0,.09,-.095,.35,-.27][c]+r.uniform(-.04,.04)
 if b in [1,7,9,12,19]:angle*=.25
 title=' '.join([['First','Last','Still','Lost','Wild'][c],hues[b],subjects[a]])
 tags=[media[b],'DrawSVGPlugin','MotionPathPlugin','MorphSVGPlugin','gsap']
 if b in [5,6,8,19]:tags+=['p5','p5.brush']
 if b in [7,13]:tags+=['roughjs']
 if a in range(15,20):tags+=['Isometric']
 if b==1:tags+=['Speed lines']
 works.append(dict(title=title,collection=media[b],description=f'Scroll through the {subjects[a].lower()} print or switch the light to reverse its paper and ink.',tags=tags,subject=a,style=b,mat=c,seed=r.randint(1,1000000000),zoom=r.uniform(.96,1.25),phase=r.random(),pigment=[tint(h,angle)for h in palette[b].split()],paper=r.randrange(10),pitch=r.uniform(-.23,.23),speed=r.uniform(.42,.88),sites=[[r.uniform(-1,1),r.random(),r.uniform(.55,1.2)]for j in range(18)]))
assert len(set(x['title']for x in works))==2500
random.Random(7008).shuffle(works)
Path(__file__).with_name('works.json').write_text(json.dumps(works,ensure_ascii=False,separators=(',',':')))

