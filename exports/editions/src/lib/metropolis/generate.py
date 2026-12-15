"""Camera studies of twenty-five city districts and a hundred street plans."""
from random import Random

towns="""Canastra Aleron Alwass Norella Andenne
Bonaro Byzant Cinar Belis Ciel
Dupree Erevo Eliana Est Viansa
Ghani Fogo Heath Ivers Justa
Kestrel Lycia Mere Minuit Orsa
Penna Pomegranate Rion Rowe Sartre
Tamas Sunda Tuva Ursula Vanua
Wicker Yuya Zore Eolian Farside
Landa Marceau Leto Mello Ys
Perron Solaris Jiwa Torri Velour""".split()
roads="""Sugar Oxbow Artillery Mirror Aster
Celadon Larkspur Echo Balloon Zero
Lantern Green Alabaster Marble Palace
Tiller Basin Lemon Dome Riviera
Bell Clover Magenta Haven Lotus
Orbit Phoenix Barge Swan Granite
Herring Climber Pollen Comet Beacon
Mask Noble Senate Flare Moon
Seven Arrow Song Salt Granitewood
Buttercup Cactus Linen Velvet Star""".split()
quarters="""Harbor Markets Gardens Spires Atriums
Lanes Exchange Arches Square Rise
Crescent Heights Baths Steps Plaza
Halls Corners Gates Library Terrace
Locks Grove Wall Vista Gardenside""".split()
# Angles encoded as altitude, pitch, yaw, speed, zoom
angles=[
("Low Flight",1.8, .20, 0, 2, 1.05),
("Aerial Survey",38,-.61, .23, 2,.75),
("Lanterns",4,.13,-.25,.8,.82),
("Passing Windows",10,.01,1.03,2.2,1.02),
("Life at the Top",19,-.14,.3,2.5,1.3),
("Between Towers",1.6,.93,.36,1.2,.7),
("The Roofline",26,-.13,.9,1.7,.86),
("Above the Crossing",43,-1.35,0,3,.88),
("Skybridge",8,0,0,3,1.18),
("Looking West",3,.02,0,.77,1.7),
("Descending",22,-.55,-.38,1.2,.86),
("On the Corner",1.9,.32,.52,1,.96),
("In the Distance",19,-.09,.36,.63,1.92),
("Service Entrance",1.4,.27,-.37,2.1,.68),
("Roof Garden",16,.08,-.7,2,.87),
("Crane Lift",7,.29,0,.54,.8),
("High Noon",34,-1.14,.69,.8,1.29),
("Lightwell",2,1.31,.13,.58,.82)
]
keys=[s.strip().split() for s in """
112C4A 4B9CA6 145477 38DED4 FDEBBC D33C47
111633 655287 2C2A71 A159E2 FFF8A2 F45181
2B1D3C C04657 AB4247 F7B049 FAE7B3 A54166
18556D F1F1CE 39A3B6 F6C591 FFE4CA E83A27
87384F F3C1AB CD6675 FFC689 FFE5CD 5D3647
00485A B0DFC3 006983 79B7A4 F7DB87 E99B3D
351C42 E76521 83343A FC8928 FFF39B DB3249
087894 FCD8A7 88747A E19266 F8D9A3 396789
272451 FCE7B9 874554 C99079 FFDF90 BB312E
325359 E4E8CD A8B1A1 CA9565 F6E9BE 025253
353455 7C879C 655F76 ADB2C8 F9D98B A92F57
171429 A3486A 37387B 975386 F9AB6C FD7B57
282132 7C656A 5C4A52 AD856F FFF2B1 EB433B
283D75 C7AABD 5961A4 F29D9B FFE2AF 7572C4
301631 B24BAD 813EB0 EB7DB8 FFDFAA 52DED1
11182F 19416A 265780 196797 B6E7EF F89625
""".strip().splitlines()]
def projects():
    order=list(range(2500))
    Random(141294).shuffle(order)
    for i,n in enumerate(order):
        seed=2100001+i
        r=Random(seed)
        town=towns[n//50]
        road=roads[n%50]+' '+r.choice(["Avenue","Street","Court","Walk","Boulevard","Row","Way","Parade","Lane"])
        quarter=quarters[(n//50+3*(n%50))%25]
        title=r.choice([f'{town} · {road}', f'{road}, {town}',f'{town} from {road}',f'The View from {road} · {town}'])
        grade=r.randrange(len(keys))
        action=r.randrange(4)
        mix=r.sample(range(8),4)
        heights=r.choice([.61,.82,1,1.23])
        scenes=[]
        for j,k in enumerate(r.sample(range(len(angles)),r.randint(4,6))):
            label,h,tilt,yaw,pace,zoom=angles[k]
            scenes.append(dict(seed=seed*10+j,name=label,seconds=r.randint(6,10),
              view=k,alt=h,pitch=tilt,yaw=yaw*r.choice([-1,1]),pace=round(pace*r.uniform(.68,1.4),4),
              lens=round(zoom*r.uniform(.76,1.18),4),roll=r.choice([-1,1])*round(r.uniform(.002,.122),3),
              align=round(r.uniform(-.65,.65),4),kind=r.randrange(6),light=round(r.uniform(.1,.9),4)))
        yield dict(title=title,seed=seed,series='Metropolis · '+quarter,
          brief=f'Explore {road} in {town} through {len(scenes)} moving views, from “{scenes[0]["name"]}” to “{scenes[-1]["name"]}”.',
          action=["Illuminate","Snowstorm","Golden mist","Summer shower"][action],effect=action,
          colors=['#'+v for v in keys[grade]],scenes=scenes,grade=grade,
          spacing=round(r.uniform(3,8),4),density=heights,
          styles=mix,features=r.randrange(8),tree=r.randrange(4),district=r.randrange(100000))

