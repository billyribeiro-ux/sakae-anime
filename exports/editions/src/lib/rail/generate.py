"""Journeys on twenty lines, from axle height to the cartographer's view."""
from random import Random

stations = """
Orison Idris Kivano Belmere Renne
Itta Tsuruma Havre Namari Iolet
Lowfall Gannet Yuki Saalto Rhun
Ferra Costella Narra Sumire Aletha
Bracken Linnet Rusk Valejo Penryn
Kald Arda Umber Otterburn Eld
Marn Tirna Alaia Solène Kesh
Harth Ulmo Pelago Mori Silene
Miska Destra Willow Ulla Lock
Tarragon Lomond Somna Avoca Isola
""".split()
services = """
Thrush Bluebell Hoopoe Kestrel Heron
Horizon Equinox Eclipse Sundial Celeste
Regatta Swell Current Cormorant Minnow
Carnation Violin Lantern Mandarin Tanager
Whisper Nightingale Duchess Monsoon Solace
Caravel Orchard Kite Clementine Sparrow
Paper Moonrise Charcoal Starling Overture
Peridot Ruby Azure Albatross Merlin
Magnolia Courier Rosehip Waterlily Oriole
Copper Firefly Snowdrop Snowcap Lightship
""".split()
# Sky, horizon, distant, ridge, ink, lamplight and water.
atmospheres = [x.split() for x in """
234b82 9cdaee 91b8b8 316579 102331 fff1a5 367ea7
314597 ebaeb8 966e93 583a67 201634 ffe19b 634a80
171342 dd4077 843269 512450 1a0f2c ffaf64 381738
072a4b 9bc1cf 739ab2 35606b 0f2637 fff3d6 204760
006b71 e3ce7b 83a582 336357 0a282b ffeec7 1c7273
ffc084 fff6c6 cf9472 a63f38 35182a ffeda2 bd7161
0f1544 215e88 224268 151f49 0c0b28 fecd6f 123252
461764 f58e6f a84f6e 552657 190f36 fff095 923562
14213a 75d2cc 376e8b 1f3957 08162a e6ffad 126570
497e97 fff6ea a7a5b1 566678 172130 f8d8a3 769ca7
e9c68c 9e5a42 95443a 722524 230f22 ffdd85 5b2a3d
28253c b2a999 7a7372 39434b 1a1b24 ffd6b0 586775
3d7193 feb68a 897b8a 465673 17213a fff9a2 2c5876
2e3145 c93821 92392a 53232b 160f22 ffe08a 512730
648aa6 fdf2db c0bfac 68665a 181c29 ffd588 637789
0e182d 116171 12415b 142844 050f20 ffdd8f 064a64
""".strip().splitlines()]
livery="bf3436 dc4b25 dca628 1e736c 265288 a73349 5c3977 1895a5 dd7142 486355".split()
lands=["Fir Pass","Lower Quays","The Needle Range","Painted Mesa","Wintermere","Lantern Hills","Orchard Reach","Rain Basin","Beacon Cape","Old Mills"]
angles=[
("Viaduct","a sweep across the viaduct"),
("Brake Shoes","a close look at the running gear"),
("Green Signal","the view from the front cab"),
("Survey Flight","a flight above the tracks"),
("Reserved Seat","a cup by the carriage window"),
("Headlights","a pair of approaching headlights"),
("Crossbuck","the bells at the level crossing"),
("Harbor Line","the line across the inlet"),
("City of Glass","a train among the high rises"),
("Roundhouse Clock","the station clock"),
("High Trestle","the steelwork over the gorge"),
("Between Tunnels","a glimpse between tunnels"),
("From the Bluff","a view down the embankment"),
("Upper Berth","the sleeping car window"),
("Coastal Curve","the curve over the bay"),
("First Platform","the shadows under the canopy"),
]
def projects():
    order=list(range(2500))
    Random(853848).shuffle(order)
    for i,n in enumerate(order):
        seed=1700001+i
        r=Random(seed)
        station=stations[n//50]
        service=services[n%50]
        name=service+" "+r.choice(["Local","Limited","Mail","Flyer","Sleeper","Special","Express"])
        land=(n//50+n%50)%10
        stock=n%5
        length=r.choice([4,5,5,6])
        program=r.sample(range(16),length)
        # Include a view of the exterior on every journey.
        if not set(program)&{0,6,7,8,10,11,12,15}:
            program[1]=r.choice([0,6,7,8,10,11,12,15])
        sky=r.randrange(len(atmospheres))
        colors=['#'+x for x in [*atmospheres[sky],r.choice(livery)]]
        stops=[]
        for j,k in enumerate(program):
            stops.append(dict(name=angles[k][0],seed=seed*10+j,seconds=r.randint(6,10),
                view=k,country=land if j in [0,length-1] else r.randrange(10),
                sun=round(r.uniform(.09,.91),4),drop=round(r.uniform(.14,.42),3),
                scale=round(r.uniform(.6,1.45),4),weather=r.randrange(5),
                optics=r.randrange(5),side=r.choice([-1,1])))
        effect=r.randrange(4)
        title=r.choice([f'{name} to {station}',f'{station} · The {name}', f'The {name} via {station}', f'{station} on the {name}'])
        yield dict(title=title,seed=seed,series='Railway · '+lands[land],
            brief=f'Ride the {name} to {station}. The journey opens with {angles[program[0]][1]} and ends with {angles[program[-1]][1]}.',
            colors=colors,scenes=stops,stock=stock,grade=sky,
            pace=round(r.uniform(.79,1.4),5),cars=r.randint(3,8),
            pennant=r.randrange(6),line=land,effect=effect,
            action=['Snowfall','Summer rain','Fireflies','Blue hour'][effect])

