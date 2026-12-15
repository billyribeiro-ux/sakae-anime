"""Prism instrument scores. Mobile 390×844 to tablet 768×1024 to 1440×900.
100dvh frame, fluid clamp type, zero horizontal overflow, minimum 44px targets.
Interactions respect reduced motion and (hover: hover) and (pointer: fine).
"""
import random

# Each form selects a geometry or source distribution. A mode changes the
# physical inputs, and the score fixes the actual spatial and tonal arrangement.
schools = {
 'fluid': (
  'Estuary Undertow Cascade Plume Delta Vortex Gyre Fountain Spindrift Lagoon',
  'Turbine|Tidal gate|Thermal lift|Counterflow|River bend',
  'Steer jets of dye through a fluid. Follow the pressure as the colors separate.',
  ['Stable fluids','Semi-Lagrangian advection','Pressure projection']),
 'transport': (
  'Portico Arcade Passage Cloister Depot Piazza Atrium Court Passageway Pavilion',
  'Lantern|Daybreak|Shaded garden|High noon|After hours',
  'Orbit a theater of polished spheres and trace the light reflected onto the floor.',
  ['WebGL2','Diffuse path tracing','Indirect illumination','Ambient occlusion']),
 'compute': (
  'Suture Rosette Quill Shell Compass Sigil Trellis Petal Oyster Ammonite',
  'Copperplate|Monotype|Mezzotint|Aquatint|Drypoint',
  'Move the focus through a complex map and watch its orbits etch the surface.',
  ['WebGPU compute optional','CPU fallback','Complex dynamics','Orbit traps']),
 'splats': (
  'Chrysalis Orchid Thistle Magnolia Pollen Iris Nectar Poppy Cypress Mangrove',
  'Glasshouse|Terrarium|Arboretum|Seed vault|Winter garden',
  'Turn a specimen assembled from soft ellipsoids to reveal its inner structure.',
  ['Anisotropic Gaussian splatting','Depth sorting','Parametric surfaces']),
 'fracture': (
  'Tablet Mosaic Fresco Window Lacquer Seal Geode Tile Relic Cameo',
  'Hammer|Fault line|Rift|Stress test|Weathering',
  'Open a brittle surface along the joins and watch each fragment turn in the light.',
  ['Voronoi fracture','Half-plane clipping','Fragment dynamics']),
 'flock': (
  'Starling Kite Swift Minnow Moth Firefly Tern Heron Monarch Kestrel',
  'Long flight|Migration|Courting season|Feeding grounds|Return passage',
  'Lead a flock and watch individuals steer around their neighbors.',
  ['Reynolds flocking','Spatial partitioning','Separation and alignment']),
 'volume': (
  'Comet Nova Flare Veil Corona Storm Crater Pyre Caldera Cumulus',
  'Blue hour|Incandescence|North wind|Heat haze|Shadow cone',
  'Rotate a luminous cloud through an oblique beam and follow its moving shadows.',
  ['WebGL2','Volumetric ray marching','Beer–Lambert attenuation','3D noise']),
 'material': (
  'Cabochon Coin Mirror Bezel Button Pendant Sphere Cuff Locket Medallion',
  'Kiln glass|Brushed alloy|Pearlescent enamel|Chased silver|Oxide film',
  'Tilt a textured surface under a moving studio light to see its finish change.',
  ['WebGL2','GGX microfacets','Fresnel reflection','Procedural bump mapping'])
}
tones=[
 '061022 11436c 009990 9ae08d fff6b6',
 '0f1115 414447 8e9088 d5d4c4 fffded',
 '11152a 393370 6167ec f3ad98 ffefe3',
 '150816 50214b e0444d ff9c68 fff7c6',
 '0d122c 0c2e8b 1875fc 62f2ff f7feff',
 '1d0f22 65235c d74c95 f9cd67 fff5d8',
 '111b21 0f615a 208c7f 9df2ec fffddb',
 '161222 443448 96513f f4975b ffeecd',
 '0e0c20 32215b 775ee3 f999cc fffde0',
 '111720 394f61 8da6b1 ffcab4 fffbed',
 '1a1414 4e382e 907044 e8c37d fdfae8',
 '0a0c16 23263c 535565 d0d2e8 fff8be',
 '18131b 4c2330 9e1c32 fc5746 fff5d2',
 '06132c 123361 426dae bfa6e9 fcf8ff',
 '101913 31412d 67882c d8df51 fff9d8',
 '140d18 392037 9a508d ec89c1 fff7e3',
 '0e1724 22535d 489a92 f17344 fff1db',
 '0b1021 332174 b44aff f29361 fff9d8',
 '110e18 44332d 925d4e ebaa9f fff4d9',
 '0b1516 215043 4da26f a9dc8b ffe1c1'
]
prefixes='Glacial Magnetic Lunar Phantom Faint Falling Feral Wandering Broken Singing Amber Solar Indigo Hidden Folded Hollow Opaline Molten Silent Radiant'.split()
places='Mira Odessa Sora Vela Delphi Anza Lyra Ceres Vega Marais'.split()

def works():
 for k,(category,(nouns,modes,description,tags)) in enumerate(schools.items()):
  for feature,noun in enumerate(nouns.split()):
   for mode,setting in enumerate(modes.split('|')):
    for take in range(20):
     seed=192001+((50*k+feature*5+mode)*20+take)*1307
     rng=random.Random(seed)
     # A jittered distribution gives each source an independent position,
     # strength, azimuth and radius.
     count=rng.randrange(4,11)
     def u():
      return round(rng.uniform(.022,.978),4)
     sources=[[u(),u(),u(),u(),u()] for _ in range(count)]
     palette=(take*7+mode*3+feature*9+k*13)%20
     yield dict(title=f'{prefixes[(take*3+k+feature)%20]} {noun} · {places[(mode+feature)%10]}',
      category=category,collection=f'{setting} / {noun}',description=description,
      tags=tags,duration=rng.choice([18,20,24,27,30,32,36,42,48,54,60]),seed=seed,
      mode=mode,form=feature,sources=sources,traits=[u() for _ in range(16)],
      layout=(feature+mode+take)%5,inks=['#'+v for v in tones[palette].split()],
      cuts=[round(.21+.16*u(),4),round(.61+.18*u(),4)])

