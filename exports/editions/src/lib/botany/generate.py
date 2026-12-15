"""Phenology in miniature, 25 fictional cultivars across ten locations."""
from random import Random

# name, rays, whorls, petal width, taper, curl, ground, highlight, throat
flowers = """
Calypso 5 1 0.45 0.65 0.21 e51443 ffc693 722047
Yuzu 9 2 0.21 0.70 0.18 ed660c fff7a4 6e2435
Mistral 16 1 0.13 0.29 0.05 5caed4 f6fff2 182658
Solstice 11 3 0.19 0.42 0.35 d22927 ffdf73 7f0840
Celadon 6 2 0.37 0.24 0.25 077b83 dafff6 054668
Asterion 23 3 0.08 0.05 0.22 8255ed f7f4ff 342b67
Freckle 5 2 0.45 0.91 0.06 c7533d ffe0d2 590a40
Chiffon 8 4 0.33 0.80 0.14 f38887 fffdda ac2236
Twilight 7 1 0.31 0.02 0.27 6330ac f9bac5 421054
Kestrel 13 2 0.14 0.99 0.23 a11024 ff943f 48184e
Magpie 6 1 0.4 0.17 0.10 a39fc2 fffff1 263057
Cygnet 12 3 0.19 0.25 0.02 be91a0 fff9e1 8b314a
Chamomile 17 1 0.12 0.70 0.01 e6b188 fffff7 934602
Parasol 4 2 0.60 0.91 0.20 d31072 ffa497 700034
Honeycomb 20 2 0.11 0.58 0.14 df5200 ffdd26 903006
Nightingale 9 2 0.24 0.38 0.43 2e2b99 97c1ff 1e1441
Poem 8 1 0.25 0.89 0.30 e11f60 ffe8f4 8c0029
Ambrosia 11 3 0.32 0.78 0.39 f8802d ffffbf b93719
Sonata 14 1 0.12 0.05 0.58 4c7291 e6fffb 2a2b49
Lantern 5 3 0.40 0.47 0.08 cc2c28 ffff93 8a1031
Snowfire 7 2 0.35 0.80 0.11 fac0cd fffff9 b7104b
Harlequin 6 1 0.32 0.64 0.36 af26cd ffc98b 4c1660
Cascade 15 2 0.13 0.54 0.11 d55385 ffeea2 9d1739
Alpenglow 4 1 0.61 0.99 0.14 d00825 ffab75 860c18
Iceland 10 3 0.24 0.01 0.12 3674c5 f2eefa 3e1c91
""".strip().splitlines()
sites = ['the Chalk Steps','Echo Fen','the Mist Gardens','Laurel Hollow','the Swan Pools','Northwater','the Copper Heath','the Blue Ravine','Whitecap Sound','the Eastern Arboretum']
times = ['First Light','Blue Hour','A Passing Shower','High Summer','After Dark','The Melt','The Last Breeze','Harvest Moon','Late September','The Long Dusk']
shots = ['Slow Opening','The Courier','Spiral Heart','Carried Away','A Thousand Faces','Velvet Fold','Unfurling','Rain on Wax','Pollen Run','Petal Drift','Under Glass','A Slant of Light','The Hanging Garden','Soft Fruit']
actions = ['Bring rain','Summon wind','Night bloom','Scatter pollen']
palettes = """
452353 e3969c ffd3ac 17575c 9bc974
112049 5069ac e48dac 163459 43aaa8
103f45 5ba5a5 d7dbb2 144045 a9d35a
056a8f 89dce0 fffac7 155344 92c34b
080e29 241749 616694 102038 369988
869ad1 dae7f1 fff9dc 2d6062 9adbae
cb693c f8b376 fff4cd 5a4438 b5b452
321c40 cb4d55 ffad51 31183f 699268
733139 eb926c f8eec8 5e2a39 d49434
15233b 226276 ffb578 0b2331 20a48c
""".strip().splitlines()
def projects():
    order=[(i,j,k) for i in range(25) for j in range(10) for k in range(10)]
    Random(1914).shuffle(order)
    for n,(i,j,k) in enumerate(order):
        seed=1900001+n
        r=Random(seed)
        name,count,rings,wide,taper,curl,*colors=flowers[i].split()
        start=n%len(shots)
        finale=r.choice([z for z in (0,3,4,9,12,13) if z!=start])
        middle=r.sample([q for q in (0,1,2,5,6,7,8,10,11,12) if q not in (start,finale)], r.choice([2,3,3,4]))
        if not set([0,1,4,5,8,10,11,12]).intersection([start,*middle,finale]):middle[0]=1
        scenes=[]
        for m,z in enumerate([start,*middle,finale]):
            scenes.append(dict(name=shots[z],seed=10*seed+m,kind=z,seconds=r.randint(6,9),pan=round(r.uniform(-.8,.8),3),side=r.choice([-1,1]),lens=r.randrange(6),light=k if not m else (k+r.choice([0,0,1,2,9]))%10,slant=r.randint(-27,27)))
        act=r.randrange(4)
        yield dict(seed=seed,title=f'{name} at {sites[j]} · {times[k]}',series='Flower studies · '+name,brief=f'{times[k]} at {sites[j]}. Follow the {name} from “{shots[start]}” through “{shots[middle[-1]]}” to “{shots[finale]}”.',action=actions[act],colors=['#'+x for x in palettes[k].split()+colors],anatomy=[int(count),int(rings),float(wide),float(taper),float(curl)],cultivar=i,habitat=j,gesture=act,wind=round(r.uniform(.5,1.75),4),venation=r.randint(3,8),scenes=scenes)

