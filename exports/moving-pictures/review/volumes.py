from pathlib import Path
from collections import Counter
import json
vols=[
 dict(paper='Illustrated worlds',sets='Stage sets',posters='Posters',sound='Instruments',craft='Creative tools',elements='Elements',journeys='Journeys',consoles='Consoles',lenses='Darkroom',toys='Playthings',portals='Portals',parade='Parade'),
 dict(terrarium='Wild specimens',fieldnotes='Field Notes',flora='Herbarium',expeditions='Expeditions',ecology='Living currents',habitats='Wild Habitats',wildlife='Creature study',naturescript='Nature Script',trails='Hidden Trails',elevation='Relief maps',trailheads='Trailheads',seasons='Seasons'),
 dict(playbills='Playbills',cultural='Cultural objects',kitchen='Test Kitchen',wares='Still life',pigments='Pigment & rhythm',workshops='Workshops',atelier='Atelier',buildings='Facades',cabaret='Cabaret',tastings='Tastings',textiles='Textile arts',voices='Chamber music'),
 dict(cities='After hours',robotics='Mechanical futures',dispatches='Dispatches',operations='Mission Control',signals='Urban signal fields',metropolis='Metropolis',orbits='Orbits',automata='Automata',terminals='Terminals',labs='Future labs',cosmos='Astrophysics',transit='Line diagrams')]
categories={k:v for vol in vols for k,v in vol.items()}
assert len(categories)==48
def report():
 from lab import scenes,check
 totals=Counter();status=Counter();worlds=Counter()
 for d in scenes():
    name=d.name
    meta=json.loads((d/'meta.json').read_text())
    category=meta['collection']
    volume=int(name[-3])-5
    assert category in vols[volume],(name,category)
    status[check(d)]+=1
    worlds[meta['visual_world']]+=1
    totals[category]+=1
 print(len(scenes()),status)
 for v in vols:print(' '.join(f'{key}:{totals[key]}' for key in v if totals[key]))
 print('world range',min(worlds.values()),max(worlds.values()))
if __name__=='__main__':report()
