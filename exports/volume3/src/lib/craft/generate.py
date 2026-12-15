"""Mobile-first 390×844, 768×1024 and 1440×900. No horizontal overflow.
100dvh player, 44px targets, guarded hover, fluid clamp type, reduced motion."""
import json,random,math
from pathlib import Path
places="Como Bend Nara Rye Lido Lima Acre Lucca Oslo Glen York Arles Avon Lyon Devon Bath Jura Reno Cairn Truro Essen Oulu Yuma Uji Orta Hull Portos Aden Kew Colmar Troy Bari Perth Salem Poole Milan Lagos Kobe Hida Brno Como Elm Delft Cork Oita Pau Arco Lecce Turin Umea".split()
places[40]='Sion'
assert len(set(places))==50
names="""Sunpath Pendulum Folded Laurel Column Gearbox Iris Bloom Beacon Ring
Biplane Atrium Terraces Bridge Stairwell Staccato Tide Facet Atom Parallel
Veil Braid Pleats Fan Drape Mosaic Orbit Dot Matrix Pearls
Capsule String Flux Trace Spiral Chimes Organ Bass Bow Flute
Pulse Grain Aurora Orbitals Overtone Ballad Aria Drum Fugue Quartet""".split()
collection="""Solar nodes|Wave graph|Fold network|Botanic graph|Prism patch
Gear timing|Lens timeline|Flower keyframes|Light keys|Ring timing
Hangar model|Atrium model|Terrace plans|Bridge lab|Stairway model
Type blocks|Wave prints|Paper studies|Atomic marks|Line editions
Ribbon harp|Woven springs|Folding screen|Festival fan|Silk currents
Keystones|Turntable|Liquid cells|Magnet grid|Falling pearls
Arcade keys|String figures|Flux marks|Ink trail|Pinwheel
Bell plate|Pipe room|Plucked bass|Bowed pad|Wind score
Pulse train|Granular bells|Polar chorus|Balloon choir|Sand dunes
Piano roll|Vocal loops|Drum machine|Counterpoint|Round song""".replace('\n','|').split('|')
assert len(names)==len(collection)==50
palettes=[
'F5EDE2 242228 BB2815 F77734 EFAE34 234867','201D34 FFF6CB F56D55 DCC2FC A6DCDC C3FF54',
'EDF4F8 0C2556 2349E4 EF4F35 65BEE5 22201A','111412 E9FFDC EEFE54 88D9BB CDADFA F26031',
'F9C959 29212C 763464 F65434 FCEDB1 394DB4','F0F1DD 26352E 026557 7A9852 EBA138 ED503D',
'092925 D7F9E8 69EB92 82C6E1 CBE65E EB6548','122ED1 F7F9FF F5D228 C4D4FF FA593D B796F4',
'EAD2E1 252130 B42C2B A77FAC FD6523 2D4AB7','9E2224 FFF0D0 F5C14D ABC840 E8774F EDB9C1',
'F6F1EF 211B13 323235 B7AE9D 918D86 514F53','33152D F4DFCC F5977D C5F0E6 FBDA3A F46C42',
'E5E3D9 39332F 413932 D25A31 E38C59 B49577','0B181F E5ECF1 ADE9FF C8E875 2786B8 E77941',
'FFC8A7 28170D 942813 243A8F 78B9D2 E7F5DD','DEE8FF 231C3B 372DB0 C080BE F16B32 219D88',
'191A21 FFF8D7 FF7F50 FFE4CC F686B3 166EBF','30312E FDF4DD F2905B DBED9E A5CADD CAC0E3',
'D1E3CD 161B28 133A2D E46A33 2C6DA0 B57046','195144 FFEBDF FDDD5B F57452 A2C2D6 E794DF']
works=[]
for n in range(50):
 for k in range(50):
    rng=random.Random(n*5000+k*67+4619)
    family=k//5
    kind=k%5
    cat='enterprise'if k<20 else 'gesture'if k<35 else 'audio'
    place=places[(n*7+k*19)%50]
    hint=['Move a node or change its gain, then bypass stages to reshape the output.','Select a track and adjust its timing curve, then scrub through the movement.','Set the model dimensions, rotate the drawing and save a snapshot.','Typeset a poster, edit the inks and export your composition.','Drag through the strands or tap the control to excite the springs.','Move the attractor across the surface and switch its polarity.','Draw a path, replay your strokes and change the trail.','Start the instrument, move the sound in space and try different chords.','Listen to the harmonic sequence and adjust its orbit.','Tap a step to change the pattern, then play your arrangement.'][family]
    tags=[
    ['Node editor','Signal routing','Cubic Bézier','Undo'],
    ['Motion editor','Timeline','Easing curves','Undo'],
    ['Architectural model','Axonometric projection','Depth sorting','PNG export'],
    ['Print editor','Variable composition','Live typesetting','PNG export'],
    ['Gesture springs','GSAP Observer','CustomWiggle','CustomBounce','Damped oscillator'],
    ['Magnetic field','GSAP Observer','CustomWiggle','CustomBounce','Pointer physics'],
    ['Drawing recorder','GSAP Observer','CustomWiggle','CustomBounce','Gesture replay'],
    ['Spatial instrument','Web Audio','AnalyserNode','PannerNode','Synthesis'],
    ['Harmonic spectrum','Web Audio','AnalyserNode','PannerNode','Spectral bands'],
    ['Step sequencer','Web Audio','AnalyserNode','PannerNode','Polyphony']][family]
    bpm=rng.choice([72,80,90,96,100,110,116,120,128])
    phrase=round(4*8*60/bpm,6)
    paths=[]
    for j in range(4):
      values=[rng.uniform(.16,.83)for p in range(4)]
      paths.append([round(v,4)for v in values])
    steps=[]
    for i in range(4):
      x=[int(rng.random()<.2+.1*i) for _ in range(8)]
      x[(i*3+n+k)%8]=1
      steps.append(x)
    works.append(dict(title=place+' '+names[k],category=cat,collection=collection[k],description=hint,tags=tags,duration=phrase,
        family=family,kind=kind,edition=n,word=place,colors=['#'+c for c in palettes[(k*3+n*9)%20].split()],
        profile=paths,steps=steps,bpm=bpm,shift=rng.randint(0,11),chord=rng.choice([[0,4,7,11],[0,3,7,10],[0,5,7,9],[0,3,8,10],[0,4,9,14]]),
        density=rng.randrange(8,21),form=(k+n//2)%5,angle=round(rng.random()*math.tau,4),
        strokes=[[round(rng.random(),4),round(rng.random(),4)]for _ in range(8+n%7)]))
assert len(set(w['title']for w in works))==2500
Path(__file__).with_name('works.json').write_text(json.dumps(works,ensure_ascii=False,separators=(',',':')))

