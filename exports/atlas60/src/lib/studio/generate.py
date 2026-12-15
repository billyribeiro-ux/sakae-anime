"""Atlas VI interactive scores. Mobile-first 390×844 · 768×1024 · 1440×900.
100dvh framing, clamp type, 44px controls, hover guards and zero overflow.
The canvas reads all motion from the host's pausable clock and scroll position.
"""
from random import Random

# Ten individual treatments of each five-part suite.
KINDS = [
 ('spatial','Arcade Colonnade Causeway Cathedral Atrium Nave Archway Passage Vault Cloister',
  'Gates Promenade Pyramid Transit Meridian',
  'Follow a route through the landscape. Change stations and steer the vanishing point.',
  ['Perspective projection','Depth layers','Route navigation']),
 ('enterprise','Loom Leaf Foil Pebble Orbit Needle Reed Wick Ribbon Petal',
  'Label Textile Book Parcel Stationery',
  'Build a coordinated print set. Adjust the repeat and change inks, then save the artwork as a PNG.',
  ['Brand studio','Repeat pattern','PNG export']),
 ('audio','Willow Oboe Elm Harp Juniper Choir Moss Coral Lyre Sitar',
  'Ripples Organ String Resonance Bells',
  'Choose a harmony and turn on sound to animate the score with its frequency spectrum.',
  ['Web Audio','Polyphonic synth','AnalyserNode']),
 ('gestures','Iridescent Electric Liquid Painted Chromatic Elastic Shifting Floating Braided Crystal',
  'Kites Prism Swarm Fountain Compasses',
  'Drag or tap across the field. The arrow keys move the same focal point. Flip the force to change its response.',
  ['Pointer capture','Particle field','Keyboard control']),
 ('data','Coast Forest Prairie Alpine Island Desert Canopy River Valley Meadow',
  'Bars Rings Ridge Stream Dials',
  'Explore twelve months of simulated rainfall across four stations. Change the highlighted station and inspect its monthly totals.',
  ['Interactive chart','Simulated data','Seasonal patterns']),
 ('navigation','Museum Index Gallery Almanac Archive Library Catalogue Pavilion Garden Collection',
  'Deck Wheel Covers Mosaic Ladder',
  'Navigate a set of illustrated cards. Browse directly or step through the sequence and watch the cover art change.',
  ['Visual index','Card navigation','Generative illustration']),
 ('adaptive','Ink Shadow Thread Atlas Poster Letter Typeface Story Press Album',
  'Folio Newspaper Calendar Ticket Brochure',
  'Preview a responsive publication. Switch formats to recompose the artwork and typography, then turn the page.',
  ['Responsive typography','Art direction','Format preview']),
 ('fusion','Lunar Glass Neon Arctic Wild Autumn Mineral Velvet Bronze Cosmic',
  'Orrery Circuit Delta Mandala Garden',
  'Combine two independent drawing systems. Change the overlay and control the depth of the composition.',
  ['Mixed media','Procedural illustration','Layer blending']),
]

# Each colorway is paper, text, signal, secondary, tertiary, highlight and shadow.
SWATCHES = """
Alba F7F0DC 291F1D DC442B 303B9C ECB533 D2A8CF A8BDA2
Byron 191724 F9F1DF 9FA7EA E2FF7B FC786A F3C0B9 696A91
Calla D1ECFA 063343 EB6F2C 0A7C89 3D499B F2E1C4 B0C9DE
Dover 241E19 FFF1C0 EF604D 7ACBA3 DFCB42 FBF3D5 887469
Elba F5D6C4 321B24 B30037 376FA0 FA9337 FFF5DB D4A891
Faro E1EBB1 183119 137146 F97942 CAAA23 F5F2D9 91AE60
Glenn 25184C F3E4DF FF9F6D C8D74A E8B8D4 7B84FF 76519F
Halo F7E9AC 1E2B55 DE4E43 2658DB 329288 FFFFF4 CDA258
Ibis 072834 EDF3F7 68C9D2 FF7150 EAC635 EBA9CE 397084
Jade 293D34 EAF3CB D0CA4B 9ECEDC EF7E5E F8EBBB 4E7B6D
Kite E5E5DE 141619 242833 F15421 FBBB40 FCFAFA 9D9D99
Lumen 27339D F6E9DC FCAB41 E65939 F6D9BA 7CADD2 7069B4
Mica 441728 FFF2EB F1A44A FD636A C599CE D1E6AD 8B486B
Noon F6AD38 392510 87282C 14675D 774DAA FBEBAB C27029
Ossa 9D231A FDF5C8 EBC34E F0A594 9AC0C8 F4EAD8 D04429
Pico F3DEDE 4C1932 D22A78 674BB5 F6A34B E7EDAD C995A6
Quill D0DBE2 152544 3C6587 9D5D2A 4E8071 FAF6E2 9C9DAF
Rosa 1F201E FCFCED E27F9D D3D64A A8D0E0 B7A699 626060
Sage D2E0DA 12312A B74124 5C469C E1A241 F0F4E4 749D8A
Taro F1E8FC 30224B 713BBB EB674A 458894 FFE285 AC91CB
"""

def works():
    shades = [row.split() for row in SWATCHES.strip().splitlines()]
    for bank,(category,themes,suites,description,tags) in enumerate(KINDS):
        for edition in range(20):
            for mode,subject in enumerate(suites.split()):
                for shape,theme in enumerate(themes.split()):
                    seed = 926421+bank*100000+mode*10000+shape*100+edition
                    rng = Random(seed)
                    name,*colors=shades[(edition*7+mode*3+shape*11+bank*5)%20]
                    collection = f'{theme} {subject}'
                    bpm=rng.choice([64,72,80,84,88,90,96,100,108,112,116,120,128])
                    yield dict(title=f'{name} {collection}',category=category,collection=collection,
                        description=description,tags=tags+[subject],duration=round(1920/bpm,5) if bank==2 else rng.randint(21,50),
                        seed=seed,subject=subject,theme=theme,name=name,colors=['#'+x for x in colors],
                        bpm=bpm,mode=mode,shape=shape,edition=edition,
                        count=rng.randrange(6,14),phase=round(rng.uniform(0,6.283),4),
                        form=(edition+shape*2+mode*3)%7,angle=rng.randrange(-75,76),
                        steps=[rng.randrange(8) for _ in range(16)],wave=[rng.randrange(4,97) for _ in range(16)])

