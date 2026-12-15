from pathlib import Path
from random import Random
import json,math
places="""Alta Otaru Truro Genoa Valletta Lofoten Hida Selby Ondo Kemi Porto Arles Como Narva Sion Bern Hythe Ashby Lyon Taos
Kyoto Venice Dakar Salta Dakarra Hebden Perth Parma Malmö Nara Zagreb Modena Malmöe Bergen Helsinki Odessa Warsaw Kauai Ypres Rotterdam
Capri Vienna Erice Tallinn Split Auburn Lisbon Lucerne Unzen Osaka Verona Galway Baku Sumba Berlin Delhi Milan Geneva Nantes Seoul
Moray Varna Lima Albion Halifax Tokai Uji Granada Kyotoña Munich Cairo Cali Dundee Penang Gap Sapporo Paros Denali Kobe Utrecht
Corfu Juno Espera Serra Cork Siberia Vila Faro Kotor Kiel Bruges Dijon Bilbao Vicenza Calais Ebro York Prague Leith Faroes""".split()
places[places.index("Malmöe")]="Essen"
places[places.index("Kyotoña")]="Riga"
places[places.index("Dakarra")]="Busan"
assert len(set(places))==100
data=[
('Signal atlas','Elevation','m','Ridge','Ridge lines'),
('River study','Discharge','m³/s','Reach','Streamgraph'),
('Wind rose','Velocity','km/h','Station','Radial bars'),
('City census','Occupancy','%','Ward','Isometric'),
('Sound index','Volume','dB','Channel','Waveform'),
('Energy desk','Power','MW','Plant','Candlesticks'),
('Line watch','Throughput','t/h','Line','Volume bars'),
('Harbor time','Depth','m','Dock','Area series'),
('Clean air','Particles','µg/m³','Block','Baseline'),
('Wave guide','Period','s','Buoy','Line series'),
('Freight yard','Cargo','kg','Lot','Manifest'),
('Edit suite','Runtime','s','Cut','Review'),
('Print room','Copies','pcs','Run','Production'),
('Light booth','Brightness','lx','Lamp','Stage plan'),
('Booking office','Guests','pax','Show','Seats'),
('Leaf archive','Frond','mm','Folio','Herbarium'),
('Mineral vault','Beryl','mm','Sample','Crystal'),
('Wing study','Moth','mm','Slide','Lepidoptera'),
('Ocean drawers','Shell','mm','Drawer','Spiral shell'),
('Petal archive','Bloom','mm','Plate','Botanical'),
('High passes','Summit','m','Post','Woodcut'),
('City lights','Tower','m','Stop','Night skyline'),
('Blue channels','Wave','m','Cape','Ocean print'),
('Air mail','Flight','km','Port','Balloon'),
('Orbit line','Solar','km','Base','Space age')]
# Paper, ink, accent, secondary, tertiary
pal=[
'141418 fff2dd ff6137 697184 f1cf8c','ff5523 181515 fff0d6 c7340b e1cc33','f8f5ec 251d19 9f3413 f7a823 9aa788','ffde14 121110 7239da e94331 398ceb','e3ecf5 061427 2456ee 8293ae f96b54','23211c f6edd2 dca452 b76435 897f63','f4ebd9 261d1b bd2b12 5b8686 c38a47','152f1c f4f9ce cafa31 59904d ed8d47','001f34 b6ecff 3fd0f2 467df9 ffd697','4b10af fdfbff ffa7f0 fe5320 56dfc5',
'401815 ffdfba ff9974 e1492b 8da89e','fafaf5 101010 d82f0f c4bbb3 2628bf','ede2d6 241525 913449 dc9072 6b8e70','dbfe25 201c2a 663af2 d84a24 61ae2e','171e28 dddff5 949eff 62798a f7c06f','cbc7be 1c1c19 67420e 8d836f f7bc31','282424 f2eae6 ff9577 a9685f 4e867a','ebf2d5 173421 14784a 85a462 eca22f','20222b f5fbff 86defe 3bbda4 ef723c','f7c9ed 331343 8b1296 f0503e 7590fd']
works=[]
names='Elm Pine Bain Elmira Rook Trill Umber Dune Mill Ivy Quill Finch Juniper Rose Brook Foil Reed Pinewood Clover Gale Tide Violet Peak Tidepool Hollow Bay Ash Jade Snow Drift North Pearl Aspen Dusk Clay'.split()
for n in range(100):
 for mode,(collection,label,unit,item,kind) in enumerate(data):
    rng=Random(922*n+mode+31)
    family=mode//5
    home=places[(n*31+mode*3)%100]
    world=(n+mode*3)%10
    style=world+10*rng.randrange(2)
    layout=(n//10+mode)%5
    desc=['Switch the view and select a series to inspect its readings.','Choose a time window and inspect the daily series.','Drag rows or use the arrows to set priority, then approve the selection.','Inspect the specimen, name the accession and seal its record.','Flip a travel card, fan out the set or reorder the itinerary.'][family]
    tags=[['bits-ui','runed','d3-shape','d3-scale'],['lightweight-charts','bits-ui','runed','d3-shape','d3-scale'],['Keyboard grid','Sortable drag','Bulk edit','canvas-confetti'],['valibot','lottie-web','Procedural drawing','canvas-confetti'],['Card flip','Fan of cards','3D transform','waapi-easing']][family]+['phosphor-svelte','@iconify/svelte',kind]
    count=[9,1,7,1,5][family]
    entries=[]
    titles=rng.sample(names,count)
    for j in range(count):
      length=120 if family==1 else 64
      off=rng.random()*6
      amp=rng.uniform(.2,.75)
      hz=rng.uniform(.07,.31)
      line=[]
      for x in range(length):
        z=.53+amp*.4*math.sin(hz*x+off)+.14*math.cos(x*.4+off*j)+.12*math.sin(.04*x+off)+rng.uniform(-.05,.05)
        line.append(round(max(.02,min(.98,z)),4))
      capacity=rng.choice([150,240,320,480,600,810,960])
      entries.append(dict(name=titles[j],position=j,cap=capacity,y=line))
    works.append(dict(title=home+' '+label,place=home,collection=collection,description=desc,tags=tags,series=entries,mode=mode,layout=layout,worldIndex=world,pal=['#'+c for c in pal[style].split()],metric=label,unit=unit,item=item,seed=rng.getrandbits(30),code=home[:3].upper()+' / '+str(rng.randrange(101,999))))
assert len(set(w['title']for w in works))==2500
Path(__file__).with_name('works.json').write_text(json.dumps(works,separators=(',',':'),ensure_ascii=False))

