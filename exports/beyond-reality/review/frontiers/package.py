from collect import *
from matrix import rollup
import filecmp,subprocess
folder=dest/'frontiers'
stage=base/'release'
stage.mkdir(exist_ok=True)
archive=dest.parent/'review/frontiers'
archive.mkdir(exist_ok=True,parents=True)
def destination(d):return root/'inbox'/json.loads((d/'meta.json').read_text())['department']/d.name
def copy(src,to):
 src=Path(src)
 to.parent.mkdir(exist_ok=True,parents=True)
 temp=to.with_suffix(to.suffix+'.temp')
 shutil.copy2(src,temp)
 temp.replace(to)
def same(f,g):
 return f.exists() and g.exists() and filecmp.cmp(f,g,shallow=False)
def batch():
 ds=scenes()
 assert len(ds)==1600
 assert len(set(d.name for d in ds))==1600
 assert len(set(digest(d) for d in ds))==1600
 n=0
 for d in ds:
    if check(d)!='pass':continue
    output=stage/'scenes'/d.name
    for f in d.rglob('*'):
        if not f.is_file() or f.name=='ready':continue
        target=output/f.relative_to(d)
        if not same(f,target):copy(f,target)
    n+=1
 print(n,'prepared')
def aux():
 for source,name in [('product/product-evidence.json','product'),('type/type-interactions.json','typography'),('spatial/summary.json','spatial')]:
    a=json.load(open(source))['entries']
    if isinstance(a,list):a={v['id']:v for v in a}
    print(name,len(a))
    assert len(a)==400
    for key,v in a.items():
        s=verification[key]
        assert s['autofixer']['sha']==v.get('file_sha256',v.get('component_sha256',v.get('component_sha'))) or s['source_sha256']==v.get('source'),key
    copy(source,stage/(name+'.json'))
 data={}
 for k,sha in json.load(open('studio/quota.json')).items():
    checks=json.load(open('layout/'+k+'.json'))
    assert checks['sha']==verification[k]['autofixer']['sha'] and not checks['errors'] and not checks['flags'] and len(checks['layouts'])==3,k
    data[k]=checks
 (stage/'studio.json').write_text(json.dumps({'method':'Three viewport geometry, control response and range, reveal or scroll checks in headless Chromium on the player build.', 'entries':data},indent=1))
def pack():
 batch()
 ds=scenes()
 assert len(verification)==1600 and all(check(d)=='pass' for d in ds)
 assert len(json.load(open('motion.json'))['entries'])==1600
 sims=json.load(open('similarity.json'))
 for v in ['phone','desktop']:
    a=sims[v]
    assert a['count']==1600 and not a['above_085'] and not a['previous_vs_new']['above_085']
    assert a['pairs_tested']==1279200 and a['previous_vs_new']['count']==5120000
 for d in ds:
    id=d.name
    assert digest(d)==digest(stage/'scenes'/id)==verification[id]['source_sha256']
    assert hashlib.sha256((d/'meta.json').read_bytes()).hexdigest()==verification[id]['metadata_sha256']
    assert not verification[id]['mobile_probe']['errors']
    for suffix in ['','-m']:
        img=Path('thumbs')/(id+suffix+'.webp')
        assert same(img,folder/'thumbs'/img.name)
    motion=Path('motion')/(id+'.webp')
    assert motion.exists()
    tablet=Path('tabletwebp')/(id+'.webp')
    assert tablet.exists()
    for f,out in [(motion,'motion'),(tablet,'tablets')]:copy(f,stage/out/f.name)
    target=destination(d)
    if target.exists():
        for f in (stage/'scenes'/id).rglob('*'):
            if f.is_file():assert same(f,target/f.relative_to(stage/'scenes'/id)),target
 assert len(list((stage/'scenes').iterdir()))==1600
 films=[v['mobile_probe']['film'] for v in verification.values() if 'film' in v['mobile_probe']]
 assert len(films)==25 and all(f['reduced'] and f['w']==f['h']==576 and f['duration']==4 for f in films)
 aux()
 rollup()
 for name in 'coverage.json balance.json plan.json verification.json motion.json trajectories.json similarity.json collections.html evidence.html preview.html'.split():copy(name,stage/name)
 print('1600 staged incl 25 films')
if __name__=='__main__':
 if 'final' in sys.argv:
    verification=json.load(open('verification.json'))['entries']
    pack()
 else:batch()
