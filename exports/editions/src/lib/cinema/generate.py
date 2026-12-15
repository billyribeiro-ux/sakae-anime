"""Procedural travelling films. Each itinerary has five physical settings and an original flight path."""
from random import Random
from math import pi

# Location, dramatised environment and silhouette
LOC=[
 ('Nirren','The Bell Coast','Sea stacks'), ('Orra','The Brass Kilns','Chimneys'),
 ('Kechi','The Kneeling Pines','Fir forest'), ('Ivara','The Electric Ward','Neon towers'),
 ('Ruun','The White Reach','Ice shelf'), ('Temaru','The Last Shrine','Tiered temples'),
 ('Gele','The Upper Reservoir','Sluices'), ('Elion','The Spiral Stair','Ruined arches'),
 ('Lovay','The Spindle Farms','Windmills'), ('Senga','The Descent','Falling water'),
 ('Nurem','The Glass Caverns','Mineral spires'), ('Kovai','The Cable Crossing','Suspension bridges'),
 ('Tauza','The Gilded Plain','Dunes'), ('Asterel','The Satellite Sea','Listening stations'),
 ('Garen','The Blank Calendar','Monoliths'), ('Bessan','The Fog Harbour','Sailing ships'),
 ('Ilna','The Sleeping Foundry','Cooling towers'), ('Nanri','The Rice Mirrors','Terraces'),
 ('Hessum','The Sunken Atrium','Colonnades'), ('Viro','The Lower Viaduct','Rail crossings'),
 ('Simma','The Flooded Grove','Mangroves'), ('Threa','The Tide Clocks','Beacon lights'),
 ('Hirom','The Black Shaft','Volcanic plumes'), ('Zoya','The Dome Quarter','Roof gardens'),
 ('Tyenn','The Last Parade','Festival lanterns')]
CAST=[
 ('The Mail Run','a twin-wing mail plane','Pitch up'),('Pilgrim Flight','a flock of migrating geese','Open formation'),
 ('On a Thread','a long-tailed kite','Unwind tail'),('Dawn Passage','a striped gas balloon','Fire burner'),
 ('The Courier','a brass airship','Light cabin'),('Silent Beat','a giant silk moth','Spread wings'),
 ('Echo Sounding','a whale that swims through the clouds','Dive'),
 ('Sailmaker','a three-masted sky ferry','Raise sails'),('The Castaway','a folded paper glider','Bank left'),
 ('First Return','a capsule beneath a parachute','Open chute')]
# Ambient event / destination motive / title
WEATHER=[
 ('the low red sun','dawn','Red Hour'), ('a darkening eclipse','the eclipse','Umbra'),
 ('a blue curtain of rain','the monsoon','Wet Season'), ('the rings of a nearby planet','planetfall','Rings'),
 ('a storm of flower petals','the first bloom','Falling Petals'), ('the northern lights','the aurora','Green Fire'),
 ('a fast-moving snow squall','the thaw','Cold Front'), ('a trail of meteors','the meteor shower','Stardust'),
 ('a moon and its double','moonrise','Two Moons'), ('the high cirrus clouds','daybreak','Cirrus')]
PALETTES=[
 '12172e 7d3d62 fe7756 ffcc8f fff5d9 0b101d',
 '39294c aa465e ffa286 fff8cc fefdd4 221426',
 '091323 155671 49afa1 f2ce92 f8fac4 091322',
 '0b0e23 373064 674bb3 d49add fffecc 150d2a',
 '505f83 bab5c8 fab6a7 ffa19d fff3e6 382036',
 '09354a 25635e 78e0b1 5e8593 eeffdc 091928',
 '456083 668fb2 8fb9bd ebfaff ffffff 17212c',
 '090d29 1b3372 6663bd f78c71 fffbdd 090e28',
 '020f1f 0a495e 5cbac8 9bbba0 fbfcd7 051520',
 '317cb1 5393c7 facad3 fff8b1 ffffff 201931',
 '805443 d2754a f0b85c ffe6aa fff2da 321e26',
 '080d26 263651 928586 fac194 fafbd9 160e17',
 '173335 337f85 78aeaa d7d8a9 c9f7db 091a23',
 '462b6f b470bd f7a7c7 ffcc8a ffebdf 170e30',
 '15687b 4fa693 eeaa79 fc8b76 fff2be 112132',
 '070f26 114672 278aa3 486784 d5ffff 061224',
 '6f8593 b0c4cd d5dadc f9f0de fdfcf8 1a2023',
 '161328 6a294c b25464 f59051 fff7c5 191020',
 '331f3d 723452 ef7979 f59d68 f2e8d4 200e24',
 '184875 5e98aa 9adeca fcd8aa fffbe3 112535']
def projects():
    names=set()
    routes=set()
    for i in range(2500):
        loc=i%25
        visitor=(i//25+loc*3)%10
        weather=(i//250+loc*7+visitor*3)%10
        seed=100001+i
        random=Random(seed)
        cast,actor,action=CAST[visitor]
        event,occasion,sky=WEATHER[weather]
        opening=LOC[loc][0]
        path=[loc]+random.sample([k for k in range(len(LOC)) if k!=loc],4)
        while tuple(path) in routes:path=[loc]+random.sample([k for k in range(len(LOC)) if k!=loc],4)
        routes.add(tuple(path))
        title=f'{opening} · {cast} in {sky}'
        assert title not in names
        names.add(title)
        words=[
         f'Follow {actor} from {opening} to {LOC[path[-1]][0]} beneath {event}.',
         f'Above {opening}, {actor} turns toward {LOC[path[-1]][1].lower()} just before {occasion}.',
         f'In {opening}, {actor} slips past {LOC[loc][1].lower()} on the way to {LOC[path[-1]][0]}. Watch for {event}.',
         f'From {opening}, cross {LOC[path[1]][1].lower()} with {actor} and reach {LOC[path[-1]][0]} in time for {occasion}.'
        ]
        grade=random.choice([weather,weather+10])
        tones=['#'+s for s in PALETTES[grade].split()]
        scenes=[]
        gait=random.sample([1,2,3],3)
        for j,k in enumerate(path):
            phase=[0,*gait,4][j]
            duration=random.randint(5,10)
            scenes.append(dict(name=LOC[k][1],seed=seed*10+j,seconds=duration,site=k,
                grade=random.choice([weather,weather+10]), lens=phase,
                frame=random.choice([0,0,1,2,3,4,5,6,7,8]), height=round(random.uniform(.58,.755),4),
                speed=round(random.uniform(.68,1.34),4), fov=round(random.uniform(.78,1.18),4),
                bank=round(random.uniform(-.065,.065),4), scale=round(random.uniform(.7,1.2),4),
                camera=random.randint(0,5), obstruction=random.randint(0,5), bearing=round(random.random(),5),
                mood=['#'+s for s in PALETTES[random.choice([weather,weather+10])].split()]))
        yield dict(title=title,series=LOC[loc][2],brief=random.choice(words),colors=tones,seed=seed,action=action,scenes=scenes,
                   actor=visitor, occurrence=weather,mirror=random.choice([-1,1]),phase=round(random.uniform(0,2*pi),4),
                   count=random.randint(5,13),band=random.choice(['#ff4325','#ffd245','#8af6df','#ffeab3','#ff8468']),
                   course=random.sample([0,1,2,3,4],5))
