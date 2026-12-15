from pathlib import Path
import base64,json,random,re,shutil
here=Path(__file__).resolve().parent
root=here.parents[2]
assets=root/'static/lab'
assets.mkdir(parents=True,exist_ok=True)
plates=[]
for n in [405,406,407,408,409,410,411,412,413,415,416,417,420,421,425,401,402,403,404,1466,1467,1468,1469,1470,1471]:
 key='SFT-'+('09' if n>1000 else '03')+'-O'+str(n)
 path=next((root.parent/'beyond-reality/site').glob('*/scenes/'+key+'/plate.ts'))
 m=json.loads((path.parent/'meta.json').read_text())['media']
 kind,data=re.search('data:(.*?);base64,([A-Za-z0-9+/=]+)',path.read_text()).groups()
 ext={'image/jpeg':'jpg','video/webm':'webm','image/webp':'webp','image/png':'png'}[kind]
 file=str(n)+'.'+ext
 (assets/file).write_bytes(base64.b64decode(data))
 plates.append(dict(src='/lab/'+file,artist=m.get('credit','Sakae Anime'),credit=m.get('source',key),art=m.get('title',m.get('attribution','Procedural video'))))
shutil.copy(assets/'405.jpg',here/'wave.jpg')
collections=[
('Skin of salt','Gray–Scott reaction-diffusion','Spread two competing pigments through a living membrane.'),
('Night garden','Conway’s Game of Life','Wake dormant cells in a cellular garden.'),
('Ceramic switch','Truchet tiling','Rotate a field of interlocking porcelain tracks.'),
('Mercury lake','Metaballs','Fold liquid contours into a common pool.'),
('Tidal clock','Ocean waves','Push the horizon through a tide of fine wave crests.'),
('Fault line','Wireframe terrain flyover','Fly along a shifting mountain pass.'),
('Fugitive type','ASCII','Reassemble a character map from light.'),
('Snow globe','Particle morph','Gather a swarm into a typographic silhouette.'),
('Constellation','Sprite choreography','Stir the lights into a spiral.'),
('Listening room','Audio spectrum','Turn on the sound to play a chord through the drawing.'),
('Contact sheet','Film burn','Sweep an exposure leak over the negative.'),
('Under glass','Wave distortion','Bend the print through rippled glass.'),
('Shifting focus','Tilt-shift','Slide a shallow band of focus across the frame.'),
('Afterimage','Pixel sort','Sort bright streaks along the scan lines.'),
('Broken signal','Glitch','Slip the color channels out of alignment.'),
('Field notes','Depth displacement parallax','Pull different luminance layers apart.'),
('Mosaic room','Random blocks reveal','Peel back tiles in a scattered sequence.'),
('Two exposures','Checkerboard reveal','Trade one exposure for the next.'),
('Mirror chamber','Kaleidoscope','Turn a cut-glass prism over a moving image.'),
('Grain elevator','Pixelate to sharp','Bring the image into focus one grain at a time.'),
('Paper cinema','Book flip','Fold the current page away to reveal the next plate.'),
('Optical index','Inner parallax','Slide the print behind a moving aperture.'),
('Light table','Cursor trail','Draw an image trail by moving across the glass.'),
('Oblique type','Velocity skew','Pull the lettering sideways with a quick scroll.'),
('Ribbon study','Color split','Recombine out-of-register type through a light sweep.')]
adjs='Silent Heavy Minor Blue Pale Sonic Bitter Last True Night Winter Cedar Hidden Quiet First Gold North Black Narrow Broken River Warm New Dark Soft'.split()
nouns='Orbit Motor Field River Noon Mirror Index Rain Thread Air Atlas Ghost Shift Dream Stone Current Choir Room Lake Glass Paper Snow Tape Shell Shadow Signal Wave Light Film Reed Draft Road Engine Sky Branch Tide Line Cloud Wheel Storm Lightbox Stormfront Peak Moon Frame Torch Sound Horizon Bloom Dust Sea Fire Bloomfield Beam Garden Trace Relay Mark Parcel Prism Prismata Distance Fold Cape Gate Isle Lakebed Echo Bell Screen Lakefront Ripple Monsoon Clock Vale Hill Delta Phase Inlet Flare Matter Void Depth Dustfall Pressure Fountain Glow Islewood Drift Port Needle Spring Salt Jetty Harbor Clay Train Flame Jet Roof'.split()
assert len(nouns)==100,len(nouns)
palettes=['142322 f6f1dd ec5a22 55bead e9b943','efe7cf 1e1913 db3d27 044871 c4a777','16101f ffdaea f951ac 8872fa f36b21','0027ae f4efde d6ff38 ff6536 83b7ff','d73812 fff0bd 221727 ffa600 97aef6','101011 fafafa bdbdbd 707070 383838','f6f4e8 15140e 827c72 444239 bdbbb6','100f0e fbe6b4 c08a47 775d54 836654','dcf777 051b23 b66227 1069ba 37aea1','4725a7 ffc576 f597b2 00f1cf f94b13','002e43 e3fffb 49cbc6 ff493b c19670','f5bacc 210f24 e3431d 8474df 5e8a6b','151820 c5dcf1 fcd182 4983ba 55856a','026147 fff6cd fcd545 b3d9a5 5ec2db','fcbb18 221f3c f9efbc f96635 32678b','26231d f4eee1 98a37c ee968d 447653']
works=[]
for j in range(100):
 for k,(name,tech,hint) in enumerate(collections):
    r=random.Random(191873+k*100+j)
    a=j%25;b=(k+25*(j//25)+a*31)%100
    title=adjs[a]+' '+nouns[b]
    tags=[tech]
    if k in (0,4,5):tags+=['simplex-noise']
    if k==4:tags+=['howler']
    if k==5:tags+=['maplibre-gl','@deck.gl/core','layercake']
    if k==18:tags+=['three','VideoTexture']
    if k==8:tags+=['pixi.js']
    if k==9:tags+=['Web Audio','Tone.js','AudioWorklet']
    if k==11:tags+=['curtainsjs','GLSL']
    if k==22:tags+=['Image trail']
    if k==24:tags+=['Light sweep','GSAP TextPlugin']
    i=(j%15 if k in [10,11,12,13,15,20,21,22] else 15+j%10)
    if k>=10 and k<=22:tags+=['Video' if i>=15 else 'Image']
    if k==21:tags+=['@sveltejs/enhanced-img']
    if k==23:tags+=['ScrollTimeline']
    if k==20:tags+=['3D rotation']
    shape=[dict(x=round(r.uniform(.12,.88),4),y=round(r.uniform(.08,.92),4),speed=round(r.uniform(.22,1.45),4),size=round(r.uniform(.03,.22),4),arc=round(r.random()*6.28,3)) for _ in range(r.randint(4,15))]
    works.append(dict(title=title,collection=name,tags=tags,description=hint+' Scroll or drag to explore.',mode=k,subject=nouns[b],seed=r.randrange(9999999),actors=shape,colors=['#'+s for s in palettes[(j+3*k)%len(palettes)].split()],layout=(j//4+k)%9,scale=round(r.uniform(.62,1.44),4),density=r.randint(5,18),pitch=r.randint(0,11),phase=round(r.random()*6.28,3),**(dict(media=plates[i],alternate=plates[(i+1+j//15)%15])if 10<=k<=22 else {})))
assert len(set(w['title']for w in works))==2500
(here/'works.json').write_text(json.dumps(works,separators=(',',':')))

