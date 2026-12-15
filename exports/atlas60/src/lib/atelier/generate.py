from random import Random
entries=[
('fashion','Runway|Atelier|Silk study|Bijoux|Couture|Drape|Monogram|Leather|Scarf|Lookbook','Flute|Pleat|Cape|Bow|Bell','Cut between colorways and inspect the silhouette as the folds turn in light.',['Fashion illustration','Pattern cutting','Kinetic fabric']),
('type','Air|Light|Dream|Water|Night|Time|Sound|Sun|Moon|Flower','Cascade|Stretch|Counter|Arc|Echo','Switch scripts and watch the variable letterforms respond to movement.',['Multilingual typography','Variable fonts','Bidirectional text']),
('titles','The Receiver|Disappearing Act|The Vault|Transit|Below Zero|Late Edition|Hinterland|Exile|One Return|Blind Moon','Dissolve|Negative|Rushes|Reprise|Credits','Follow the opening titles or switch to the end credits.',['Title design','Film grain','Optical masking']),
('surreal','Penrose|Escher stair|Tunnel|Twin suns|Shadow room|Infinity pool|Doorway|Mobius|Monolith|Prism fog','Shift|Horizon|Passage|Rift|Mirage','Invert the geometry of the room and move between impossible perspectives.',['Surrealism','Optical illusion','Forced perspective']),
('story','Lost signal|Tidal chart|White station|Sky archive|Secret garden|Far lighthouse|Lost city|Cloud line|Night train|Paper island','Prologue|Interlude|Nocturne|Waking|Return','Make a choice at the crossing. The route changes the final scene and its ending.',['Branching story','Interactive fiction','Illustration']),
('scroll','Canyon|Rainforest|Cliffside|Stratosphere|Cavern|Orchard|Archipelago|Savanna|Moonbase|Lakeside','Flight|Expedition|Railway|Voyage|Traverse','Scroll from a distant vista to the foreground, then reverse the direction of travel.',['Scroll choreography','Depth layers','Camera tracks']),
('morph','Rosette|Shell|Orbit|Fan|Ribbon|Star|Coral|Glyph|Bloom|Knot','Tessellation|Current|Weave|Prism|Pulse','Scroll to interpolate the contours, or change the target composition.',['Contour morphing','Polar geometry','Scene transitions'])]
colors=['11121b f5ecd6 e5432a eacaa2 5769a6','101719 e1ebce 96ff40 799355 206d72','2e1320 ffe4cd ec517c d58c72 873455','0c133b fde5b8 f6ad30 9784e2 414cc3','112d33 fdf5ce f2794c a8c9ae 217579','15120e f9edcc cb401e ffc25b 986439','221c2e f3ecc9 ab59eb fa958f 462c80','080f18 f2d2ad ff7459 828899 313f57','20211f faf2df d72630 9fa394 66695f','112726 fcf2e9 ff6625 dcc39d 468779','12173a fffff4 94cafa 858be7 141ee9','201d29 ffd6ac ffa547 f46f55 762c56','311400 ffefd6 c55827 ecad73 936c34','0c1e38 f9f7f5 ff365d 27c7dd 1d559f','191024 f9d6d9 89f3d5 ac8bd9 4358a9','181619 f6f3f1 ffd600 9b93af 4f4458','02182e dcf8ef ff9d39 57c3e1 115e9a','170f14 fce3b9 f07a45 a75bb1 5c386b','171505 eae884 d8fa3c 8daa6b 46573b','051318 edffe9 f75f32 b9dcd0 457476']
prefix='Anise Garnet Thistle Juniper Lilac Alpine Onyx Jasper Bronze Cobalt Olive Topaz Pearl Copper Nickel Sable Coral Sulphur Emerald Amethyst'.split()
words=['Air|風|هواء|바람|हवा','Light|光|نور|빛|प्रकाश','Dream|夢|حلم|꿈|सपना','Water|水|ماء|물|पानी','Night|夜|ليل|밤|रात','Time|時|وقت|시간|समय','Sound|音|صوت|소리|ध्वनि','Sun|太陽|شمس|태양|सूरज','Moon|月|قمر|달|चाँद','Flower|花|زهرة|꽃|फूल']
def works():
 for i,(category,subjects,forms,desc,tags) in enumerate(entries):
  for mode,subject in enumerate(subjects.split('|')):
   for style,form in enumerate(forms.split('|')):
    for j in range(20):
     seed=9350016+i*1000+mode*100+style*20+j
     rng=Random(seed)
     def u():return round(rng.random(),4)
     k=(j*7+3*mode+9*style)%20
     yield dict(category=category,title=prefix[k]+' '+subject+' · '+form,collection=subject+' / '+form,description=desc,tags=tags+[subject,form],duration=rng.choice([20,24,28,32,36,40,48]),seed=seed,
       mode=mode,style=style,subject=subject,form=form,words=words[mode].split('|')if i==1 else [],
       layout=(j+mode)%5,inks=['#'+v for v in colors[k].split()],track=[[u(),u(),u(),u()]for _ in range(5)],cast=[[u(),u(),u()]for _ in range(rng.randrange(6,14))],bits=[u() for _ in range(12)])

