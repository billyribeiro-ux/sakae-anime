from reports import matching
import sys,json,collections,time
from pathlib import Path
sys.path.append('..')
from lab import check,digest
tally=collections.defaultdict(collections.Counter)
seen=json.loads(Path('seen.json').read_text())
af=json.loads(Path('af.json').read_text())
pending=[]
probes=collections.Counter()
for d in sorted(Path('scenes').glob('SFT-*')):
 state=check(d)
 key=json.loads((d/"meta.json").read_text())["collection"]
 tally[key][state]+=1
 if state=='pass' and seen.get(d.name)!=af[d.name]['sha']:pending.append(d.name)
 if state=='fail':print(d.name,json.loads((d/'verdict.json').read_text())['failures'][:1])
 p=matching(d.name,digest(d))
 if p:
    probes['errors' if p['errors'] else 'ok']+=1
    if p['errors']:print('probe',d.name,str(p['errors'])[:65])
print('verified',sum(x['pass'] for x in tally.values()),[k+':'+str(c['pass']) for k,c in sorted(tally.items())],dict(probes))
print('review',len(pending),pending[:4])
if Path("similar.txt").exists():print(Path("similar.txt").read_text()[:430])

