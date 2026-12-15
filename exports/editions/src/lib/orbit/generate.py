from random import Random
names='''Alna Bel Orison Delta Eros Ferran Gale Halcyon Iris Jura Kepler Lys Minoa Noct Olan Pax Quilla Rhea Solace Torin Umbra Virga Wake Xara Ymir Zephyr Aster Brio Calypso Deneb Eridani Fray Gany Fenn Io Janus Koa Lumen Mir Naos Oberon Pyre Rime Skye Tern Ura Voss Wren Xyla Yara'''.split()
ships='''Archimedes Belfry Curiosity Driftwing Echo Faun Glasswing Haiku Illume Jacaranda Kingfisher Lantern Moth Nautilus Overture Peregrine Quartz Rook Silica Transit Urchin Vesper Wildfire Zeal Arbor Bluebird Callisto Dirge Etude Flint Galatea Harrier Indigo Juniper Kite Lagoon Metronome Nimbus Odyssey Pendulum Quill Rondo Sparrow Teal Undertow Vale Wavelength Xenon Yellowtail Zenith'''.split()
palettes="""0a091b 371a55 904267 f7926c ffd9a2 84fcff
040d23 1a4061 129ba3 5ce6db ffeca1 ff5a39
09081a 1e1451 4733b9 c286fc f9eeff ffc757
180713 530c22 c44529 ff9239 ffd879 b1eaf5
020611 112a52 33548d 918cc9 f2cbff ff6844
060a11 273340 a96a42 dbac71 ffebbd 8affee
0e0515 500849 b50e68 fe6184 fff3ae 6babff
010a0e 00383c 508a75 a9c676 faf7ba ff6751
130c1f 382750 705786 d99483 fff4ee 7fd0ff
070c13 162237 425760 829da9 fde0ac ff4735""".splitlines()
shots=['The Ring Plane','Gas Giant','Rendezvous','Inside the Belt','Solar Occultation','Two Satellites','Survey Dome','Ion Crossing','Past the Station','Polar Light','Dust Nursery','The Night Limb','Comet Return','In the Array','Lunar Traverse','Transit of Three']
styles=['Periapsis','Umbra','Cryosphere','Ring Dust','Radio Silence','Blue Shift','Gravity Well','Tailwind','Inclination','Binary']
def projects():
 for i in range(2500):
    seed=2000001+i
    r=Random(seed)
    ship,world=ships[i//50],names[i%50]
    count=r.choice([4,5,5,6])
    route=r.sample(range(len(shots)),count)
    palette=r.choice(palettes)
    scenes=[]
    for j,k in enumerate(route):
        scenes.append(dict(kind=k,name=shots[k],seed=seed*10+j,seconds=r.randint(6,10),angle=round(r.uniform(-.67,.67),4),lens=round(r.uniform(.74,1.32),4),side=r.choice([-1,1]),flight=r.randrange(6),light=r.randrange(5),terrain=r.randrange(5),height=r.randrange(5)))
    yield dict(title=ship+' at '+world,series='Deep Survey · '+styles[i%10],brief=f"Pilot {ship} through the {world} system, from {shots[route[0]].lower()} to {shots[route[-1]].lower()}. Ignite the drive to sweep past the foreground.",action="Engage drive",seed=seed,colors=['#'+x for x in palette.split()],bus=r.randrange(5),array=r.randint(2,6),inclination=round(r.uniform(-1,1),10),streams=r.randint(2,5),scenes=scenes)
