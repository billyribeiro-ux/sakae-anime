"""A travelogue in ten illustrated volumes.
Pure illustration layers for a 390×844 → 768×1024 → 1440×900 responsive stage.
The host provides 100dvh, clamp type, guarded hover and 44×44 controls.
"""
from random import Random
from itertools import permutations

# Place, event, signature silhouette and a six-ink print separation.
WORLDS = """
Opal Marsh|the reeds turn to glass|18263b fff1b2 f53726 3f7974 e7b431 8ad3bd
Evening Bell|the hills ring out|18111c f7e4ce b23a48 573249 eb9748 b8a0de
Citrus Island|a storm scatters the harvest|192311 fbe4a2 ea5625 667d32 e5bd09 89c091
Ribbon Pass|the mountains unfold|17192f f6ebcb e3443b 284ac7 f29c24 92aff4
Paper Harbor|a fleet comes home|101d3a e5e3da fc4633 28516c ffad41 b1d4c5
North Market|the last stalls close|1f2124 fff6db de3929 805a48 ecad32 c5cd98
Arches End|the shadows trade places|160e19 fdd9c4 ca3a16 6c3f45 f58b41 deb98f
Acorn Wood|the first leaves fall|1f1d1a f9db96 d34120 304636 ed8d3b 8ead7c
Pearl Basin|the moon fills the basin|070c21 ebece1 f86e81 293b7c f6ca9c 72b8ce
Snowfall|a white wind rises|161d26 fffff8 ee4234 3a4c5c f8bc41 b4cee2
Tamarind|the lamps come on|180f1b fffff0 fd583e 773527 fcd52a ff91ac
Rain Court|the rooftops disappear|130d33 fbf2ef 00a987 2444a3 fe8f75 70ddd8
Shell City|the breakers roll in|151237 f2dfcd fd4171 5622a1 ffad18 e9aacc
Hearth Bay|the volcano wakes|1a100f f9ccb3 fc4a1d 80382b ffbf00 d58e5a
Dune Library|the sand shifts east|201c39 f5e9c3 f27633 735575 f7b340 b5a5a1
Bamboo Sound|the forest starts to sing|122327 f5edcd d94c46 215045 e6aa29 88bb8b
Nine Springs|the fountains run again|0a244a f4f2f9 fd4d3b 075cad fcc341 4ec3ec
Indigo Reach|a constellation forms|0b1035 eaece5 fd3d6e 383fc3 faba30 92b3fc
Stonewell|the canyon takes a breath|141920 f4e9d1 b13837 386262 f09243 99b8a1
Long Mist|the river loses its banks|171f23 ebe3db bd3f35 466166 e7b661 99afb8
Rose Hill|the gardens open|491531 ffe9d2 f13961 92345d f29262 eda1c0
Hailstone|ice draws lines across the sky|0c0e12 f5f5eb e4311c 34494c efb12f cdd1ce
Salt Orchard|the fruit ripens overnight|191622 fce9af e73837 254674 f8ad2b 64b199
Sunset Mile|the city turns to gold|351625 ffe4b3 f13120 5b2986 ffac26 ff8972
Black Lake|the water reflects the stars|071812 fffde5 f65140 173f41 f6ce45 00c5a5
""".strip().splitlines()

