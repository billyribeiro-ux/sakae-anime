from random import Random
harbors='Alder Amber Avon Bluff Brea Bute Calder Canna Capri Clove Cove Della Elm Faro Finch Firth Flint Garda Glass Haven Helio Ibis Ithaca Jade Jura Lark Luca Maine Malta Mare Moss Narra Noto Orkney Oriel Pearl Pira Portree Reed Riva Selby Siena Skiff Sol Stora Tamara Toba Tyne Umber Wick'.split()
boats='''Ariel Bluebell Coronet Dagger Eastwind Fable Gemini Hesper Island Jetty Kestrel Leda Mistral Northstar Oriole Petrel Quest Redwing Skylark Token Ulysses Vega Whim Azalea Breaker Ceres Daystar Exile Fig Gretel Hazel Infinity Juno Kelp Lido Magnolia Nereid Osprey Piper Rhythm Sorrel Thistle Unity Vixen Wallflower Xenia Yew Zinnia Belle Carousel'''.split()
palettes="""111b31 1b5372 248bac 97d8d8 fff2d9 e94128 f5b23a
122d33 126463 39a68a 9bdabc fff7df fd6529 fcce55
282342 3f4e88 9775a7 f89b80 fff3cd ed3b4c ffca5f
0b2846 1a5b9b 388bcd 95cae3 fff8de f24332 f7ca20
142023 29343d 647989 a6b7c2 ffefc5 f6601c e6b456
251836 423455 95506e db7880 ffd59d f02331 ffac29
031c3c 15487f 2870a0 6a99ad c8e2e1 ff6b38 fcca48
23363c 4b635d 6a9489 b6c6ac f8ebc7 d5392c f99c45
182954 354888 5379ae afc6e2 fffddf e54274 f3aa35
101936 19415e 207092 70c4c6 faf2d4 ef4135 ffd352""".splitlines()
views=['Off the Breakwater','The Fleet','Leading Tack','Turning Buoy','Past the Beacon','Crosswind','Under the Bridge','From the Pier','The Inlet','By the Headland','In the Marina','Evening Run','Under Canvas','Spray Line','Harbour Lights','From Above']
seas=['Channel','Sound','Estuary','Coast','Island','Bay','Cape','Lagoon','Shoal','Strait']
def projects():
 for i in range(2500):
    seed=2400001+i
    r=Random(seed)
    a,b=harbors[i%50],boats[i//50]
    n=r.choice([4,5,5,6])
    route=r.sample(range(len(views)),n)
    scenes=[dict(name=views[k],kind=k,seed=seed*10+j,seconds=r.randint(6,9),scale=round(r.uniform(.75,1.24),4),sun=r.randint(14,86),wind=r.choice([-1,1]),weather=r.randrange(5),camera=r.randrange(5),depth=round(r.uniform(.29,.64),4),shore=r.randrange(6))for j,k in enumerate(route)]
    yield dict(title=b+' · '+a+' '+seas[i//5%10],seed=seed,action='Set spinnaker',series='Sea Trials · '+seas[i//5%10],brief=f"Take {b} through the {a} regatta. Open with “{views[route[0]]}” and round the course to “{views[route[-1]]}”.",scenes=scenes,colors=['#'+v for v in r.choice(palettes).split()],fleet=r.randrange(3,10),rig=r.randrange(5),pattern=r.randrange(7),hull=r.randrange(5),swell=round(r.uniform(.45,1.3),10))
