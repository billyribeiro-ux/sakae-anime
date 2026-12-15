from publish import *
from library import directions
import random,collections,csv,os
stats=[];catalog={};visible=set();cues=set();covers=set();films=set()
picks=[42501,40004,45006,47507,50002,52509,55007,57503,45003,47509,40011,42505,57514,52505,55002,50007,35001,22928,20062,37989,33538,30184,25062,27989,15428,12623,10428,17518,425,2825,5525,8825,37806,20672,23477,35794,25611,31221,28416,33904,17507,15733,10001,12501,7525,1624,3525,7118]
briefs=set()
for division in directions:
 part=[r for r in works if r['division']==division]
 def source(prefix):return json.loads(Path('audit/'+prefix+division+'.json').read_bytes())
 proof={r['id']:r for r in source('')}
 manifests={r['id']:r for r in source('files-')}
 tests=source('run-')
 assert not tests['errors']
 tests={r['id']:r for r in tests['results']}
 assert len(proof)==len(manifests)==len(tests)==2500
 for r in part:
    k=r['id'];sub=k[1:3];num=int(k[1:])
    assert r['brief'] not in briefs
    briefs.add(r['brief'])
    test=tests[k];f=proof[k];m=manifests[k]
    assert test['pages']==len(r['scenes']) and not test['issues']
    assert len(f['layouts'])==3 and all(len(v)==len(r['scenes'])for v in f['layouts'])
    checks=sum(f['layouts'],[])
    assert all(v[0]>=2 and v[1]>0 and v[2]!=0 for v in checks)
    assert all(v[3]>=1 for v in f['layouts'][0])
    assert f['action'] and f['travel']
    file=site/'projects'/sub/(k+'.html')
    meta=file.with_suffix('.json')
    assert sha(file.read_bytes())==m['html'] and sha(meta.read_bytes())==m['json'] and json.loads(meta.read_bytes())==r
    a=sha((site/'covers'/sub/(k+'.webp')).read_bytes());b=sha((site/'strips'/sub/(k+'.webp')).read_bytes())
    covers.add(a);films.add(b)
    visible.add(k)
    stats.append([k,r['title'],division,len(r['scenes']),r['duration'],r['series'],m['html'],m['json'],a,b,min(v[0]for v in checks),min(v[1]for v in checks),f['travel'],f['action']])
    catalog[num]=[k,r['title'],r['division'],r['series'],r['duration'],len(r['scenes']),r['brief'],r['action']]
 assert len(part)==2500
print(len(visible),len(covers),len(films),len(briefs))
assert len(visible)==len(covers)==len(films)==len(briefs)==len(catalog)==60000
randomizer=random.Random(1711)
sets=[]
for j in range(len(directions)):
 pool=[i for i in range(j*2500+1,j*2500+2501) if i not in picks]
 randomizer.shuffle(pool);sets.append(pool)
for i in range(len(sets[0])):
 order=list(range(len(directions)))
 randomizer.shuffle(order)
 picks.extend(sets[j].pop() for j in order)
assert len(set(picks))==60000
site=Path(os.getenv('FOLIO_STAGE','build'))
site.mkdir(exist_ok=True)
(site/'index.json').write_text(dump([catalog[i] for i in picks]))
with (site/'projects.csv').open('w',newline='')as o:
 w=csv.writer(o);w.writerow('id title division scenes seconds series html_sha256 json_sha256 cover_sha256 filmstrip_sha256 min_spread min_motion pointer_delta toggle_delta'.split());w.writerows(stats)
result=dict(projects=len(works),scenes=sum(x[3]for x in stats),seconds=sum(x[4]for x in stats),covers=len(covers),sequences=len(films),minMotion=min(x[11] for x in stats),minSpread=min(x[10]for x in stats))
(site/'checks.json').write_text(dump(result))
print(result)

