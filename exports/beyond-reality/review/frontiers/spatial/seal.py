from edition import quota,worlds,uids,groups,departments
from audit import *
assert summary['packages']==summary['passed']==summary['paired_reviews']==400
assert len(af)==len(records)==len(seen)==400 and set(records)==set(af)==set(seen)
meta={i:json.load(open('scenes/'+i+'/meta.json')) for i in records}
assert len({x['brand'].casefold() for x in meta.values()})==400
assert len({x['title'].casefold() for x in meta.values()})==400
assert set(records)==set(uids)
assert all(x['visual_world']==worlds[quota[i]] and x['department']==departments[int(i[4:6])-1] and x['collection']==groups[uids.index(i)//25] and i==x['id'] for i,x in meta.items())
picks=json.load(open("picks.json"))
assert len(picks)==16 and [meta[i]['collection'] for i in picks]==groups
assert len(set(af[i]['sha'] for i in uids))==400
assert all(n==25 for n in collections.Counter(v['collection'] for v in meta.values()).values())
for i,r in records.items():
 if 'release' in r:assert not r['release']['audio'] and not r['release']['gl'] and not r['probe_errors'] and not r['sample']['overflow'] and r['action'] and r['sample']['webgl']>=1,i
 assert r['component_sha']==af[i]['sha']==seen[i]
 d=Path('scenes')/i
 assert digest(d)==r['source']==json.load((d/'verdict.json').open())['source_sha256']
 log=Path('../logs/'+i+'.log').read_text()
 assert log.startswith('[PASS] '+i) and r['source'][:12] in log and log.endswith('exit_code=0\n')
sim=json.load(open('../similarity.json'))
for key in ('desktop','phone'):
 j=sim[key]
 pending=set(records)-set(j['nearest'])
 print('sim',key,'pending',pending,'peak current',max((v[1],i,v[0]) for i,v in j['nearest'].items() if i in records))
 assert not pending
 flagged=[p for p in j['above_085']+j['previous_vs_new']['above_085'] if p[0] in records or p[1] in records]
 assert not flagged,flagged
print('SEALED')
