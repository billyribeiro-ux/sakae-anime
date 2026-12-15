"""Travelling marionettes. Mobile-first 390×844, 768×1024, 1440×900.
100dvh, fluid clamp type, zero horizontal overflow, 44px targets, @media (hover: hover) and (pointer: fine)."""
from random import Random
# Venue, physical landmark, ink, dark cloth, medium cloth, lit backdrop, gold, accent, pearl
HOUSES = """
Oriel|the palace stair|231827 541734 a32137 d74939 ffc15d 7fb3a4 ffe5c3
Lyric|the hanging vines|132322 184739 3f7054 95be75 f9d871 dc512a fff8db
Argos|the toy harbour|142038 243760 27788a 97d3cf f9c26d ef602f fff6df
Cavalla|the paper city|281c2d 633543 c35d46 f4ad72 eec758 5d8496 ffe9ca
Domino|the chess court|161927 292b3c 74687b e6d8bf f1c880 d13244 fff9eb
Alder|the silver forest|10233a 1e4660 628596 bbd4d3 e5994b e14935 fffff4
Nacre|the scalloped cove|14283b 1a4961 448780 7cbaab efc264 fa7356 ffdcc7
Celeste|the planetarium|120f35 241b57 523988 9d7bb1 f9c268 ff6755 fffff2
Pomona|the lemon grove|212639 344745 7e9a60 eacb75 f8ab28 d45129 fff7cc
Rue|the lantern market|220f23 490e36 8e1b32 de5642 ffc450 05aa9b ffead5
Avena|the windmills|211928 643f47 ce8466 fbe5b9 f0a838 308894 fffbea
Oporto|the railway platform|182234 2d4660 50718c c2bfae f9ca64 e76238 fdf8e5
Casa Verde|the conservatory|102320 1f4934 2c8a6a b1c58e fbd660 ff664b fff6d9
Vesper|the cathedral organ|160f1c 38202b 784435 a77051 fdc969 db3625 fff0ce
Alba|the mirrored hall|1d2443 344e70 758bad d5b7aa f6be59 de635b fff2df
Inkstone|the black dunes|16191e 2c2b35 514854 c6b999 f8b762 c72428 f7eaca
Miel|the honeycomb|231725 512c2f 9d482d f7a138 ffe16a 67b6b2 fff1cf
Lilac|the dahlia garden|241631 4c2b5a 935077 efabb2 fcbd61 418c77 fff0ce
Parasol|the silk pavilion|270f28 78284b b72f45 ee8963 f9c85f 419483 fff1d7
Brume|the winter fair|121e3e 26336b 5967b8 aca2df f4c951 e74a58 fff4e1
Jasper|the painted canyon|2b1828 652537 b43f34 f1a056 ffca61 65ab9a fff0d2
Tamar|the fountain court|0d2539 2e4c6c 459baf aae3d3 fcc565 e55328 fff0ce
Aster|the comet nursery|1c112d 3a194f 703881 cd6681 ffcc68 59cfd1 fff2d6
March|the bell tower|211d2a 383947 626570 dbae85 f5ab41 dc4c31 ffe3b2
Carmine|the scarlet amphitheatre|200f1d 410e23 9b2027 e54338 f4af4f 62aea1 fff1bb
""".strip().splitlines()
CAST=[
 ('Orri','hare'),('Minka','fox'),('Ansel','owl'),('Vivi','panda'),('Rocco','stork'),
 ('Teo','ram'),('Isolde','moth'),('Pepin','frog'),('Olwen','lynx'),('Jago','lion')]
DRAMAS=[
 ('Borrowed Moon','Lunar serenades','Raise moon','borrows the moon for a midnight dance','Moon on a wire','The silver waltz','Dawn takes its due'),
 ('Split Crown','Royal farces','Crown heir','finds a crown that refuses to stay put','Lost coronet','The hasty coronation','An unlikely monarch'),
 ('Last Letter','Paper messengers','Send mail','carries a letter to the far side of the wings','A wax seal','Against the wind','A reply arrives'),
 ('Blue Kite','High wire','Pay out string','tries to tame a kite before it escapes the rafters','Unravelled','The high turn','A soft landing'),
 ('First Bloom','Garden ballet','Open petals','coaxes the last dormant flower into bloom','A dark bulb','Dance of roots','Perfumed air'),
 ('Firefly','Little illuminations','Light lamps','leads a procession of lights back to their hiding place','The lantern keeper','A candle procession','Lights out'),
 ('Masquerade','Mask plays','Swap masks','discovers a mask that dances on its own','Behind the eyes','The false reflection','Identity restored'),
 ('Three Wishes','Wishmakers','Cast wish','tries to catch a wish as it slips past the scenery','A small wish','The shooting star','An open hand'),
 ('Wild Baton','Pit orchestra','Conduct','takes the podium to conduct a rebellious orchestra','The overture','A missed beat','The orchestra bows'),
 ('Hidden Key','Secret passages','Turn key','retrieves a golden key from a rival troupe','Under the curtain','A quick exchange','The lock gives way')]
def projects():
    houses=[s.split('|') for s in HOUSES]
    routes=set()
    for j in range(2500):
        seed=600001+j
        rng=Random(seed)
        k=(j*1337)%2500
        venue,role,story=k//100,k//10%10,k%10
        home,place,pal=houses[venue]
        name,animal=CAST[role]
        objectName,series,action,brief,opening,middle,ending=DRAMAS[story]
        title=[
           f'{name} and the {objectName} of {home}',f'{home} · {name} and the {objectName}',
           f'{objectName} at {home} with {name}',f'{name} in {objectName} · {home}',
           f'{home} presents {name} in {objectName}'
        ][(venue+role+story)%5]
        rival=rng.choice([z for z in range(10) if z!=role])
        partner=CAST[rival][0]
        beats=[0,1,2,3]
        if k%3: beats.insert(2,4)
        if k%3==1: beats.insert(4,5)
        path=[venue]+rng.sample([v for v in range(25) if v!=venue],len(beats)-1)
        while tuple(path) in routes:path=[venue]+rng.sample([v for v in range(25) if v!=venue],len(beats)-1)
        routes.add(tuple(path))
        scenes=[]
        labels=[opening,'Enter '+partner,middle,ending,'The soloist','A change of hands']
        for act,v in zip(beats,path):
            scenes.append(dict(name=labels[act],site=v,act=act,seed=10*seed+act,seconds=rng.randrange(6,11),
              skin=['#'+c for c in houses[v][-1].split()],tempo=rng.choice([1.0,1.5,2.0]),rim=rng.uniform(-.14,.14),
              sail=rng.choice([-1,1]),booth=rng.randrange(7),pace=rng.uniform(.75,1.28),style=rng.randrange(6)))
        yield dict(title=title,series=series,action=action,role=role,rival=rival,story=story,
              seed=seed,stage=venue,colors=['#'+v for v in pal.split()],scenes=scenes,
              brief=f'At {home}, {name} the {animal} {brief}. Follow {partner} from {place} to {houses[path[-1]][1]}.',
              coat=rng.randrange(5),trim=rng.randrange(5),march=rng.choice([-1,1]),shape=rng.uniform(.85,1.15))

