from base import *
import sys,collections,time,os
sys.path.insert(0,str(root.parent))
import lab
q=collections.defaultdict(list)
pending=[]
for d in lab.scenes():
 v=d/'verdict.json';r=d/'ready';k=d.parents[1].name
 if not r.exists():continue
 if not v.exists() or r.stat().st_mtime>v.stat().st_mtime:
    q[k].append(d.name)
    pending.append((r.stat().st_mtime,d.name,k))
 elif k=='type' and lab.check(d)!='pass':print('ISSUE',d.name,lab.check(d))
rate=sum(t.stat().st_mtime>time.time()-300 for t in (root.parent/'logs').glob('*.log'))/5
if q['type']:
 idx=[n for n,(t,id,k) in enumerate(sorted(pending),1) if k=='type']
 print('local pending',len(q['type']),'nearest',min(idx),'last',max(idx),'global remaining',len(pending),'5m rate',rate,'eta',round(max(idx)/rate,2) if rate else 0)
else: print('done')
print('latest',list((root.parent/'monitor.log').read_text().splitlines())[-1])
