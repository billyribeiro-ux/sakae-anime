import random
where='Alder Archer Aspen Atlas Beech Birch Brook Canal Cape Carmine Cedar Chapel Citrine Copper Delta Domino East Elm Finch Foxtail Garnet Grove Hazel Indigo Iris Jet Laurel Linden Lumen Lyric Maple Marble Mercury Mist Moss Night North Oak Opal Orchid Pearl Pine Rose Salt Snow Tide Umber Velvet Willow Zinc'.split()
forms='Adagio Afterglow Air Allemande Anthem Aria Aubade Ballad Barcarolle Bolero Canon Cantata Caprice Chaconne Chorale Coda Concerto Dance Divertimento Duet Elegy Etude Fantasy Finale Fugue Hymn Impromptu Interlude Lament Lullaby Madrigal March Minuet Nocturne Overture Partita Passacaglia Prelude Quartet Refrain Rhapsody Romance Rondo Scherzo Serenade Sonata Suite Toccata Variations Waltz'.split()
subjects='Resonance|Glass chimes|Ribbon strings|Graphite keys|Cathedral pipes|Echo shells|Constellation|Pulse chamber|Stained glass|Tempo bridge|Sunlit brass|Tuning forks|Light organ|Ink bloom|Paper harmonics|Music box|Silver rain|Floating choir|Vibrating reed|Chladni sand'.split('|')
lights=['0d0c1c 262544 f8a36f f25b59 fff4cc 55e4d9','041726 123255 75eddd 5486ff f3f8de ffa754','150819 45153e ff776e f566cb fbecc6 ffc250','161624 35305d 94aeff fc8345 e8e3d5 6cb2b3','0c1b1f 205948 c4eb8e 12b890 f5e6be e4973e','251320 622432 cd9166 c9524a fef0ce d292a0','090d27 232950 90e3fb 9556ff fdfbfa ff867b','191919 363433 e35931 82817d e7dac1 d6b193','06111a 0b444f 86d7e4 f5d159 e1e6da f1693b','240f14 531d29 ff9253 c04e60 fcebda ffb496']
scales=[[0,2,4,7,9],[0,3,5,7,10],[0,2,5,7,9],[0,2,4,6,9],[0,1,5,7,10],[0,3,5,8,10],[0,2,5,7,11]]
def projects():
 routes=set()
 for i in range(2500):
    seed=1600001+i;r=random.Random(seed)
    town=where[i//50];form=forms[i%50]
    colors=['#'+x for x in r.choice(lights).split()]
    root=r.randrange(48,60)
    scale=r.choice(scales)
    phrase=[0]
    for j in range(7):phrase.append((phrase[-1]+r.choice([-1,0,1,1,2]))%8)
    phrase[4]=r.choice([0,2,3,5])
    route=()
    while not route or route in routes:route=(i%20,*r.sample([j for j in range(20) if j!=i%20],4))
    routes.add(route)
    span=r.choice([6,7,8,9,10])
    scenes=[]
    for j,k in enumerate(route):
      mode=phrase[:] if j in (0,4) else r.choice([phrase[::-1],phrase[4:]+phrase[:4],[(v+2)%9 for v in phrase]])
      notes=mode+mode[:4]+[r.randrange(2,7),r.randrange(2,6),r.choice([2,4]),0]
      midi=[root+scale[z%5]+12*(z//5)for z in notes]
      scenes.append(dict(name=subjects[k],seed=seed*10+j,seconds=span,panel=k,notes=midi,accent=r.randrange(3),sign=r.choice([-1,1]),grains=r.randrange(7,15),phase=r.random()*6.28,portrait=r.randrange(3),tint=['#'+x for x in (r.choice(lights).split())] if 0<j<4 else colors))
    yield dict(title=f'{town} Hall · {form}',series=subjects[route[0]],seed=seed,colors=colors,root=root,phrase=phrase,route=route,scale=scale,scenes=scenes,action='Sound',brief=f'An original {form.lower()} in five movements at {town} Hall. Follow the melody from {subjects[route[0]].lower()} to {subjects[route[-1]].lower()}. Select Sound during playback to hear the score.')
