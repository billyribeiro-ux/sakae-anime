"""Interior studies, mobile-first 390×844, 768×1024 and 1440×900.
The player provides clamp typography, reduced motion, 100dvh, 44px targets,
zero overflow and @media (hover: hover) and (pointer: fine).
"""
from random import Random

ADDRESS="""Velia Amberwell Asterley Wildhaven Carruth Torvill Petron Arbour Delaire Jacaranda
Montelmo Arandel Juniper Adora Willows Edermere Quincet Loreto Murano Eastleigh
Brierwood Nerine Castaigne Alba Delcourt""".split()
PAINTS=[
"Travertine|251b23 6a443a ae734d dba778 fbe7c8 831f33 c8974f",
"Celadon|162925 305044 6d8d77 b6c9b4 f8f1d5 d1643a c59e4e",
"Terra Rosa|301622 652634 b45741 df8e70 ffe2bf 2c5f59 e3a343",
"Indigo|111927 263052 465981 93aaca efe6d8 ab4131 d1984b",
"Carbon|121113 2b2825 635951 948c80 ded1c1 bd3931 e4a65c",
"Parchment|302821 635143 a99877 e7d9ba fff8e5 576d55 ae743c",
"Peacock|101e2a 184655 3a7681 7daaa1 e1ebda c56944 d3b26a",
"Lacquer|220f17 533033 893336 ba6951 f1d7b6 164345 e49d36",
"Wisteria|25192e 483452 8b6887 baa6bc f6e0d6 3f5962 d7865b",
"Citron|23241a 555337 92854e e2c875 fcebc6 375961 d47c36"]
ROOMS=[
 ("Library","Reading rooms","a low reading desk below a wall of books"),
 ("Bath","Water courts","a sunken reflecting pool"),
 ("Gallery","Gallery walks","a pair of sculpture plinths"),
 ("Orangery","Winter gardens","a grove of indoor palms"),
 ("Suite","Sleeping quarters","a linen bed on a timber platform"),
 ("Saloon","Conversation pits","a deep upholstered sofa"),
 ("Dining Hall","Dining rooms","a long communal table"),
 ("Sanctuary","Meditation rooms","a single gilded disc above a stone altar"),
 ("Bistro","Café interiors","a row of stools along a stone counter"),
 ("Atelier","Design studios","an easel and a pigment bench")]
VIEWS="""Across the threshold|Open model|View from the sill|Floor drawing|Overhead light|The framed study|Before nightfall|The inlaid floor|Lamp detail|The loggia|In suspension|Objects on a ledge|Up to the sky|Inner colonnade|Slow passage|Section study""".split('|')
def projects():
    ordered=set()
    for i in range(2500):
        seed=i+1500001
        r=Random(seed)
        j=(i*2177)%2500
        patron,style,plan=j//100,j//10%10,j%10
        address=ADDRESS[patron]
        finish,palette=PAINTS[style].split('|')
        space,series,detail=ROOMS[plan]
        route=()
        n=r.choice([4,5,5,5,6])
        while not route or route in ordered:
            openView=r.choice([0,0,0,0,1,1,2,4,9,13,14,14,15])
            main=r.choice([0,6,14]) if openView not in (0,6,14) else r.choice([1,2,4,9,13,15])
            end=r.choice([v for v in (6,2,9,1,14,15) if v not in [openView,main]])
            pool=[v for v in range(3,14) if v not in [openView,main,end,6]]
            middle=r.sample(pool,n-3)+[main]
            r.shuffle(middle)
            route=(openView,*middle,end)
        ordered.add(route)
        scenes=[dict(seed=seed*10+k,name=VIEWS[v],kind=v,seconds=r.randrange(6,11),a=r.random()*6.28,sign=r.choice([-1,1]),drift=r.uniform(.8,1.3),sky=.87 if v==6 else r.uniform(.12,.7))for k,v in enumerate(route)]
        yield dict(title=f"{address} · {finish} {space}",brief=f"At {address}, shifting light reveals {detail}. Explore the {finish.lower()} palette and draw down the shades.",series=series,action="Draw shades",seed=seed,scenes=scenes,colors=['#'+c for c in palette.split()],plan=plan,style=style,patron=patron,bays=r.choice([1,2,3,3,4,5]),frame=r.randrange(4),pattern=r.randrange(6),luminaire=r.randrange(5),mountains=r.randint(3,6),town=r.choice([0,1,2]),route=route,print=r.randrange(6),petals=r.randrange(4,10),tile=r.randrange(5),layout=r.choice([-1,1]),steps=r.randint(5,9))

