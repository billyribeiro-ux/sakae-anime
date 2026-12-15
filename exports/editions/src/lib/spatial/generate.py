"""Spatial stories. A landscape, kinetic body and physical score form one itinerary."""
from random import Random

# territory, landscape, place, local event, colors (sky, veil, shade, middle, sun, signal, shine)
TERRITORIES = """
Tessera|Salt works|the glimmering pans|the brine turns to mirrors|408aaa c1e2dd 114457 79b9bc f4ecd3 eb653c fce2b4
Cindervale|Basalt steps|the obsidian stairs|a seam of lava opens|251522 f57945 150f20 6b3741 d85c3a ffab32 fff6c8
Iscia|Air bridges|the hanging district|the viaducts unfold|b4675c fcc689 412836 b05b42 ffc88a 215366 fff6df
Koru|Bamboo grove|the green canopy|the stalks lean toward the clearing|13494c cdd58a 112e27 41875d d5d684 ff6b39 fef9ca
Arcadia|Baths|the flooded courts|the arches catch a second dawn|5270af fff2cd 36365c c48676 f4d2a5 f4a230 fffff0
Vesna|Observatory|the midnight terrace|the star chart turns|060524 452074 14123d 6a49b0 b19ce2 4be0f6 fdfdf0
Nixe|Coral fan|a branching reef|the polyps open in waves|053650 188d9e 002739 317b8f 77cfb9 ff7856 fffbab
Ordos|Dune field|the empty quarter|the wind draws new ridges|78bbd5 ffe897 8b4433 d5874d ffcd71 147b91 fff2c4
Arden|Paper hills|the cut paper ridges|the hills fold in sequence|d55564 ffddbe 472046 ab475a f5a071 638598 fffbf3
Juno|Dockyards|the freight terminal|the loading frames swing round|2c6178 e2dbb9 152737 698780 fcf1d8 f15120 ffd496
Oris|Crystal grotto|the geode floor|the facets flash in sympathy|2e1b63 ce81bf 231f4e 696ac2 e4a3ec 33dbcd fbf7ff
Bruma|Ice floes|the winter strait|the ice pack separates|7093be fcfaff 233b62 85bdd8 e5f5fa ff6a45 fff2d4
Meridian|Civic forum|the colonnade|the pillars telescope|476795 ebc6a4 3b3341 966654 e6bd85 e65935 fffbe0
Kestrel|Turbine plain|a field of vanes|the wind reverses|5b8cb6 fedb9d 253657 558681 d0ddac f93b27 fff9e9
Volta|Cable city|the power grid|the cables start carrying light|161536 97347f 140d30 474075 ed697a f5df47 b4feff
Runa|Floating gardens|the sky orchards|a second garden rises|558bbe ffe0cb 264343 528875 a7c657 f2646b fffda7
Calcite|Karst spires|the limestone needles|the mist lifts from the valley|859594 f9e9c8 212f31 647768 a9bd9a a82c27 fff6df
Yarra|Quarry|the abandoned pit|the quarry shelves slide apart|c29980 f9d5a2 563b35 a95938 eeb467 337272 f8f1cc
Aster|Satellite belt|a chain of moons|the satellites change orbit|03081b 13335f 0c1433 486999 98cee9 f58042 fff5dc
Pelagos|Regatta|the outer harbor|a fleet turns into the wind|056e9b f3d8af 073451 188eaa 8dd4cc ff704a fff5d9
Tamar|Lantern market|the evening bazaar|the market lights wake|2e1434 c94639 27182e 863b4b f38938 ffd361 fff3c0
Sora|Signal station|the listening posts|the receivers tilt together|161e38 426885 142137 497499 90d9da f0a345 fff2db
Lithia|Scree slope|a slope of red stone|the boulders rise against gravity|9a3e36 f7ae59 3e2830 b0482f f99851 274759 ffe8a7
Amaranth|Water lilies|the rose lagoon|the flowers follow the light|684781 fab6a3 2a2142 477778 b1cf95 f25a7c fdf0cc
Arno|Roofscape|a city of terraces|the roofs part in a ripple|508baf f6c984 2b3442 957458 f29a60 223078 fff9d7
""".strip().splitlines()

BODIES = [
 ('Manta','a kite of pleated foil','Flex the wings'),
 ('Spindle','a turning porcelain vessel','Open the flutes'),
 ('Crown','a family of interlocked rings','Unlace the rings'),
 ('Bloom','a double spiral of petals','Scatter the petals'),
 ('Beacon','a lamp in a polygonal cage','Extend the ribs'),
 ('Shoal','a school of linked metal scales','Loosen the school'),
 ('Stair','a pair of helical staircases','Unwind the steps'),
 ('Comet','a braided cascade of pearls','Split the braid'),
 ('Prism','a hinged constellation of facets','Open the shell'),
 ('Lyre','a resonant fan of strings','Pluck the strings'),
]
CYCLES = [
 ('High','rises slowly through a shaft of light','First light|Ascension|Afterglow'),
 ('Echo','leaves a widening trail of echoes','Resonance|Second voice|Quiet air'),
 ('Drift','drifts sideways on an unseen current','Crosswind|Leeward|Landfall'),
 ('Tidal','follows a tide that runs both ways','Low tide|Flood line|Return'),
 ('Solar','circles a luminous disc','Occultation|Penumbra|Clear sky'),
 ('Falling','drops from the sky and rebounds','Free fall|Impact|Suspension'),
 ('Twin','divides into two orbiting halves','Mirror|Exchange|Reunion'),
 ('Polar','swings from one magnetic pole to the other','Negative|Axis|Positive'),
 ('Lunar','passes from shadow into moonlight','Moonrise|Blue hour|Halo'),
 ('Spiral','descends through a spiral of sparks','Outer arc|Inward|Still point'),
]
def projects():
    for j in range(2500):
        # A bijection prevents any one gallery page getting a run of the same territory.
        code = (j*1283+127)%2500
        site, rem = divmod(code,100)
        kind, route=divmod(rem,10)
        place, series, location, event, colors=TERRITORIES[site].split('|')
        body, subject, action=BODIES[kind]
        key, motion, stanza=CYCLES[route]
        seed=300001+j
        rng=Random(seed)
        verse=stanza.split('|')
        title=[
          f'{key} {body} of {place}',f'{place} and the {key} {body}',
          f'{key} {body} over {place}',f'{place} · {key} {body}',
          f'The {key} {body}, {place}',
        ][(site+route*3+kind)%5]
        brief=f'Above {location}, {subject} {motion}. {event.capitalize()}.'
        path=[0,1,2,3]
        if (site+kind+route)%3: path.insert(2,4)
        if (site+kind+route)%3==2: path.insert(-1,5)
        names=[series,subject[0:].removeprefix('a ').capitalize(),verse[1],verse[2],verse[0],event.capitalize()]
        shots=[]
        for act in path:
            shots.append(dict(seed=seed*10+act,name=names[act],seconds=rng.choice([6,7,8,9]),
                act=act,pan=round(rng.uniform(-1,1),5),angle=round(rng.uniform(-1.25,1.25),5),pace=rng.choice([1,1.25,1.5,1.75])))
        yield dict(seed=seed,title=title,series=series,brief=brief,action=action,
            colors=['#'+x for x in colors.split()],scenes=shots,
            kind=kind,route=route,site=site,petals=rng.randint(6,13),spokes=rng.randint(3,8),
            contour=(kind+site*2+route*3)%5,shape=[round(rng.random(),5) for _ in range(12)])

