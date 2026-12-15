from pathlib import Path
import random,json
collections=[
('Thrown porcelain','Amphora Vessel Chalice Carafe Ewer Bowl Urn Pitcher Vase Flask','Trace the wheel marks on a changing ceramic silhouette.'),
('Pleat studies','Fan Veil Ruffle Pleat Rosette Ruff Skirt Parasol Ridge Fold','Turn a folded shell to catch the light on each ridge.'),
('Lapidary','Crystal Facet Spinel Opal Ruby Shard Quartz Diamond Zircon Geode','Inspect the many faces of a cut stone.'),
('Suture','Knot Cord Circuit Braid Splice Link Orbit Lasso Thread Sling','Follow a polished tube through its own shadow.'),
('Spore prints','Pollen Lichen Bloom Spore Seed Moss Hypha Germ Frond Capsule','Orbit a seed head as its hairs come into flower.'),
('Orreries','Satellite Zenith Equinox Meridian Eclipse Phase Solstice Transit Apsis Moon','Tilt the clockwork orbits and compare their periods.'),
('Resonance','Chime Lever String Pendulum Bell Hammer Clapper Mallet Tine Reed','Rotate the rack of pendulums to see their phases slip.'),
('Cantilever','Stack Spire Pagoda Tower Atrium Rampart Lantern Fort Ramp Mast','Open the floors of a twisting architectural model.'),
('Free fall','Vault Domino Quarry Cascade Catch Spill Tumble Drift Heap Landslide','Scrub a recorded rigid body fall from another angle.'),
('Cast letters','Poem Canto Phrase Echo Verse Lyric Motto Sign Script Voice','Rotate the curved type through a web of fine lines.'),
('Ridge survey','Sierra Caldera Peak Ridge Ravine Valley Dune Pass Bluff Summit','Fly low across an imaginary relief map.'),
('Night blocks','Arcade District Junction Crossroads District Pier Arcade Loop Quay Plaza','Travel between the towers of a city after dusk.'),
('Grove','Orchard Copse Forest Garden Clearing Grove Thicket Wood Glade Meadow','Steer a low flight between stands of miniature trees.'),
('Vanishing point','Portal Arcade Hall Lobby Cloister Gallery Annex Tunnel Pavilion Court','Follow the changing apertures of a colonnade.'),
('Raceway','Track Conduit Tube Helix Highway Crossing Flight Relay Slipstream Runway','Move through a winding series of illuminated hoops.'),
('Flock','Swallow Swift Tern Gull Heron Finch Marten Crane Hawk Kite','Study a flock of jointed paper birds in flight.'),
('Nocturne','Moth Silkworm Monarch Skipper Bluewing Butterfly Copperwing Comet Glasswing Lacewing','Explore the wings of an articulated paper moth.'),
('Pond','Carp Perch Koi Trout Salmon Darter Smelt Minnow Bass Tetra','Circle a school of folded paper fish.'),
('Belfry','Bat Pipistrelle Flyingfox Nightjar Vespertine Shade Dusk Phantom Silhouette Noctule','Turn a colony of winged silhouettes against the light.'),
('Open water','Ray Skate Manta Eagle Devilfish Stingray Glider Butterflyfish Kitefin Ribbon','Watch articulated ocean gliders bank through the water.'),
('Dust lanes','Nebula Whirlpool Cluster Pinwheel Cloud Galaxy Nova Halo Vortex Starburst','Tilt a rotating galaxy of individual stars.'),
('Phyllotaxis','Pinecone Husk Spike Sprout Rush Pod Plume Scale Cactus Cone','Turn the spiral core of a sculpted seed.'),
('Light writing','Gesture Stroke Sweep Ink Trace Spark Loop Glow Wake Vibration','Unwind a light painting drawn in space.'),
('One surface','Band Coil Twist Tape Belt Ribbon Strip Möbius Wave Scroll','Inspect a continuous ribbon with a changing twist.'),
('Reed organ','Organ Choir Flute Octave Beat Pulse Chord Chorus Canon Aria','Look down the shifting ranks of an instrument.')]
adjectives='Alpine Amber Ancient April Ashen Autumn Azure Baltic Black Blue Broken Bronze Burnt Celestial Central Chalk Cloud Copper Coral Crimson Crystal Dawn Delft Desert Distant Double Eastern Electric Ember Evening Faint Falling Far Fern First Floating Fog Frozen Glass Golden Green Hidden High Hollow Honey Indigo Inner Iron Ivory Jade June Last Late Leaf Light Lime Little Long Lost Lunar Marble Marine Midnight Mint Mirror Mist Moss Night North Ochre Olive Opal Orange Outer Pacific Pale Pearl Pink Polar Quiet Red River Rose Royal Rust Sage Salt Sand Scarlet Sea Shadow Silver Small Snow Soft Solar South Spring Still Summer Sunlit Thin Third Tidal Twin Violet Warm West White Wild Winter Yellow'.split()
palettes=[
'101219 f8f2de ec5d30 fbb745 8187aa 795241','142332 f6e2bf fe9975 65b4d6 404a5f f2d392','072c30 fceec8 e1a166 b5ddb0 287471 ff726e','20141a feeaca b24446 eca9ad 7e4c5e df9755',
'f4eee1 242023 2453b3 ee713c 8d9eaf fab857','f1e8da 1b2220 9d3431 1d6967 d5a470 483f4d','faf7ee 121c31 312a78 5071d7 87caca f0504c','dfe8d5 26382a a26938 568b64 febe74 cd5445',
'fc583a 201719 fefcd8 3f3244 923738 fbb285','ffde30 191d27 2851e5 f8f3e4 21336f f27a2c','152acf f4f2e4 ffc429 adc8ee 7875d7 fa754c','d6ff46 232820 2e5b3b f2482e 92ae31 ffeedd',
'2b1231 fce3da eb749e 96bcff b13b67 fcd488','040711 f8e8ff 47c1f9 ff6acd 5550bd f2ba54','150c28 fff2da ca62e9 f99555 543584 fdc2aa','422223 f0e2bd deaa5a f5704d 8e5d4a 84a692',
'eeeeee 111111 444444 888888 bcbcbc 151515','111111 eeeeee 888888 cccccc 555555 f5f5f5','bfdbdb 132f49 f47858 fbebae 366789 708690','efbec8 421728 872445 f49265 713146 f8f2e6',
'112019 e6eac8 80c376 e58148 3c774c f7d77e','6a1822 fff0de f39050 e6ba7b aa565e ddddd8','ede0c7 2b342c 195252 dd5937 728076 b69057','371659 f6ecfb a795fa fbd571 764ab7 f280ae',
'ffae62 3e2326 9e343f 914e22 fdeaaf 548996']
works=[]
titles=set()
for j in range(100):
 for k,(name,nouns,description) in enumerate(collections):
    rng=random.Random(47843*j+923*k)
    while True:
        title=rng.choice(adjectives)+' '+rng.choice(nouns.split())
        if title not in titles:break
    titles.add(title)
    tags=['three','WebGL2','gl-matrix']
    if k in (0,1,2,3,4,23):tags+=['three-mesh-bvh','Raycaster']
    if k==8:tags+=['cannon-es','Rigid bodies']
    if k==9:tags+=['troika-three-text','SDF lettering']
    if 10<=k<=14:tags+=['Camera flight','Fog']
    if k in (10,11,12):tags+=['simplex-noise']
    if 15<=k<=19:tags+=['glTF','GLTFLoader','AnimationMixer','Articulation']
    if k in (20,22,14):tags+=['postprocessing','BloomEffect','VignetteEffect']
    if k in (4,7,10,11,12,20,21,24):tags+=['InstancedMesh']
    if k in (0,1,2,3,5,6,8,9,13,21,23,24):tags+=['MeshPhysicalMaterial']
    if k in (0,1,2,3,5,6,7,8,9,21,23,24) and j%4==0:tags+=['PMREMGenerator']
    if k==20 and j%2==0:tags+=['WebGPU optional']
    if k in (14,20,22):palette=[0,1,2,3,10,12,13,14,15,17,20,21,23][j%13]
    else:palette=(j*17+k*7)%25
    works.append(dict(title=title,collection=name,description=description+' Scroll to explore.',tags=tags,
      k=k,seed=rng.randint(1,9999999),family=j%10,layout=(k+j//10)%4,
      colors=['#'+s for s in palettes[palette].split()],form=[round(rng.random(),4) for _ in range(12)],
      rhythm=rng.sample(range(1,12),5),tempo=round(rng.uniform(.65,1.65),3),angle=round(rng.uniform(-.8,.8),3)))
assert len(titles)==2500
Path(__file__).with_name('works.json').write_text(json.dumps(works,separators=(',',':'),ensure_ascii=False))
