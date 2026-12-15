from pathlib import Path
import json,random
# 390×844 base → 768×1024 tablet → 1440×900 desktop. 44px targets, zero horizontal overflow.
# Hover only on (hover:hover) and (pointer:fine), 100dvh stage, clamp type and reduced motion.
schools=[
('Spindle','Spiral','Orbit','Flute','Pearl'),
('Ridge','Dawn','Basin','Falls','Dune'),
('Aperture','Halo','Frost','Lens','Wedge'),
('Pulsar','Aurora','Eclipse','Quasar','Nebula'),
('Alloy','Ripple','Vein','Confluence','Agate'),
('Shoal','Cinder','Volley','Atom','Mill'),
('Curtain','Sail','Banner','Pendant','Cradle'),
('Harbor','Wake','Ripplemark','Rain','Pool'),
('Filament','Reef','Vortex','Orchard','Fan'),
]
series=[
('Sintered ware','Turning ivory','Core samples','Pressed glass','Quiet moons'),
('Ridgeline','Salt flats','Lunar tide','Sea cliffs','Dune wind'),
('Camera obscura','Sun dogs','Frozen spectrum','Cut lenses','Inner prism'),
('Magnetic north','Boreal sky','Annular dusk','The accretion disk','Star nurseries'),
('Metal skin','Pressure waves','Tree rings','Marbling vats','Sediment'),
('Schooling','Ion trails','Ballistic beads','Wave function','Water wheel'),
('Stage silk','Wind tunnel','Woven flags','Tension study','Netted forms'),
('Breakwater','Ferry wakes','Refraction tank','Drip basin','Resonance pool'),
('Fiber optics','Coral whorls','Cross currents','Wind orchard','Peacock folds')]
directions=[
'Turn the sculpture to find light passing through its thinner edges.',
'Travel across receding ridges and watch the haze veil the horizon.',
'Sweep the angle of incident light through the spectrum.',
'Move through a cloud and watch the luminous core drift into view.',
'Follow shifting reflections as the surface moves under a strip of light.',
'Guide the flock through a changing field of forces.',
'Change the wind to watch the woven threads draw tight.',
'Steer the disturbance and follow the ripples as they intersect.',
'Bend the strands by pulling the current through their center.']
techniques=[
['WebGL2','SDF raymarching','Approximate subsurface scattering'],
['WebGL2','Atmospheric perspective','Procedural terrain'],
['WebGL2','Refraction','Chromatic dispersion'],
['WebGL2','Volumetric integration','Fractal noise'],
['WebGL2','Domain warping','Specular reflection'],
['Particle dynamics','WebGPU compute optional','CPU fallback'],
['Verlet cloth','Constraint relaxation'],
['Wave equation','Finite difference','Caustics'],
['Streamline integration','Web Worker optional','OffscreenCanvas optional']]
adjectives='Quartz Pale Frosted Cyan Ghost Quiet Wild Fallow Blue Soft Blown Glazed Open Umber Mint Pearl Lost Amber Still Late Fallen First Winding High Fern Slow Tidal New Snow Oil Burning Far White Cobalt Rose Vivid Solar Twin Hollow Bronze Cloud Gold Cold Distant Dark River Pink Earth Last Opal'.split()
assert len(adjectives)==50,len(adjectives)
palettes=[
'090819 293697 36c6de f18fc4 fff3ea','100c1b 982652 f27b38 ffed91 fffff2',
'071f35 21777a 2edfae ecfda8 f9e6e1','211737 6664d3 e9b4df f87995 fdf5d3',
'151825 625648 bf9a66 e9dcc7 fffbf0','201126 431975 bf78fc ffbb55 ffedee',
'080e12 374346 819095 d9dbd4 ffffff','101c12 25713c afb345 fe9a68 ffffc6',
'0d1846 283ed3 2b9cff e6f4ff ffbd64','260e10 7b101e d62128 ff896e ffdab7',
'04142c 435e9c b2d6e1 fee4d0 f85c32','190c2f 351c78 6440f6 f4a0de fff6ae',
'12203c 2c52bd a2bee8 d2dcfa fffff6','170e17 651149 da3c91 d6f96a fffffa',
'191c36 935749 eeb378 e9c1bc eefcff','041117 12385a 05acdd 1ffde1 f8ffbb',
'171623 343552 c684b0 c8a996 f8ffef','17252c 275244 5eb589 ddf1c4 fef591',
'251527 5c3540 af2319 e2ab6e eceadc','060831 0e179c 8751ec fc5759 fde1b2',
'1b2344 6d4f99 c08470 ffb165 fff3d0','180f1f 0e4f56 c6684b fb9b38 ffe970',
'13272a 1c6966 10bb95 89c966 fdefb4','0b130a 364224 d39424 ffc622 fdf7a4',
'17172a 473497 335ee3 f66437 ffe291']
works=[]
for j in range(50):
 for k in range(45):
  family,v=divmod(k,5)
  r=random.Random(887111+k*113+j*3087)
  pal=['#'+x for x in palettes[(k*7+j*13)%25].split()]
  keys=[round(r.uniform(.045,.955),5)for _ in range(12)]
  sources=[[round(r.uniform(.11,.89),4),round(r.uniform(.12,.88),4),round(r.uniform(.2,1),3)]for _ in range(r.randint(3,8))]
  score=dict(title=adjectives[(k*13+j*17)%50]+' '+schools[family][v],category='shader'if family<5 else 'simulation',
   collection=series[family][v],description=directions[family]+' Scroll or drag to change the composition.',
   tags=techniques[family],duration=r.choice([18,22,24,28,30,36,40,45,48,54]),family=family,style=v,color=pal,
   seed=r.randrange(2**30),shape=keys,sources=sources,frame=(j+v)%5,steps=r.choice([5,6,7,8,9,11,12,13]),
   cues=[round(r.uniform(.19,.38),3),round(r.uniform(.6,.82),3)])
  works.append(score)
assert len({w['title']for w in works})==2250
Path(__file__).with_name('works.json').write_text(json.dumps(works,ensure_ascii=False,separators=(',',':')))

