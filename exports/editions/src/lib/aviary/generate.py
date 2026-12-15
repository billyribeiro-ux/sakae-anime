"""Passage across 100 imaginary routes for each of 25 bird silhouettes."""
from random import Random
# common name, neck, bill, bill height, primary, tail, fan, crest, mask, leg extension, mantle, bib, shoulder, beak
birds="""
Sunbird 0.05 0.69 0.04 1.29 0.71 0.35 0 1 0 0a3752 f5b938 19ad99 1a202c
Swallow 0.02 0.19 0.055 1.68 0.92 0.76 0 3 0 153458 f4e1c3 3a6ba3 f8ac4c
Kingfisher 0.04 0.89 0.103 1.29 0.35 0.26 1 1 0 076090 ff8337 0fcbd7 293646
Egret 1.31 0.85 0.079 2.19 0.41 0.37 1 4 1.32 bedbe0 fffbea ffffff f2a62d
Raven 0.12 0.43 0.143 1.79 0.71 0.53 0 0 0 11172f 34395d 425a86 131120
Parakeet 0.04 0.16 0.16 1.36 1.37 0.45 0 2 0 145637 dcfd65 81ba3d fc6047
Flamingo 1.43 0.47 0.16 1.93 0.25 0.22 0 0 1.9 e96f84 ffd9cb ff3258 322742
Hoopoe 0.22 0.74 0.057 1.44 0.72 0.45 3 4 0 2f2632 e8ab75 fbdab1 312333
Tern 0.09 0.49 0.064 2.02 1.21 0.64 0 3 0 8198b4 fffff0 e4f7ff fa5c26
Oriole 0.08 0.34 0.087 1.44 0.63 0.46 0 3 0 211c29 ffce2c f7770d e77754
Heron 0.97 0.76 0.077 1.94 0.42 0.3 2 1 1.04 455079 d6d7df 98b5c2 fbb242
Scarlet-Ibis 0.74 0.78 0.071 1.72 0.32 0.3 0 0 0.7 b22440 ff7055 f5433a 301d34
Jay 0.13 0.34 0.085 1.61 0.9 0.48 2 2 0 243d86 e2ecf8 469fe6 151424
Swan 1.47 0.39 0.11 2.26 0.36 0.24 0 1 0.18 b7b2ae fff9f6 fdfaec f9832d
Mallard 0.28 0.44 0.108 1.55 0.42 0.41 0 2 0.15 4d322b cbc1b3 086f67 fdc146
Toucan 0.12 1.06 0.265 1.33 0.73 0.41 0 4 0 1b1827 fff1bc 353456 ff9731
Hummingbird 0.02 0.92 0.027 1.48 0.5 0.39 0 1 0 123955 e03d77 2bbf93 19172d
Crane 1.31 0.68 0.081 2.07 0.5 0.49 0 1 1.5 23273e f3f2df e0d8d3 a78a50
Magpie 0.08 0.39 0.088 1.64 1.57 0.44 0 0 0 111b37 f7f6f1 2a9ba8 191221
Waxwing 0.03 0.24 0.07 1.3 0.56 0.45 2 1 0 6c5065 e2af85 c98257 242135
Macaw 0.08 0.27 0.20 1.62 1.62 0.45 0 4 0 dc3030 ff6645 215dba 33273d
Cockatoo 0.17 0.22 0.15 1.61 0.68 0.47 3 4 0 e2dbda fff1e6 fffdc4 303045
Osprey 0.12 0.29 0.13 2.38 0.74 0.6 0 1 0 594143 fff6da b18b64 242030
Puffin 0.03 0.4 0.188 1.15 0.23 0.29 0 4 0.14 1f2134 f3eadf 434561 ff5327
Bee-eater 0.06 0.58 0.078 1.49 0.95 0.38 0 1 0 194762 ffca29 25b9b3 292030
""".strip().splitlines()
places=['Opal Delta','Mount Talon','Saffron Gate','the Pearl Banks','Canary Sound','Arrow Lake','Tamarind Ridge','the Grey Pillars','Hearth Island','Torch Bay','the Long Reach','Mallow Crags','Port Cinder','the Seven Steps','Tallow Woods','the Juniper Pass','Orchid Isle','Haven Point','Lemon Spit','Osprey Strand']
seasons=['First Snow','Sunshower','Late Tide','Sunrise','Moonrise']
plans=['The High Road','First Light on the Bill','A Fork in the Wind','The Leap','Slipstream','On the Updraft','The Moon Crossing','The Courtship','Underwing','The Return','A Fleeting Rest','Low Pass','The Storm Breaks','Feather Study','Across the Sound','Taking the Lead']
times="""
3e5787 b3d3e4 fff0e3 273352 7390aa
067ca0 79d6d1 fff2a5 1f4355 3e938b
49306a cb5882 ffaa78 281c4a 9f4b6e
5a578a f59470 ffe499 402f47 c95e5d
0e132f 30377d 9cbfe5 15173a 53649c
8a4332 ee8e47 fff7a2 3f233b b45241
0d3452 2f949e d2f9d9 082b37 0e5969
785c85 f0a4a4 ffeccc 3d394d 87638a
311b44 58246e e68f9e 211c39 532e58
2254a4 46caf0 fffdfa 1a315e 4d90c6
""".strip().splitlines()
def projects():
    order=[(i,j,k) for i in range(25) for j in range(20) for k in range(5)]
    Random(2364).shuffle(order)
    for n,(i,j,k) in enumerate(order):
        seed=2300001+n
        r=Random(seed)
        name,*parts=birds[i].split()
        name=name.replace('-',' ')
        colors=['#'+c for c in times[k].split()+parts[-4:]]
        first=n%len(plans)
        last=r.choice([z for z in (0,6,9,10,14) if z!=first])
        action=r.randrange(4)
        scenes=[]
        for m,z in enumerate([first,*r.sample([z for z in range(16) if z not in (first,last)],r.choice((2,3,3,4))),last]):
            light=k if not m else r.choice([k,k,r.randrange(len(times))])
            scenes.append(dict(name=plans[z],kind=z,seed=10*seed+m,seconds=r.randint(6,9),lift=round(r.uniform(-.96,.96),3),travel=r.randrange(5),side=r.choice([-1,1]),sky=['#'+c for c in times[light].split()],air=light,land=j if not m else (j+r.randrange(-3,4))%20,sun=round(r.uniform(.17,.83),3),angle=r.randint(-21,21)))
        yield dict(seed=seed,title=f'{seasons[k]} over {places[j]} · {name}',action=['Fan feathers','Call the flock','Catch the wind','Shed light'][action],series='Bird passage · '+name,brief=f'Join the {name.lower()} over {places[j]} in “{seasons[k]}”. The camera moves from “{plans[first]}” to “{scenes[-2]["name"]}” before “{plans[last]}”.',colors=colors,wingbeats=round(r.uniform(.9,1.2),4),morphology=list(map(float,parts[:-4])),bird=i,location=j,display=action,flock=r.randrange(5,14),angleOfAttack=round(r.uniform(-.1,.16),4),scenes=scenes)

