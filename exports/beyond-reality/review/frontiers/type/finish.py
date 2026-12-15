import time,sys
from base import *
sys.path.insert(0,str(root.parent))
import lab,hashlib
docs=sorted((root/'scenes').glob('SFT-*'))
for i in range(50):
 pending=[d.name for d in docs if lab.check(d)!='pass']
 if not pending:break
 if i%10==0:print(pending,flush=True)
 time.sleep(2)
assert not pending,pending
evidence=json.load(open('type-interactions.json'))['entries']
assert len(docs)==len(evidence)==400
checks=[]
for d in docs:
 v=json.load(open(d/'verdict.json'))
 log=(root.parent/'logs'/(d.name+'.log')).read_text()
 assert log.startswith('[PASS] '+d.name) and log.endswith('exit_code=0\n')
 r=v['gates']['chromium']
 assert all(x['cls']<=.05 and not x['overflowPx'] and not x['smallTapTargets'] and not x['consoleErrors'] and not x['pageErrors'] for x in r),[(d.name,x['viewport'],x['cls']) for x in r]
 assert not any(r[2]['unmountLeakAudit'].values()) and r[2]['motionDeltaDetected']
 assert evidence[d.name]['component_sha256']==hashlib.sha256((d/'CandidateScene.svelte').read_bytes()).hexdigest()
 checks.extend(r)
print('Passed',len(docs),'checked',len(checks),'viewport reports, worst CLS',max(x['cls'] for x in checks))

