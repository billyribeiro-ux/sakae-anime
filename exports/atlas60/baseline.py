from pathlib import Path
import csv,hashlib,json,re,collections
out=Path('build')
load=lambda p:json.loads(Path(p).read_text())
rows=[]
probes={'WebGL2':'webgl2','Audio':'web audio|tone.js|howler|audioworklet','WebGPU':'webgpu','Cloth':'cloth','Flocks':'flock|boids?|crowd','Fluid simulation':'fluid simulat|fluid solver|navier|fluid dynamics','Path tracing':'path trac|global illumination','Gaussian splats':'gaussian splat|photogrammetry','Variable fonts':'variable font|font.variation','Multilingual':'multilingual|arabic|devanagari|right.to.left|bidirectional','Face rigs':'facial|lip.sync|face rig','Animation rigs':'skeletal|skinnedmesh|skeleton|two.bone ik','Branching stories':'branching|interactive fiction|nonlinear story'}
paths={}
tally={k:[0]*3 for k in probes}
inventory={x['id']:x for x in csv.DictReader(open('../coverage-10000-2026-12-14/inventory.csv'))}
for volume,base in enumerate(['beyond-reality/site','folio20/build','volume3/build'],1):
 d=Path('..')/base
 index=load(d.parent/'review/ten/manifest.json' if volume==1 else d/'index.json')
 assert len(index)==10000
 for x in index:
    key=x['id'];assert key not in paths
    if volume==1:
        a=inventory[key]
        terms='|'.join(a[k] for k in ['tags','packages','plugins','source_markers','collection']).lower()
        tags=list(dict.fromkeys(a['tags'].split('|')+x['libs']))
        collection=x['category'];part='ten/' if 'team'in x else 'frontiers/' if x['volume']>=10 else '' if x['volume']==9 else 'archive/'
    else:
        part='';tags=x['tags'];collection=x['collection'];terms='|'.join(tags+[collection]).lower()
    for k,pattern in probes.items():tally[k][volume-1]+=bool(re.search(pattern,terms))
    f=part+'thumbs/'+(key[1:3]+'/' if volume==3 else '')+key+'.webp'
    assert (d/f).is_file(),f
    paths[key]=str(d/f)
    rows.append(dict(id=key,title=x['title'],collection=collection,tags=tags,volume=volume,img=f))
print(len(rows),tally,flush=True)
(out/'prior.json').write_text(json.dumps(rows,ensure_ascii=False,separators=(',',':')))
Path('audit/originals.json').write_text(json.dumps(paths))
(out/'baseline.json').write_text(json.dumps(dict(count=len(rows),markers=tally),indent=2))

