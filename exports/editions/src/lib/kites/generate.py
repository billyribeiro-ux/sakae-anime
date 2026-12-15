"""Fictional flying grounds, festival routes and hand-painted sail designs."""
from random import Random
from itertools import product

districts = "Fen Alder Thistle Cedar Wildrose Dusk Crane Pearl Hazel Rain Cypress Flint Aster Cloud Moss Plum Kite Lark Yarrow Laurel Lantern Otter Ash Ivy Kestrel".split()
sails = [
 ("Carp","a carp windsock","swims upstream on the breeze"),
 ("Tiger","a striped tiger face","roars across the skyline"),
 ("Crane","a paper crane","spreads long white wings"),
 ("Comet","a diamond sail","drags a bright comet's tail"),
 ("Swallow","a swallow kite","dips and banks through the flock"),
 ("Centipede","a chain of painted discs","ripples in the crosswind"),
 ("Lotus","a lotus wheel","spins like a stubborn mill"),
 ("Moth","a lunar moth","flashes its painted eyes"),
 ("Star","a many-pointed star","turns against the clouds"),
 ("Lantern","a lantern kite","lifts a fringe of tassels"),
]
stations = [
 ("The Black Pines","Pines","the wooded ridge"),
 ("Across the Arcade","Market","a crowded street of awnings"),
 ("The Great Wave","Sound","the whitecaps"),
 ("Rice Terraces","Fields","the low golden terraces"),
 ("By the Snow Line","Peak","the snow line"),
 ("The Long Viaduct","Bridge","a red bridge"),
 ("Wind Turbines","Mills","the wind farm"),
 ("The Reed Beds","Marsh","a lake full of reeds"),
 ("Above the Eaves","Port","the roofs of the old port"),
 ("The Night Parade","Garden","a procession of lanterns")
]
# ink, ground, far, middle, warm, bright, paper
inks=[
 "172a38 f2d098 8ca691 1e747a e53b22 f9b52e fff5d7",
 "201735 f69a78 976287 343765 dc253e ffcb40 fde8bd",
 "151e34 bdd5d9 698fb2 244875 dd392b f6a847 fff7e1",
 "302638 f9e1a2 b09d66 655540 c92f26 f68530 fff8d6",
 "23142b f18d7d b84a56 7a2644 264e6a f2c94a fbe8ce",
 "1b2933 a4ccbf 6c958a 32655c e43733 f9bc58 fbe7bb",
 "241c2e edb7b9 c9666a 63344e 136c6e f59332 fdebd0",
 "151e30 334d7f 263868 19284c ef4b36 ffc044 fff5d2",
 "152338 427379 2c4b52 233644 e73a29 f39946 ffe2aa",
 "1d1828 69405c 482b4e 32213a ee4d2b ffa429 ffe8ba",
 "212526 c9bfa9 8b8a80 474c49 da4426 f49d40 fff7e2",
 "12313e f39e52 c9613b 15536c a62228 ffc752 fff7cf",
]
def projects():
    flights=list(product(range(25),range(10),range(10)))
    Random(2294).shuffle(flights)
    for j,(district,style,finish) in enumerate(flights):
        seed=2200001+j
        g=Random(seed)
        name,object_,verb=sails[style]
        route=g.sample([i for i in range(10) if i!=finish],g.randint(3,5))+[finish]
        image=g.randrange(7)
        colors=['#'+v for v in inks[image].split()]
        ground=f"{districts[district]} {stations[finish][1]}"
        scenes=[]
        lenses=g.sample(range(9),len(route))
        for i,k in enumerate(route):
            weather=g.choice([0,0,1,2,3,4,5]) if k!=9 else 5
            tint=g.randrange(7,10) if weather==5 else g.choice([10,2,5]) if weather==2 else g.choice([image,image,g.randrange(7),11])
            scenes.append(dict(name=stations[k][0],seconds=g.randint(6,10),seed=10*seed+i,land=k,lens=lenses[i],weather=weather,
                 wind=g.choice([-1,1]),angle=round(g.uniform(.12,.64),4),flex=round(g.uniform(.68,1.42),4),
                 px=round(g.uniform(.27,.73),4),py=round(g.uniform(.24,.49),4),
                 inks=['#'+v for v in inks[tint].split()]))
        yield dict(title=f"{name} over {ground}",series=f"Festival of Flight · {name}",
            brief=f"From {stations[route[0]][2]} to {stations[finish][2]} at {ground}, {object_} {verb}.",
            seed=seed,colors=colors,style=style,crest=g.randrange(8),flags=g.randint(2,6),
            tension=round(g.uniform(.72,1.27),4),swirl=g.randint(4,11),notch=round(g.uniform(.73,1.21),4),
            action=g.choice(['Let out line','Catch gust','Join parade','Set off sparks']),scenes=scenes)
