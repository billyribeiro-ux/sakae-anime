from pathlib import Path
import random,json,colorsys
root=Path(__file__).resolve().parent
films=json.loads((root.parents[2]/'static/takes/reels.json').read_text())
# The three beats of each cut are generated alongside the locations and cast.
scroll=[
'Highland snow|Through the pass|Snow',
'Glacier lake|Blue ice|Glacier',
'Fir valley|Tree line|Cedar',
'Mountain express|Last carriage|Rail',
'Night summit|Star trails|Summit',
'High tide|Open water|Tide',
'Lantern regatta|Lantern fleet|Fleet',
'Cliff light|Watch tower|Beacon',
'Island ferry|Ferry crossing|Island',
'Storm front|Deep swells|Storm',
'After hours|Night windows|Midnight',
'Steel crossing|Bridge cables|Span',
'Rain on glass|Sleeper train|Rain',
'Rooftop antennas|Signal towers|Aerial',
'High rise|Waterfront|Harbor',
'Dune sea|Shifting sand|Dune',
'Stone valley|Sandstone spires|Mesa',
'Caravan|Ridge walkers|Caravan',
'Desert monuments|Sunlit ruins|Ruins',
'Balloon ascent|First flight|Dawn',
'Garden gate|Vermilion gate|Gate',
'Tea slopes|Terraced fields|Tea',
'Bamboo grove|Floating leaves|Grove',
'Cherry weather|Flowering branches|Petal',
'Temple path|Pagoda steps|Temple']
art=['Night pollinators','Atlas moths','Wing cases','Swallowtails','Cicada choir','Ribbon fish','Gold carp','Manta ballet','Jellyfish','Pearl pod','Anemone press','Paper dahlias','Wild iris','Cotton grass','Herbarium','Dial study','Mechanical eclipse','Astrolabe','Orrery clock','Enamel fan']
media=['Motion vectors','Lost keyframes','Twin exposures','Cut glass','Electric charcoal','Ink over film','Prism leaks','Silk scan','Focal plane','Optical contact','Secondary light','Ghost shutter','Poster plates','Liquid emulsion','Film punch','Neon traces','Halide bloom','Temporal collage','Melt print','Color negative']
titles='White Alpine Pale Golden Soft Burnt Spring Silver Midnight Amber Singing Summer Coral Early Quiet Eastern Broken New Saffron Still Deep Lake Winter Red Warm Morning Autumn Copper Open Hollow Ashen Indigo North Blue Little Falling Dancing Black Low Southern Hidden Evening Bright Green Crimson Late Glass Faint Wild Slow'.split()
palette=['0e1c31 48688e c3dfdc fffff0 ed6429','160f26 5b365a da526b ffd785 f9ede1','162a1b 607e53 b3bf86 f5ebce fc674e','261f38 545ec0 f3a77a fff1a1 f75a35','2e1819 ae4338 f9823a ffee9d 53a7ac','241335 593795 b778db fdd9e9 f9a82e','09252e 007876 4bd4ae fff1c1 e93f26','252322 807462 c9beaa f6f1de 252322','152641 2b67b9 63bdf4 eceded feb925','092448 474ad2 b8ccff f9f0cc f15c25','21162c 6e2058 f34454 ffa3be fdde36','131e24 265461 6eb9ab f3d9aa f75525','121310 343835 94948c f7f7f4 a7d828','122035 316a83 95d5c9 ffd2a0 ff5726','322a21 946040 d6af91 f5ead7 46737c','121014 402436 e32f1d fdd9b0 f6b633']
def tint(h,angle):
 a,s,v=colorsys.rgb_to_hsv(*(int(h[i:i+2],16)/255. for i in (0,2,4)))
 return '#%02x%02x%02x'%tuple(round(255*n)for n in colorsys.hsv_to_rgb((a+angle)%1,s,v))
out=[]
for group,sets in [('scroll',scroll),('art',art),('film',media)]:
 for j in range(50):
    for k,record in enumerate(sets):
        r=random.Random(21179+13837*len(out))
        name=record.split('|')[0]
        token=titles[(j*13+7*k)%50]
        tags=[];data={}
        if group=='scroll':
            title=token+' '+record.split('|')[2]
            hint='Follow the horizon from '+name.lower()+' into the foreground. Scroll to travel or drag to shift the view.'
            tags=['Multiplane camera','Parallax','Atmospheric perspective',record.split('|')[1],'Scroll choreography']
            data.update(acts=['Approach',record.split('|')[1],'Departure'])
        elif group=='art':
            title=token+' '+['Moth','Velvet','Beetle','Papillon','Cicada','Ribbon','Koi','Ray','Medusa','Pearl','Anemone','Dahlia','Iris','Reed','Fern','Dial','Eclipse','Meridian','Orbit','Fan'][k]
            hint='Turn the paper layers with a drag. Scroll to arrange the cutouts into a new formation.'
            tags=['Paper theatre','Articulated cutouts',['Stop motion','Shadow play','Screenprint','Foil stamping','Mixed media'][j%5]]
            data.update(acts=['Unfold','Rehearse','Tableau'])
        else:
            movie=(j+3*k)%25
            title=films[movie]['name']+' '+['Map','Hold','Duet','Split','Drawing','Study','Spectrum','Waves','Lens','Contact','Reflection','Echo','Poster','Wash','Perforation','Outline','Flame','Splice','Melt','Reverse'][k]+(' II' if j>=25 else '')
            data.update(film=films[movie],acts=['Expose','Interfere','Develop'])
            hint='Pull the frame apart with the pointer or scroll through the development of the print.'
            tags=['Video','Block motion estimation',['Vector field','Datamosh simulation','Multiple exposure','Optical wedges','Edge tracing','Digital ink','Anamorphic color','Slit scan','Split diopter','Chronophotography','Light leak','Shutter echo','Color quantization','Vector warp','Film perforations','Rotoscope effect','Glow','Time slicing','Scan distortion','Solarization'][k]]
        angle=r.uniform(-.042,.042)
        col=[tint(h,angle) for h in palette[(k*7+j*5)%len(palette)].split()]
        out.append(dict(title=title,category=group,collection=name,description=hint,tags=tags,duration=r.choice([18,20,24,28,32,36,40,48,54,60]),seed=r.getrandbits(30),mode=k,layout=j%5,style=(j//5+k)%5,palette=col,wind=round(r.uniform(.36,1.6),3),cuts=[0,round(r.uniform(.21,.39),3),round(r.uniform(.59,.76),3),1],path=[[round(r.uniform(-.5,.5),4),round(r.uniform(-.32,.32),4),round(r.uniform(.8,1.42),4)]for i in range(4)],cast=[[round(r.random(),4)for i in range(6)] for _ in range(r.randrange(5,16))],**data))
assert len(out)==3250
(root/'works.json').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')))

