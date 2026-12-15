"""Tactile motion across 390×844, 768×1024, 1440×900.
Mobile-first host with 100dvh framing, clamp type, 44px targets,
hover and fine pointer guards, 0px overflow."""
from random import Random
# Ground, warp, weft, spot dye, selvedge, glint
swatches="""
Saffron 23191e 633424 ba5322 fdb826 ff7341 ffffdf
Lacquer 260f16 680e28 b90c28 fd6645 f6b154 fef1cf
Duckegg 112830 165162 3b9396 f08f80 eacb84 f1f5dc
Ballet 352344 58364c a65477 f99392 ffb778 fff3e5
Rosewood 24111d 562037 c8485f ef9282 74968c fffce7
Pearl 28304b 4e6281 98b8d1 ffd57b f18b61 fffbe9
Plum 231337 412455 9554ac ff458e c795ff fce9cc
Glacier 101c33 024f73 1f9bd7 97f8ed ff9a7b f2fafd
Citrus 152d31 165238 689543 ffba1b f77926 fdf4c5
Foxfire 302233 6f2746 d64925 ff993d ffda75 ffeccc
Patina 0c2423 2c5750 3c9892 bcd573 cc794a fbf4cc
Alpine 102135 264373 4d8e85 f76541 fddc6f f9f8e9
Mulberry 2f1a20 741333 d52c6b 9bb961 e9c782 ffead7
Opaline 2e2254 544193 65bcb4 f09acf f5ad54 fdeecf
Marine 121d45 20316b 3d6dd1 f76d47 f1c24f fff4db
Midnight 111427 262a4e 4d5191 aacdfb f5ae52 ffffde
Poppy 321916 722826 dc382c 378279 f69c33 fbf1dd
Fig 271e39 5d3748 ac5c70 b1b75a e09d75 f6efcd
Parchment 291f21 714736 aa7053 e7b765 479889 fbf4d8
Lagoon 09233a 004362 088580 46dbc7 ff9276 f6f0d1
""".strip().splitlines()
motifs='Peregrine|Kingfisher|Wagtail|Starling|Dove|Magnolia|Dahlia|Buttercup|Lotus|Iris|Koi|Marlin|Mullet|Carp|Perch|Atlas Moth|Swallowtail|Skipper|Luna Moth|Emperor|Compass|Sunwheel|Comet|Crescent|North Star'.split('|')
modes=['Paper parasols','River banners','Silk screens','Patchwork quilts','Dancing shawls']
nouns=['parasol','banner','screen','quilt','shawl']
cuts='Bobbin carousel|Hank of silk|The yarn cupboard|Plaited cord|Through the heddles|Checked ground|Chevron mill|Indigo ripples|Diamond warp|Garden tiles|Interlace|Stitch by stitch|Cutwork|Silk garland|Spinning sampler|Print rollers|Scalloped border|Window of leaves|Knotted tassels|Crossing threads|Open the parasol|Along the river|Folded lacquer|Join the patches|Weightless silk'.split('|')
def projects():
 seen=set()
 for i in range(2500):
    seed=1300001+i
    r=Random(seed)
    q=i*857%2500
    motif=q%25
    mode=q//500
    shade=q//25%20
    hue,*colors=swatches[shade].split()
    m=motifs[motif]
    while True:
      route=[r.choice([0,1,2,3,4,5,7,8,9,10,11,12,14,17,19]),r.randrange(4,11),r.randrange(11,16),r.randrange(16,20),20+mode]
      if r.random()<.26:route.insert(1,r.choice([0,1,2,3,7,9]))
      if len(set(route))==len(route) and tuple(route) not in seen:break
    seen.add(tuple(route))
    scenes=[dict(name=cuts[plate],seed=10*seed+j,seconds=r.randrange(5,9),plate=plate,
            tension=round(r.uniform(.82,1.4),5),twist=round(r.uniform(-.4,.4),4),scale=round(r.uniform(.83,1.09),4),dye=r.randrange(4),n=r.randrange(5,12),spin=r.choice([-1,1]))for j,plate in enumerate(route)]
    noun=nouns[mode]
    yield dict(title=f'{hue} {m} · The {noun.title()}',series=modes[mode],
       brief=f'Stitch a {m.lower()} in {hue.lower()} silk. Follow the thread from “{cuts[route[0]]}” to the finished {noun}.',
       seed=seed,action='Pull thread',colors=['#'+x for x in colors],scenes=scenes,motif=motif,
       mode=mode,pattern=r.sample(range(7),5),pins=r.randint(6,15),route=route)

