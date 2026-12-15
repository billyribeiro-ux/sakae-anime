"""A route through connected habitats for each inhabitant of an imagined ocean."""
from random import Random
from itertools import product

seas = "Eidar Sovira Namu Vey Matsu Luva Nektar Isola Anrik Noku Hali Orum Virin Mirai Ceil Korra Reva Pelau Uma Arka Barnel Anu Yellai Solen Nekko".split()
travelers = [
 ("Humpback", "long-finned whale", "bends beneath the swell"),
 ("Orca", "black-and-white orca", "banks on its way to open water"),
 ("Manta", "spotted ray", "unfurls its wings"),
 ("Hawksbill", "mosaic-backed turtle", "pulls against the current"),
 ("Sea Nettle","glowing jellyfish", "breathes light into its trailing filaments"),
 ("Flying Squid","long-armed squid", "pulses past in a rush of colour"),
 ("Nautilus","striped nautilus", "drifts in its chambered shell"),
 ("Oarfish","ribbon of silver", "draws a wave with its scarlet crest"),
 ("Lionfish","striped lionfish", "opens its delicate fans"),
 ("Whale Shark","spotted giant", "moves like a piece of the night sky"),
]
routes = [
 ("Pilgrim","The Glittering Roof","the surface glitter",0),
 ("Palisade","An Avenue of Blades","a tall forest of kelp",1),
 ("Wild Garden","Coral in Flower","the coral thickets",2),
 ("Procession","Silver Shoal","a stream of silver fish",3),
 ("Hollow","The Outer Arch","a basalt vault",4),
 ("Cold Front","At the Ice Edge","a ceiling of drifting ice",5),
 ("Afterglow","A Rising Fire","the volcanic vents",6),
 ("Stardust","The Long Midnight","a plume of luminous plankton",7),
 ("Elegy","The Drowned Court","the ruins of a sunken port",8),
 ("Undertow","Steps in Sand","the rippled sand",9)
]
# shadow, pelagic, shallows, light, pigment, accent
water = [
 "051535 11649b 22cad5 efffeb f4624a ffc35d",
 "0c1d32 065061 50b297 fff2ba f5845d f7d036",
 "1d1035 612058 cf586b ffe9cc 14beb8 fff0a9",
 "100d2b 2b296e 7554bd ffe5de f64892 ffb269",
 "0c1f38 3268a7 88e7fc ffffff 239dcd ffb464",
 "011229 0a2554 126593 8ff3fc 1be3d0 a17bfe",
 "1c1122 632f45 a1535a fff3a2 ff5a46 fea246",
 "080e23 172149 254b74 7dfff1 9883f9 ff9ba7",
 "130f24 214266 63b6bc f1efcd e76f58 ffba63",
 "241842 5461a0 eea775 fff7cc f74d73 5af0ea",
 "061e30 174d62 52959c fbeda9 f14435 f7b847",
 "0b1429 293f66 9eabb4 fcebc1 c68cd3 f3c179",
 "1f102d 414071 8698db f9f5c5 f55b64 f5a267",
 "091631 0d3984 008fdb ebf8ff ff5651 ffb458",
 "101926 113741 268574 fcffb9 eb6845 b6ef6a",
 "15162b 264066 307eb1 fffbe8 e96396 6ff9f4",
]
def projects():
    trips=list(product(range(10),range(25),range(10)))
    Random(1891).shuffle(trips)
    for i,(hero,shelf,end) in enumerate(trips):
        seed=1800001+i
        g=Random(seed)
        name,animal,behavior=travelers[hero]
        region=seas[shelf]
        course,_,arrival,_=routes[end]
        arc=g.sample([j for j in range(10) if j!=end],g.randint(3,5))+[end]
        # A different lens and distance for every cut. Keep the traveler recognizable.
        lenses=g.sample(range(8),len(arc))
        palette=g.randrange(len(water))
        side=g.choice([-1,1])
        scenes=[]
        for j,k in enumerate(arc):
            tint=g.choice([4,11,13]) if k==5 else g.choice([5,6,7]) if k in (6,7) else g.choice([palette,palette,g.randrange(len(water))])
            scenes.append(dict(name=routes[k][1],seed=seed*10+j,seconds=g.randint(6,10),biome=k,
                lens=lenses[j],tint=tint,bank=round(g.uniform(-.42,.38),4),pace=round(g.uniform(.7,1.3),4),
                anchor=round(g.uniform(.31,.69),4),height=round(g.uniform(.32,.63),4),
                face=side if j%3!=2 else -side,companion=g.choice([hero,g.randrange(10)])))
        yield dict(title=f"{region} · {name} {course}",series=f"Blue Passage · {name}",
                   brief=f"In the waters of {region}, a {animal} {behavior}. Follow it from {routes[arc[0]][2]} to {arrival}.",
                   seed=seed,hero=hero,colors=['#'+v for v in water[palette].split()],
                   markings=g.randint(0,5),span=round(g.uniform(.86,1.15),4),stride=round(g.uniform(.86,1.15),4),
                   moon=round(g.uniform(.11,.89),4),action=g.choice(['Night dive','Sunburst','Ride current','Call shoal']),scenes=scenes)
