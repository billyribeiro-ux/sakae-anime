import random
acts="Twill Petal Axis Riff Overlap Carbon Pulp Lento Rally Spin Folia Helix Tonic Melt Fray Bold Alto Halftone Brick Giant Pilot Silk Topaz Mono Ink Oriel Zebra Wave Peach Oval Pulse Lark Tuba Signal Brio Melted Moss Halo Type Wisp Ember Bell Float Nova Coral Bend Wire Aura Siren Loom".split()
stages="Civic Club Mill Lantern Silo Cable Velvet Quay Plinth Pier Printer Annex Saloon Aula Terrace Attic Planet Orbit Fold Tower Salon Factory Brick Viaduct Tubes Arcade Glass Marina Comet Foil Frame Library Arch Quarry Cabaret Cube Metro Garage Hotel Suite Hotelier Studio Rail Circuit Station Depot Dunes Ferry Market Meadow".split()
plates="Ribbed sun|Echo chamber|Motif in flight|Spindle|Cut paper|Registration drift|Bloom|Frequency|Night train|Metronome|Elastic type|Aperture|Piano roll|Press run|Air mail|Stereo|Tidal pool|Fold test|Orbitals|Afterimage".split('|')
palettes=[
"160f15 f6eddb ff3e15 2950ff ffbf15","20111f ffede3 ff5161 8c69ed f8a4cf","111f27 eef4eb 1c6eef 20b6a2 bce54f","14212b f7efda e75124 236056 f9b94e","1d1736 f8f1ff 6d4af6 fd6e24 ffa8cc","051b27 fffcec 29aee9 db2f5f fdda46","1c1836 fbecec f45721 463cb1 73dbbc","311827 f7ecd0 c01f30 00716c ffbd08","1d1816 f6e6c8 874228 c76730 f2a631","16191b f3eee3 d81932 666862 c7c8bf","110e17 fffce9 ae9eff fb3975 c1ff4d","101934 ffeeca 3d60ee b62223 83cbf3"]
def projects():
 routes=set()
 for i in range(2500):
    seed=800001+i
    r=random.Random(seed)
    act=acts[i%50];stage=stages[i//50]
    colors=['#'+v for v in r.choice(palettes).split()]
    route=()
    while not route or route in routes:route=(i%20,*r.sample([j for j in range(20) if j!=i%20],4))
    routes.add(route)
    scenes=[dict(name=plates[k],seed=seed*10+j,seconds=r.randint(5,9),plate=k,n=r.randint(6,16),slant=r.uniform(-.33,.33),spin=r.choice([-1,1]),inverse=r.choice([0,1]),serif=r.randrange(3),frequency=r.uniform(.65,1.45),order=j+1)for j,k in enumerate(route)]
    yield dict(title=act+' at the '+stage,brief=f"{act} plays the {stage}. Five animated posters move from {plates[route[0]].lower()} to {plates[route[-1]].lower()}.",series=plates[route[0]],action="Shift ink",colors=colors,seed=seed,word=act.upper(),venue=stage.upper(),route=route,scenes=scenes,petals=r.randint(4,13),rhythm=r.sample(range(1,9),5))
