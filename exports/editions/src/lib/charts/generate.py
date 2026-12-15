"""Mobile-first artwork for 390×844 → 768×1024 → 1440×900.
The gallery player supplies 100dvh, zero horizontal overflow, 44px targets,
clamp typography, reduced motion and @media (hover: hover) and (pointer: fine).
"""
from math import cos, sin, pi
from random import Random

TOWNS = """Northwick Seabridge Bellborough Oaktide Salver Linden Torren Umbertree Hart Pierpont
Arvella Osthaven Mallow Thatch Neston Nevermere Madrigal Lasca Ventnor Marlow
Hale Rogan Elmont Cranwell Ossett Lakewell Ormston Iona Mirabel Allerton
Estuary Vale Verdon Littleport Bendel Stafford Hythe Hawthorn Camber Blueport
Andora Sundale Lessey Islet Redstone Mandor Trestle Palma Moorbank Belmar""".split()
SUBJECTS="""Books lent|Ferry rides|Bicycle rentals|Bakery orders|Concert tickets|Park visits|Tram rides|Museum entries|Gallery visits|Cinema tickets
Commuter trips|Rooftop tours|Kayak rentals|Beach visits|Parcels sent|Studio sessions|Papers sold|Coffee orders|New readers|Table bookings
Buses arriving|Balloons launched|Skates hired|Theatre tickets|Plants sold|Letters posted|River crossings|Guided tours|Sailings|Flower deliveries
Food stalls|Bread loaves|Light rail trips|Craft sales|Club entries|Baskets woven|Lanterns lit|City walks|Café visits|Train arrivals
Books printed|Story readings|Picnic rentals|Coastal hikes|Sporting events|Photo prints|Music streams|Bridge crossings|Tree plantings|Art classes""".replace('\n','|').split('|')
STUDIES="""Polar bars|Streamgraph|Profiles|Heat matrix|Rank ribbons|Orbit clock|Minute hands|Daypart compass|Monthly ridges|Composition|Split columns|Area rings|Divergence|Annual stairs|Peak map|Ribbon slope|Rolling tide|Lattice|Annual mosaic|Radial trace""".split('|')
PALETTES = """
111328 f3f6ed 64e7d7 fe7954 8177fb fdd14f
f2eee2 122341 175bc2 e23824 d99400 007463
191720 ffe9cf f7a31e fa564e 938af1 4ee5ba
f3ebd8 122225 2f716c ce3e26 785582 2379ad
151d1d e7ffc5 c2f237 25b197 26a4f7 f58c71
30172d f4f1e1 f64b95 ffb582 945cf5 8eeed2
f8e5e5 3f234b 8e389d df4727 2449a2 d89011
021a30 f1f7ff 61aaff 33d4db d2f33a fe9773
fbe7bc 341827 a3194c f07a10 095746 634eba
211c1b ffeddb e38841 f25169 6eabe2 f4d049
e2ebfa 192839 1364e8 008169 c24978 7d45ba
10100f f2efdf fa5922 b8b2a1 7f8174 f0ca23
""".strip().splitlines()

def projects():
    seen=set()
    for i in range(2500):
        seed=1100001+i
        r=Random(seed)
        j=i*1361%2500
        town,subject=TOWNS[j//50],SUBJECTS[j%50]
        n=r.choice([4,5,5,5,6])
        route=()
        while not route or route in seen:
            route=(i%20,*r.sample([k for k in range(20) if k!=i%20],n-1))
        seen.add(route)
        site=r.randrange(len(PALETTES))
        scheme=lambda i:['#'+v for v in PALETTES[i].split()]
        colors=scheme(site)
        matrices=[]
        peak=r.randrange(12)
        scales=[r.uniform(12,104)for _ in range(3)]
        trends=[r.uniform(-.4,.4)for _ in range(3)]
        sizes=[r.choice([1,1,2,3])for _ in range(3)]
        for yr in range(2):
            events=[]
            for m in range(12):
                a=(m-peak+yr*.8)*pi/6
                events.append([max(1,round(scales[k]*(1+.44*cos(a)+.33*sin(sizes[k]*a+2*k)+trends[k]*(m-6)/6+r.uniform(-.24,.24))*r.uniform(.84,1.17)*(1-.23*yr)))for k in range(3)])
            matrices.append(events)
        year=r.randrange(2030,2099)
        scenes=[]
        for k,idx in enumerate(route):
            scenes.append(dict(seed=seed*10+k,name=STUDIES[idx],kind=idx,seconds=r.randint(6,10),ink=colors if k==0 or k==n-1 else scheme(r.randrange(len(PALETTES))),style=r.randrange(5),mirror=r.randrange(2),phase=r.uniform(0,6.28),beat=r.choice([1,1.5,2]),offset=r.randrange(12)))
        yield dict(seed=seed,title=f"{town} · {subject}",brief=f"Explore a fictional year of {subject.lower()} in {town}. Move across the chart to scan months and switch to {year-1} for comparison.",action="Prior year",series=STUDIES[i%20],colors=colors,scenes=scenes,records=matrices,subject=subject,town=town,year=year,route=route)