# Five close studies of each subject, interludes, and finales.
BOOKS = [
('Wing cabinets','Horned Scarab|Moon Moth|Swallowtail|Lacewing|Cicada|Fire Beetle|Glass Gnat|Ruby Weevil|Dusk Skipper|Tiger Moth','Spread wings',
 'wakes inside a cabinet of living specimens','First flutter|Gilded case|Long antennae|Pollen map|Wing scales','The annual flight|Wings in pairs|A cabinet opens|Borrowed colors|An empty pin'),
('Aviary letters','Saffron Finch|Darting Tern|River Kingfisher|Longbill|Dove|Juniper Jay|Painted Crow|Night Parrot|Marsh Wren|Snow Thrush','Lift off',
 'carries a note to a distant nest','A low branch|A pocket of sky|Feather fan|Beak and berry|The call','Southbound|A second voice|A narrow perch|Above the eaves|Homecoming'),
('Little citadels','Bell Tower|Water Clock|Reading Room|Copper Spire|Sun Pavilion|Rail Hotel|Roundhouse|Tea Palace|Blue Chapel|Cloud Hall','Light windows',
 'counts the passing hours in illuminated windows','An open window|The first floor|Street level|The roofline|Inside the dial','Shops open|Reflections|The late train|The last visitor|After closing'),
('The shipwright','Brigantine|Catboat|Wind Schooner|Crimson Dhow|Trading Junk|Painted Sloop|Long Keel|Island Cutter|Ferry|Tea Clipper','Fill sails',
 'races the tide on a secret trade route','Whitecaps|Open canvas|The weather vane|Signal pennants|A painted hull','Fleet day|Passing lights|The loading dock|High water|Safe passage'),
('Specimen garden','Dahlia|Wild Aster|Cornflower|Poppy|Orchid|Sunflower|Sea Holly|Camellia|Blue Star|Bellflower','Bloom',
 'opens petal by petal on an impossible calendar','First light|Stem and vein|The first bud|Pollination|Pistil study','A drifting seed|Cross pollination|The glasshouse|Sunward|A late bloom'),
('Woodland masks','Red Fox|Bear Cub|Field Hare|Alley Cat|Timber Wolf|Snow Leopard|Ringtail|Longhorn|Tiny Mouse|Fallow Deer','Blink',
 'tries on a ceremonial mask before the procession','An ear twitches|The mask maker|Small paws|The rehearsal|Painted cheeks','The parade|Masks for two|Backstage|Face to face|Curtain call'),
('Current atlas','Ribbon Carp|Angelfish|Spotted Perch|Fan Tail|Golden Bream|Mirror Koi|Needlefish|Sun Disc|Reef Bass|White Betta','Flash fins',
 'follows a trail of bubbles to a hidden lagoon','The first ripple|Among the fronds|Fin rays|Bubble trail|Scale patterns','A quick shoal|In pursuit|The reef gate|Deep current|Calm water'),
('Distillation','Rosewater|Tonic|Night Perfume|Juniper Oil|Violet Ink|Spirit of Tea|Honeydew|Amber Resin|Sage Essence|Dewdrop','Uncork',
 'escapes from a glass bottle in a perfumer’s studio','The glassblower|Fired enamel|A stopper|The golden label|Inside the flask','A hundred scents|The blend|The display case|A fine vapor|One last drop'),
('Aerial post','Cloud Courier|Striped Aerostat|Silk Envelope|Dawn Shuttle|Floating Circus|Royal Balloon|Breeze Catcher|Pilot Basket|Survey Balloon|Airship','Fire burner',
 'carries a basket of unsent invitations above the clouds','Dawn patrol|Testing the ropes|The burner|A silk canopy|Wind check','Aerial ballet|Running mates|The terminal|North wind|Touchdown'),
('Clockwork hymns','Sundial|Tide Clock|Star Chart|Gilt Calendar|Orrery|Moon Dial|Harmonic Wheel|Sun Compass|Bird Clock|Astrolabe','Wind gears',
 'points to an hour missing from the calendar','A single tick|The wheelwright|Gilded teeth|The pendulum|A secret hand','Chain drive|In unison|The workshop|Second movement|The hour returns')
]
TITLES=['{s} of {p}','{p} and the {s}','{s} at {p}','{p} / {s}','The {p} {s}']
def projects():
    routes=list(permutations(range(6),5))
    for family,(series,names,action,story,openers,ends) in enumerate(BOOKS):
        subjects=names.split('|')
        for j,line in enumerate(WORLDS):
            place,event,colors=line.split('|')
            inks=['#'+h for h in colors.split()]
            for m,subject in enumerate(subjects):
                n=200001+250*family+10*j+m
                r=Random(n)
                route=routes[((n-200001)%250*311+family*41)%len(routes)]
                first=route[0]%5
                chapter=[openers.split('|')[first],place,ends.split('|')[route[2]%5],event.capitalize(),ends.split('|')[route[4]%5]]
                if chapter[2]==chapter[4]:chapter[2]=openers.split('|')[(first+2)%5]
                scenes=[dict(name=label,seconds=r.randrange(6,11),seed=n*10+k,frame=f,act=k,focus=r.choice([-1,1]),zoom=round(r.uniform(.87,1.08),3),pitch=round(r.uniform(.8,1.35),3)) for k,(f,label) in enumerate(zip(route,chapter))]
                yield dict(seed=n,title=TITLES[(j+family+2*m)%5].format(p=place,s=subject),brief=f'The {subject.lower()} {story} in {place}. Watch what happens as {event}.',series=series,action=action,colors=inks,
                    family=family,subject=m,location=j,style=(j*3+family*2+m)%7,design=[round(r.random(),5) for _ in range(12)],scenes=scenes)

