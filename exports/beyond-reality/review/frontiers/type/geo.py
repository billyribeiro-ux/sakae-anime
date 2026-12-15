from base import *
import hashlib
rows={}
for raw in (root/'geometry.ndjson').read_text().splitlines():
 if not raw:continue
 v=json.loads(raw)
 rows[v['name'],v['width']]=v
issues=[]
pending=set()
for d in sorted((root/'scenes').glob('SFT-*')):
 sha=hashlib.sha256((d/'CandidateScene.svelte').read_bytes()).hexdigest()
 for width in (390,768,1440):
    v=rows.get((d.name,width),{})
    if v.get('sha')!=sha:pending.add(d.name);continue
    if v['clips']:issues.append((d.name,width,v['clips']))
if sys.argv[-1]=='ids':print(' '.join(sorted(pending)))
else:
 print('Geometry',len(rows),'pending',len(pending),'flags',len(issues))
 for issue in issues:print(issue)
 if len(rows)==1200 and not pending:(root/'geometry.json').write_text(json.dumps({'entries':list(rows.values())},indent=2)+'\n')
