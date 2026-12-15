"""An invented natural history. Mobile-first 390×844 → 768×1024 → 1440×900.
100dvh, clamp typography, 44px targets, @media (hover: hover) and (pointer: fine), zero overflow."""
import random
species=[
('Leafflies','Peppermoth Suncurl Silkwing Duskwisp Greenbelle','folded wings','wingbeat'),
('Siphons','Lacebell Palomar Sundrop Pearlfall Orsella','long filaments','pulse'),
('Needletails','Tinsel Zephyr Glassfin Redkoi Daggerfish','split tails','tail stroke'),
('Wanderers','Puffseed Honeysail Thistledown Lanternseed Saffron','parachutes','drift'),
('Sunbirds','Flintswift Cometbird Swallowtail Firecrest Skydart','scythe wings','dive'),
('Microcosms','Lunella Floccus Iridion Helixia Polara','radial spines','spin'),
('Gliders','Reefkite Broadwing Starray Larkfin Fanray','wing tips','glide'),
('Swimmers','Harpstar Opalfan Pipweed Gossamere Coilwort','winding fronds','unfurling'),
('Hoppers','Honeydrop Brickbeetle Looper Hexbug Copperback','speckled shells','stride'),
('Crown flowers','Lanternrose Velvetcup Windstar Plumeleaf Peonybell','layered petals','bloom')]
places=[
 ('Coves','Islay Amrun Lorne Saori Ova','the shifting tide'),
 ('Thickets','Falken Iwai Taksa Urran Bellver','the thicket'),
 ('Rifts','Elba Zadar Arco Ebro Handa','the limestone shelves'),
 ('Gardens','Ulm Brava Morrow Esher Delf','the night garden'),
 ('Strata','Loma Serac Thera Kotor Nema','the folded hills'),
 ('Islands','Miro Arosa Kian Arden Maru','the floating islands'),
 ('Cavities','Oro Rune Fira Cima Toba','the hollow stones'),
 ('Trellises','Vela Calyx Yarra Hven Lido','the vines'),
 ('Basins','Atla Serra Nova Porto Aral','the ripples'),
 ('Canopies','Skye Elda Mallow Muir Kyr','the canopy')]
motions=[('Gather','Gather the colony','toward a common center'),('Whirl','Stir the current','around a moving vortex'),('Trail','Lead the flight','along a bending trail'),('Fan','Open the fan','into a wide arc'),('Scatter','Send a wave','away from a pressure wave')]
pigments="""0e2932 17495c 2ba898 f7b453 f5f1d1 fe6830
241956 403690 7c68ec f7aaad fff2df d5f483
fbefcc f6c989 e9653c 136765 302e21 90bb90
170f24 4d1e42 b73765 fe8a20 ffe9c8 fd366b
f3eddf cccdb9 688879 f94325 291620 24495d
23242e 414660 2372b1 fcf065 f0eff6 ff6925
140d09 422615 a64e18 f3c36e fceebf ef4036
eff4e8 b9d8da 2f81ba f8484b 091565 f9a840
14142f 0f4053 3da4bc ee8f81 fcead5 f72850
1f2520 374c3e 89ae54 ffcf67 f8f6c9 f06646
f9c1d2 f89695 e4485b 1a5d74 451c43 09343f
080a15 16203d 3755df f9ccff e8edff 93f4e8
39233e 72304f d46c64 a5cdc5 fde2cc fbb32e
fff4d4 eec59b e28131 a22715 163a45 116167
0c2328 184b45 008a78 9ee7b9 fcf5c0 f65d44""".splitlines()
def projects():
 routes=set()
 for a,(family,aliases,detail,verb) in enumerate(species):
  for b,(biome,sites,place) in enumerate(places):
   for gait,(act,action,force) in enumerate(motions):
    for frame in range(5):
     seed=400001+a*250+b*25+gait*5+frame
     rng=random.Random(seed)
     creature=aliases.split()[gait];site=sites.split()[frame]
     naming=[f'{creature} of {site}',f'{site} {creature}',f'{creature} at {site}',f'{site} and the {creature}',f'{creature} over {site}']
     names=[f'{site} · First sight',detail.capitalize(),f'A {verb} in the dark',f'{act} at {site}',f'The last {creature}']
     layout=[0,1,2,3,4]
     if (a+b+gait)%3==0:layout.remove(2)
     if (b+frame)%2: layout[1],layout[2]=layout[2],layout[1]
     # Each colony migrates through its own non-repeating set of environments.
     route=[b]+rng.sample([i for i in range(10) if i!=b],len(layout)-1)
     while tuple(route) in routes:
        route=[b]+rng.sample([i for i in range(10) if i!=b],len(layout)-1)
     routes.add(tuple(route))
     companion=rng.choice([j for j in range(10) if j!=a])
     destination=places[route[-1]][2]
     names[3]=act+' with the '+species[companion][0].lower()
     names[4]='Beyond '+destination
     journey=[]
     for l,region in zip(layout,route):
        journey.append(dict(name=names[l],kind=l,region=region,view=rng.randrange(6),seconds=rng.randint(6,10),seed=rng.randrange(9999999),wind=rng.choice([-1,1]),lens=rng.choice([.88,1,1.12])))
     yield dict(title=naming[(gait+b+a+frame)%5],series=family+' / '+biome,seed=seed,action=action,
        brief=f'Guide the {creature} from {place} of {site} to {destination}. Move your pointer, then draw the colony {force}.',
        colors=['#'+s for s in pigments[(7*a+4*b+gait*6+frame*2)%len(pigments)].split()],
        animal=a,companion=companion,world=b,gait=gait,frame=frame,shape=rng.randint(4,10),speed=round(.7+rng.random()*.9,4),swarm=rng.randint(9,22),scenes=journey)
