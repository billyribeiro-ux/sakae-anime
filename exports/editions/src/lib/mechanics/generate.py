"""A collection of miniature kinetic exhibits built around five families of drives."""
from random import Random

EXHIBITS = [
 ('Iris Lathe','tapered petals turn on their own pivots','Petal pitch'),
 ('Solar Vane','offset scoops catch the light in sequence','Scoop faces'),
 ('Undershot Wheel','the bucket ring revolves beneath a row of polished spokes','Bucket rim'),
 ('Prism Fan','faceted sails sweep across one another','Folded facets'),
 ('Tidal Pinion','a wreath of counterweights spins inside a timing ring','Counterweight race'),
 ('Ribbon Writer','a bank of pens transcribes the crank phases','Ink trace'),
 ('Skylark Press','articulated chevrons change their wingspan','Wing tips'),
 ('Tower Engine','enamel plungers rise on captive slides','Cylinder bank'),
 ('Pipe Choir','flared organ mouths open along a traveling wave','Bell throats'),
 ('Type Foundry','a succession of jewel stamps descends toward the platen','Die faces'),
 ('Pocket Cosmos','beaded planet trains exchange places','Lunar tracks'),
 ('Epicycle Mill','toothed satellites roll around a stationary sun','Rolling mesh'),
 ('Ring Meridian','inclined armillary bands tilt above a central sphere','Brass equator'),
 ('Carousel Lens','satellite rotors carry their own small vanes','Spinning mirrors'),
 ('Lace Compass','a second crank draws a continuous lobed rosette','Cycloid trace'),
 ('Luna Cabinet','jointed silken wings overlap in a slow beat','Tail streamers'),
 ('Scarab Clasp','inlaid shell plates part above a ribbed abdomen','Enamel cases'),
 ('Cicada Harp','long translucent fins fan out over the chassis','Wing veins'),
 ('Reed Skimmer','two pairs of slender foils beat out of phase','Tandem foils'),
 ('Glass Admiral','scalloped panels flash circles of reflected light','Eyespots'),
 ('Arc Keeper','a lenticular bob swings behind the dial','Escapement'),
 ('Level Table','a yoke trades height between two hanging bowls','Suspended cups'),
 ('Tempo Pyramid','a sliding beat weight swings over an engraved scale','Rack weight'),
 ('Evening Peal','nested bells swing on a suspended rail','Bell interiors'),
 ('Interval Loom','unequal rods send a traveling pattern through a row of bobs','Phase front'),
]
ROOMS = [
 ('Vesper','a vaulted cloister'), ('Orison','a backlit louver wall'), ('Aster','a circular skylight'),
 ('Meridian','a checkerboard screen'),('Halcyon','a stepped pavilion'),('Lumen','a paneled light well'),
 ('Oblique','a diagonal sunbreak'),('Lyric','a pleated curtain'),('Radian','a ribbed tunnel'),('Mosaic','a field of punched tiles')
]
CADENCE = [
 ('Adagio','a long swell'), ('Reel','an accelerating reel'), ('Gigue','a lopsided jig'),
 ('Fugue','a crossing pulse'), ('Bolero','a rolling triplet'), ('Waltz','a lilting three'),
 ('Nocturne','a slow return'), ('Etude','a fluttering beat'), ('Tango','a sharp syncopation'), ('Coda','a final surge')
]
FINISHES = [
 '290d1b 9a3641 f5a254 f0deae e04029','112931 1b7776 d18d45 fdf0cf 37dec2',
 '17203d 404a82 c4ac92 f7e9c5 f67d6e','361906 b65b20 edaa6b fce5bf b6eaed',
 '13191a 526365 a3a4a6 f0fdfa fcc133','132016 4a6948 ca974b ffffdf fe8134',
 '211026 783759 c88766 ffe2d3 fca1c5','171641 4957a2 8fa8c1 fefcfc 5aecff',
 '18232e 53627a b75938 f8dd9e fb883d','19212e 659cac 9e6324 fff7d6 c22227',
 '331a10 956950 d1975c ffeed9 1aabb2','2c123a 744db7 c28953 fff8cd fdee7b',
 '221d1f 9d7966 9b5243 f3eedd ff6746','0f2133 15629b d39841 f6f4df ffe465',
 '202323 55595c b18f6a f5ffea f16799','0c2230 137a97 c26b45 fffaf1 ff9058',
]
def projects():
    # Permute complete exhibit, room and cadence factorial to alternate families in the gallery.
    for i in range(2500):
        m = i * 1297 % 2500
        kind, room, pulse = m % 25, m // 25 % 10, m // 250
        rng = Random(500001+i)
        name, movement, detail = EXHIBITS[kind]
        place, room_name = ROOMS[room]
        tempo, rhythm = CADENCE[pulse]
        title = f"{place} {name} · {tempo}"
        series = ['Radial machines','Crank theatres','Orbital instruments','Enamel insects','Gravity studies'][kind//5]
        shots = [('Unveiling',0),('Bearings',1),('Side elevation',2),(detail,3),('Counterpoint',4),('Afterimage',5)]
        shots = shots[:1]+rng.sample(shots[1:-1],rng.randint(2,4))+shots[-1:]
        scenes=[]
        offset=rng.random()*6.28
        for j,(label,mode) in enumerate(shots):
            seconds=rng.randint(5,9)
            speed=rng.uniform(.83,1.42)
            scenes.append(dict(name=label,mode=mode,seconds=seconds,seed=rng.randrange(1<<30),
                   speed=round(speed,3), start=round(offset,3),side=rng.choice([-1,1]), lens=round(rng.uniform(.92,1.09),3)))
            offset+=seconds*speed
        yield dict(title=title,series=series,seed=500001+i,scenes=scenes,
              brief=f"Against {room_name}, {movement}. The drive follows {rhythm}.",
              action='Exploded view',colors=['#'+c for c in rng.choice(FINISHES).split()],
              kind=kind,room=room,pulse=pulse,units=rng.randint(5,10),cage=rng.randrange(5),
              light=rng.choice([0,1]),reach=round(rng.uniform(.75,1.12),3),
              pitch=rng.choice([-1,1])*rng.randint(12,49),trim=rng.randrange(4),
              ribs=rng.randint(3,8),sweep=rng.choice([-1,1]),ecc=round(rng.uniform(.4,.88),3))
