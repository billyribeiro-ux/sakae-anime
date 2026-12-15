"""Human movement across ten imaginary athletic meets."""
from random import Random

athletes="Amira Noel Aya Farid Noemi Manu Quentin Theo Leona Malika Vera Echo Sofia Mio Ren Maren Levi Marcine Nico Imani Azra Anton Eliot Davi Musa".split()
events="Sprint|Cadence|Fast break|Ribbon leap|Switchback|Aerial hoop|Long jump|Double under|Relay|Kickflip|Arabesque|Climb|Hurdles|Glide|Front crawl|Slalom".split("|")
genres="Track sprint|Track cycling|Basketball|Ribbon dance|Nordic skiing|Hoop dance|Field events|Jump rope|Relay race|Street skating|Contemporary ballet|Bouldering|Hurdle race|Ice skating|Freestyle swimming|Alpine skiing".split("|")
places="""Marble Bowl|1e2137 45517e 87cfc3 f4f2de f43928
Dune Circuit|361a2d b43327 f49a44 fff6d1 008882
Midnight Mile|100e2a 453b8c b983ef fffadf fc572f
Green Terrace|051e29 007e75 81c794 f5edc8 e73a2f
Pine Crest|0b1844 15469e 7ea9f1 fff3de e85d0c
Solstice Park|331847 873587 f05b6f fff2cc e6fd37
Firelight Cup|210f13 9d1c25 f52e12 ffe4b6 4e93fa
North Pier|1c1532 076baf 0bb2c8 fff9e7 fc5234
Iron Flats|191827 47414e 988a86 f5e9dd fdb003
Cloud Finals|251537 403dc4 b190e5 fff0d9 f7365d""".splitlines()
def projects():
    seen=set()
    for j in range(2500):
        seed=1000001+j
        rng=Random(seed)
        k=j*1283%2500
        who,venue,division=k//100,k//10%10,k%10
        name=athletes[who]
        site,colors=places[venue].split('|')
        count=rng.randrange(4,7)
        while True:
            order=(division,*rng.sample([a for a in range(16) if a!=division],count-1))
            if order not in seen:break
        seen.add(order)
        sets=rng.sample(range(17),count)
        shots=[]
        for i,sport in enumerate(order):
            shots.append(dict(name=events[sport],seed=seed*10+i,seconds=rng.randint(6,9),
                sport=sport,ground=sets[i],side=rng.choice([-1,1]),lens=rng.uniform(.78,1.14),
                tempo=rng.randrange(3,8),angle=rng.uniform(-.15,.15),phase=rng.random(),jersey=rng.randrange(4),style=rng.randrange(6)))
        title=[f"{name} · {events[division]} at {site}",f"{site} / {name} in {events[division]}",f"{events[division]} with {name} · {site}"][(who+venue)%3]
        yield dict(seed=seed,title=title,series=genres[division],colors=['#'+s for s in colors.split()],scenes=shots,
              action='Trace motion',meet=venue,athlete=who,route=order,hair=who%5,
              tone=who//5,outfit=rng.randrange(5),fringe=rng.uniform(.71,1.28),
              brief=f"At {site}, {name} moves from {genres[division].lower()} to {genres[order[-1]].lower()}. Trace earlier poses to see how the body carries momentum.")
