"""Original capsule shows in ten fictional salons."""
from random import Random

labels="Cendre Epure Anis Opaline Fugue Noctua Valenne Liseron Paloma Salvia Dorelle Torsade Velluto Azzura Bohème Violon Jacinthe Aureole Envol Dalia Freesia Luce Mistral Solaire Patine".split()
stages="""Gallery|262128 453d43 c39272 e6d4bb faf4ed a92c28
Basin|101831 384874 a68070 8ebeca fff5d8 e38b4d
Conservatory|092425 114648 cd8854 b5c0ab f9eacc b61d51
Orchard|401a2b 80544d cf824a e6a185 f6e9d3 712731
Boulevard|140f11 402335 b9713d d7a8a3 f9e9de e14f42
Villa|1b1c22 535459 c4a678 b7c2cf f8fafa 1d3faa
Rotunda|2e1624 713334 c18863 e49c99 fdebd6 ff703d
Opera|120b18 282331 e68938 b0a0c8 fbe9cc 8a338e
Promenade|092629 0d545e a18447 56c7bb ebf3de f18542
Atrium|252116 45220f b15f30 f2ba5f fbedd2 455e43""".splitlines()
lines="Opera cape|Tuxedo|Tulip skirt|Trench coat|Palazzo|Column dress|Swing coat|Plissé|Riding suit|Ball gown".split('|')
pieces="First light|Clasp bag|Equestrian boot|Fan earrings|Pocket square|Sun glasses|Salon portrait|Atomizer|Silk bow|High heel|Atelier rail|Pearl strand|Hat box|Cuff watch|Signet|Hand fan|Second look|Curtain call".split('|')
actions="Gold leaf|Silver leaf|Pearl finish|Gilt edges".split('|')
def projects():
    routes=set()
    for j in range(2500):
        seed=1400001+j
        r=Random(seed)
        k=(j*1613)%2500
        house,salon,cut=k//100,k//10%10,k%10
        label=labels[house]
        room,pal=stages[salon].split('|')
        n=r.choice([4,5,5,6])
        tries=0
        while True:
            tries+=1
            if tries>8:n=5
            inner=r.sample(range(1,16),n-2)
            start=r.choice([0,0,0,6,10,13,12,5,1,2,7,15])
            if start in inner:continue
            if n==6 and 0==start:inner[2]=16
            if start!=0:inner[r.randrange(n-2)]=0
            route=(start,*inner,17)
            if route not in routes:break
        routes.add(route)
        scenes=[]
        for i,shot in enumerate(route):
            scenes.append(dict(name=pieces[shot],seed=seed*10+i,seconds=r.randint(6,10),shot=shot,
                 cutIndex=cut if shot!=16 else (cut+3+house%4)%10,turn=r.choice([-1,1]),
                 shade=r.randrange(4),accent=r.randrange(6),tempo=r.uniform(.79,1.44),
                 phase=r.uniform(0,6.28),stage=r.randrange(14)))
        title=[f"{label} · {lines[cut]} at the {room}",f"{lines[cut]} by {label} / {room}",f"{room} · {label} in {lines[cut]}",f"{label} at the {room} · {lines[cut]}"][(house+cut+salon)%4]
        yield dict(title=title,series=lines[cut],brief=f"{label} presents the {lines[cut].lower()} at the {room}. Follow the details from {pieces[route[0]].lower()} through {pieces[route[-2]].lower()}.",
             seed=seed,colors=['#'+s for s in pal.split()],action=r.choice(actions),scenes=scenes,
             salon=salon,label=label,route=route,model=house%5,print=house//5,hair=r.randrange(6),
             tint=r.randrange(6),hem=r.uniform(.89,1.03),flare=r.uniform(.83,1.14),pearl=r.randrange(4),idiom=cut)
