import random
motifs="Windmills Pearls Kites Keys Buttons Tiles Clovers Halos Suns Bells Crowns Tulips Pears Dice Lanterns Pinwheels Eyes Flakes Satellites Teapots".split()
inks=['121429 263061 f2ba3e f25848 f7edcf 3cb6ac','19342d 307062 f5ae4b df5345 fff6d2 9dd494','411528 8d3451 f18242 ffbbbc fde9be cb4b55','1a1923 3d3767 fbd44d 9f83fb fbf3db e55252','192444 295295 e87a40 85c9ee fdefcb f8ac28','222627 4b5153 f44527 96ad85 ece5d7 ffbd63','2e1810 693025 f6c240 78b5a1 f9e0ab c53c20','1d1643 49277a 52f4e1 e765bf f9f2eb 679eff','131827 3e4458 b2f54c fba378 eae2fc 82c8f8','1b363e 165658 f76031 b2b87e fff3c5 64c0cd']
towns='Adora Brindle Cairn Dahlia Ember Filigree Goldrush Halo Iris Jingle Kelp Lemon Mint Nimbus Onyx Pollen Quartz Rose Sorrel Terra Umber Verbena Wren Yarrow Zinnia'.split()
houses='Vault Attic Parlor Studio Market Cabinet Bazaar Arcade Exchange Circus'.split()
def projects():
 routes=set()
 for i in range(2500):
    seed=1200001+i
    r=random.Random(seed)
    hub=towns[i//100];place=houses[i//10%10]
    k=(i%10)*2+(i//10)%2
    route=()
    while not route or route in routes:route=(k,*r.sample([v for v in range(20) if v!=k],4))
    routes.add(route)
    modes=r.sample(range(10),5)
    count=r.choice([6,8,9])
    shots=[]
    for j,v in enumerate(route):
      size=count if j<2 else r.choice([9,10,12,15])
      shots.append(dict(name=motifs[v],piece=v,format=modes[j],seed=seed*10+j,seconds=10,total=size,odd=r.randrange(size),spin=r.choice([-1,1]),shape=r.randint(4,8),phase=r.uniform(0,6.28),palette=['#'+x for x in r.choice(inks).split()],paper=r.choice([True,False])))
    yield dict(title=f'{motifs[k]} of {hub} {place}',series='Find the odd one · '+motifs[k],brief=f'Search {hub} {place} for the unusual {motifs[k].lower()} and four more hidden variations. Tap the odd shape to pause and choose. Use W A S D and Enter on the canvas to play by keyboard.',seed=seed,colors=shots[0]['palette'],scenes=shots,route=route,action='Hint',modes=modes)
