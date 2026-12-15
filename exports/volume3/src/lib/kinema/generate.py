# Mobile-first 390×844 → 768×1024 → 1440×900. 100dvh, clamp typography,
# @media (hover: hover) and (pointer: fine), 44px targets, zero overflow.
from pathlib import Path
import json, random
subjects=[
('Ribbon migration','Oarfish','An iridescent fish changes from a coasting glide to a deep lateral stroke.'),
('Sea forest','Kelp','Fronds on a reef bend into a passing current.'),
('Festival silks','Pennant','A raft of striped streamers catches a crosswind.'),
('Tentacle ballet','Medusa','Watch the soft limbs of a medusa open under its glass bell.'),
('Vane study','Plume','Long spines flex beneath feathered vanes.'),
('Drawing engines','Scribe','The wrist of a brass plotting arm follows a mathematical rosette.'),
('Duet for mobile','Acrobat','A marionette stretches toward the moving footlights.'),
('Rock pool','Anemone','Radial jointed legs feel out the edges of a shallow tide pool.'),
('Clock makers','Escapement','Linkages follow the moving pins of a geared clock.'),
('Arch of hands','Conductor','Two articulated arms conduct a floating orb.'),
('Stratigraphy','Quarry','Polished strata shear along the axis of a stone core.'),
('Pendulum choir','Chorus','Pendulums with different periods slip in and out of phase.'),
('Folded optics','Iris','A mechanical aperture peels apart in the light.'),
('Light press','Accordion','An accordion of luminous slats bends into a moving sign.'),
('Gyroscopic cabinet','Precession','Independent gimbals orbit a faceted rotating core.'),
('Meadow in focus','Anther','Pull focus through a field of windblown wildflowers.'),
('Night terminals','Signal','Passing light crosses a city of slender illuminated towers.'),
('Glass orchestra','Prism','The camera racks focus through an array of stained panes.'),
('Seed collecting','Pollen','A light grazes airborne seeds above a dark floor.'),
('A line of lanterns','Vigil','Cages of glowing lanterns drift across the focal plane.'),
('Paper mountains','Summit','Light crawls across sharp folds in a cut-paper mountain range.'),
('Island watch','Beacon','The lighthouse turns over a field of scattered islets.'),
('Night express','Viaduct','A train follows the light over a slender railway bridge.'),
('Tree line','Coppice','A miniature forest rings a clearing.'),
('Wind farm','Mill','Wind turns a flotilla of four-bladed rotors.'),
('Call to the station','Terminal','Move through a vaulted concourse of suspended signs.'),
('Ceremonial gate','Threshold','Travel between scalloped gates hung with bells.'),
('Gallery of mirrors','Mosaic','Pass through a cascade of polished tile screens.'),
('Bamboo passage','Grove','A grove of segmented shoots catches the last light.'),
('Ice river','Glacier','Follow the glowing channel through a field of crystalline spires.'),
('Ground swell','Current','Skim a moving field of survey markers.'),
('Orchard above','Canopy','Slip beneath a ceiling of suspended fruit.'),
('Salt observatory','Crater','Sweep over the rims of a mineral landscape.'),
('Night stacks','Metropolis','Cross a city of terraced apartment blocks.'),
('Stone garden','Menhir','Travel between rings of standing stones.'),
('Coil house','Solenoid','Look down a double helix of lit beads.'),
('Folding canopy','Parasol','Pass under an undulating roof of overlapping leaves.'),
('Echo vault','Oculus','Spiralling vaults turn as the camera moves through them.'),
('Vertical sea','Shoal','Watch schools of mirrored scales spin around an open lane.'),
('Planisphere','Meridian','Travel through the axes of a giant orrery.')]
palettes=[
'111620 f5edda e74b2a ffbd4b aacbd7 405077','f0eee2 1b1b18 a4291b e7a836 647777 294263','3044aa eeeae7 ffe122 e05427 a6e7ff 15174b','141816 e8ded1 cf5536 ebcf80 c1c5b6 506859','fbe4bf 201824 d54928 f5af50 996d88 33243b','161418 fffae7 8d9cb8 f0dfd0 dba776 584434','c5c3b4 101e18 b6431a d4ae6e 373035 506767','25203e fce7ef ff9e99 f3502b 6adfc7 857bc9','102434 e0f8da 96ff98 dfe741 5cc9ab 2d4b6a','130e0d fce0b9 ff4d0d fdb252 b8c4e0 764735',
'ffb6c3 41192d 521430 e77c1b 207d9d d44735','153223 fdf1dc ef5c56 fcb960 95b875 346567','ea4b21 17130c 1f246c eecc9a 9dd1d7 683620','091438 e5e6ff 68d5ff ff757c fee38c 4547a5','d2dae4 272131 2a2933 af6634 e6b769 7a9394','06070b f7f7f7 4f4f4f bcbaba f9f9f9 1d1d23','f2f2ef 23221e 111317 898c91 d3d2d1 474848','4a125a f8eff8 e0ff42 ee8171 6caeff 8c4faa','032d45 f0fff1 0dd9bd e9f88a 63c3cb 304c63','fed323 28180e e33613 cce2eb 2d5b99 544037']
adjectives='Flax Frost Hazel Rust Marble Air White Green Agate Stone Apricot Silk Silver Ivory Wood Black Baltic Amber Olive Moss Rain Sienna Sand Pearl Fog Bone Alpine Pale Burnt Molten Iris Coral Gold Plum Ink Lime Jasper Sunset Violet Onyx Sandal Carmine Delft Glass Steel Quiet Falling Blue Umber Copper'.split()
assert len(adjectives)==50
works=[]
for i in range(50):
 for k,(collection,word,desc) in enumerate(subjects):
    r=random.Random(19814*i+389*k)
    spatial=k>=25
    tags=['three','WebGL2','Physical lighting']
    if k<5: tags+=['SkinnedMesh','Skeleton','AnimationMixer','Clip blending']
    elif k<10: tags+=['Two-bone IK','Mechanical linkage']
    elif k<15: tags+=['Kinetic sculpture']
    elif k<20: tags+=['Depth of field','BokehPass','Focus pull']
    elif k<25: tags+=['Diorama','Camera orbit']
    else: tags+=['WebXR optional','Camera dolly','Immersive VR optional','Fog']
    palette=(i*7+k*3)%20
    if 15<=k<20 or spatial and k>=35:palette=[0,2,3,5,7,8,9,11,13,15,17,18][(i+k)%12]
    modes=['Study','Cut','Plate','Solo','Variation']
    f=[round(r.random(),5) for _ in range(18)]
    works.append(dict(title=adjectives[(i+11*k)%50]+' '+word,category='spatial'if spatial else 'cinema',collection=collection,description=desc+' Scroll to advance and drag to look around.',tags=tags,duration=r.randint(20,46),mode=k,palette=['#'+x for x in palettes[palette].split()],form=f,angle=round(r.uniform(-.4,.4),4),tempo=r.randint(2,6),count=r.randint(5,11),seed=r.randrange(1,2**30),layout=(i//2+k)%6,stations=[dict(x=round(r.uniform(-.8,.8),4),y=round(r.uniform(-.5,.5),4),r=round(r.uniform(.3,1.1),4),phase=round(r.uniform(0,6.28),4))for j in range(28)]))
    if k==9 and works[-1]['title']=='Umber Conductor':
        works[-1].update(finish='orrery',palette=['#e5d2bf','#352018','#934627','#ffa534','#ab663b','#2c231e'])
assert len(set(w['title']for w in works))==len(works)==2000
Path(__file__).with_name('works.json').write_text(json.dumps(works,ensure_ascii=False,separators=(',',':')))

