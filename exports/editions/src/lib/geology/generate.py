"""An atlas of imaginary mineral provinces. Each route has a unique sequence of scales."""
from itertools import product
from random import Random

PROVINCES = """Rhyme Vela Alden Morrow Lapis Karst Ossian Opal Valea Holm
Kaito Mica Talus Mora Yana Rill Erevan Salva Fjell Dolmen
Iska Aral Soren Tarn Iota""".split()
STONES = "Jasper Obsidian Copper Cobalt Quartz Beryl Onyx Azurite Citrine Tourmaline".split()
ROUTES = [
    ("Drift", "a rain of stones", 9),
    ("Spring", "the mouth of a braided river", 2),
    ("Fire", "a caldera at night", 5),
    ("Winter", "the blue hour beneath the ice", 11),
    ("Mirror", "the still water of a fjord", 0),
    ("Crown", "a garden of crystal spires", 1),
    ("Echo", "the chambers of a fossil shell", 12),
    ("Tide", "a sea of dunes", 6),
    ("Eye", "the heart of a geode", 4),
    ("Horizon", "a small world in orbit", 3)
]
SHOTS = [
    ("The Inlet", "Between Headlands", "Lake of Glass"),
    ("Prismatic Growth", "The Needle Beds", "Veins of Glass"),
    ("Freshwater Lace", "Shifting Bars", "The Forks"),
    ("At Apogee", "A Distant Limb", "The Turning Globe"),
    ("Banded Stone", "A Polished Slice", "Concentric Time"),
    ("Cinder Fall", "An Open Summit", "The Burning Cone"),
    ("Slip Face", "Crosswind", "Moving Ridges"),
    ("Amber Inclusions", "Trapped Bubbles", "The Magnified Drop"),
    ("Below the Crust", "Heat Rises", "Mantle Plumes"),
    ("Passing Debris", "Strewn Field", "The Falling Sky"),
    ("Survey Block", "Lifted Ground", "A Floating Plateau"),
    ("Blue Vault", "Under the Glacier", "The Ice Portals"),
    ("Shell Record", "A Spiral in Stone", "Last Ammonite")
]
PALETTES = """
220f20 67213b c74b3d f5a75d fff0c8 64d6bc
0e1020 2b274b 6b5694 b6aed9 fff7e4 fba770
121f29 1e4c57 50938c bfccb5 fff7d8 fa633a
0a1230 1b3571 1967cf 8dd8fa fdfde1 ffa829
23162e 713857 c66b93 f6b4b9 fdf8ed a3eeef
061e22 115047 2e9475 b1da90 fff9d0 eb804b
10101c 343442 686b77 c4bdb6 fffceb ff3c24
12132e 28346e 2678a2 51d1df fffff4 f98677
351527 773732 c76f2d f2cb64 fff6d8 84c3d6
1c1733 513084 a24997 ef88a0 fff4cc 65f5be
130e1a 512835 b44949 f0a68c fff0dc f8d54a
131326 2a3745 567483 9aabac f2ecdb f95841
271529 6f3941 b46350 e6ab78 fce9aa 59edd0
14122c 32267d 5a64dc a5c9fc fff7f1 fc837e
181627 424273 817ab8 e2bee1 fffff6 ffc961
0c1b23 16404d 147873 78c99b fff9d8 f47883
17130f 44382d 867259 c7b99b fffae6 fb643f
0e1d39 183e74 218bac 71c6d8 f9f7ef f46c2b
221023 6b2438 b8552d f7a732 ffeab0 adabfc
200e26 501f5e 8a429d e098da fff3ec 8fede2
""".strip().splitlines()


def projects():
    decks = list(product(range(25), range(10), range(10)))
    Random(7000).shuffle(decks)
    taken = set()
    for seed, (p, m, r) in enumerate(decks, 700001):
        rng = Random(seed)
        land, ore = PROVINCES[p], STONES[m]
        epithet, end, finale = ROUTES[r]
        size = rng.randint(4, 6)
        while True:
            path = (*rng.sample([k for k in range(len(SHOTS)) if k != finale], size-1), finale)
            if path not in taken:
                taken.add(path)
                break
        title = [
            f"{land} {ore} {epithet}", f"{ore} {epithet} of {land}",
            f"{land} in {ore} · {epithet}", f"{ore} at {land} · {epithet}",
            f"{epithet} over {land} · {ore}",
        ][p % 5]
        scenes = [
            dict(kind=k, seed=seed*10+i, seconds=rng.randint(6, 10),
                 name=rng.choice(SHOTS[k]), tilt=rng.randint(-28, 28),
                 side=rng.choice((-1, 1)), light=rng.randrange(4))
            for i, k in enumerate(path)
        ]
        yield dict(
            title=title, series=f"Mineral Atlas · {epithet}",
            brief=f"Trace a thread of {ore.lower()} through {land}, from “{scenes[0]['name']}” to {end}.",
            seed=seed, colors=["#"+s for s in PALETTES[m+rng.randrange(2)*10].split()],
            action=["Magnify", "Lift", "Polarize", "Shift plates", "Night survey"][p//5],
            relief=p%5, lens=p//5, facets=m+3, current=r, scenes=scenes
        )

