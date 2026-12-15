"""Illustrated dessert menus. Mobile 390×844 to 768×1024 to 1440×900.
100dvh, clamp type, hover and fine pointer guards, 44px controls, 0px overflow."""
from random import Random
fruits=[
 'Blood Orange cc3b1b ff9054 ffe2a3','Kiwi 677930 bed455 f5fdce','Strawberry b70b20 ff505b ffc3a2',
 'Plum 501947 b74a87 ffb074','Lemon d79601 ffd119 fffbd0','Pear 789f29 d0de6c fff7c5',
 'Cherry 750d29 de203b ffa4ac','Peach d65d3a ff967b ffe3a3','Pink Grapefruit e46540 ff8179 fff2c3',
 'Fig 521e44 af3464 ffa89d','Blueberry 23224e 555bb1 d6cbf3','Apricot eb7323 ffaf31 ffe9a5',
 'Lime 388b23 b1de45 feffc1','Apple c32920 ff6541 fff2ba','Raspberry b01e49 f33c70 ffc1cc',
 'Nectarine cb4032 ff9054 ffd282','Yuzu e5a122 ffd749 fffecc','Mirabelle e3781e f9c445 fff2a2',
 'Blackcurrant 392139 75427d c69ad6','Greengage 437c38 accf50 fff2b2'
]
shops=[
 'Café Sora|a sunlit café|135354 a7d3c2 f7eaca c54830',
 'Della Rosa|a rosewood counter|792939 e89b8f fbe2c0 1f5942',
 'Laguna|a seaside kitchen|203454 579dbc f8f1d9 ff9455',
 'Meringue|a bakery window|cb6833 fdd677 fff7e9 365047',
 'Clair de Lune|a moonlit dining room|201b34 5e557e d4bfca ffa876'
]
dishes='Shortcake|Torte|Opera Cake|Crepe Cake|Gateau|Macaron|Cream Bun|Sandwich Cookie|Choux Puff|Whoopie Pie|Tart|Galette|Iced Ring|Tea Biscuit|Danish|Parfait|Sundae|Granita|Ice Float|Milkshake|Cream Roll|Waffle|Pancakes|Pavlova|Eclair'.split('|')
stages='Freshly picked|On the branch|A basketful|The fruit stall|Cutting board|Slice ballet|Simmer|Preserve|A slow pour|Whipped clouds|The rolling pin|Stir in the fruit|Oven light|Pipe a rosette|A glaze falls|Icing sugar|Tea for two|The dessert cart|First serving|At the counter'.split('|')
def projects():
 seen=set()
 for i in range(2500):
    seed=900001+i
    r=Random(seed)
    q=i*1741%2500
    location=q//500
    fruit=q//25%20
    sweet=q%25
    shop,place,pal=shops[location].split('|')
    name,deep,hue,pale=fruits[fruit].rsplit(' ',3)
    dessert=dishes[sweet]
    menu=name+' '+dessert
    series=['Layer cakes','Filled pastries','Orchard tarts','Soda fountain','Afternoon tea'][sweet//5]
    while True:
        route=[r.choice([0,1,2,3,4,5]), r.choice([6,7,8,11]),r.choice([9,11,13]if 15<=sweet<=19 else [9,10,12,13]),r.choice([14,15,16,17]),r.choice([18,19])]
        if r.random()<.4:route.insert(1,r.choice([4,5,6,7,8,10,11]))
        if len(set(route))==len(route) and tuple(route) not in seen:break
    seen.add(tuple(route))
    tone=['#'+v for v in pal.split()]+['#'+v for v in (deep,hue,pale)]
    scenes=[dict(name=stages[k],seconds=r.randint(5,8),seed=seed*10+j,recipe=k,
             speed=round(r.uniform(.76,1.38),4),angle=round(r.uniform(-.24,.24),4),
             cloth=r.randint(0,7), n=r.randint(4,10),flip=r.choice([1,-1])) for j,k in enumerate(route)]
    yield dict(title=[f'{menu} at {shop}',f'{shop} · {menu}',f'{menu}, {shop}'][q%3],brief=f'In {place}, follow the {name.lower()} from “{stages[route[0]]}” to a {dessert.lower()} at {shop}.',series=series,action="Extra fruit",
         sweet=sweet,fruit=fruit,shop=location,seed=seed,colors=tone,scenes=scenes,
         layers=r.randint(3,7), pattern=r.choice([0,1,2,3,4]), crust=r.choice(['#7c3f21','#a55727','#c67934','#64362a']),garnish=r.randint(3,10),route=route)
