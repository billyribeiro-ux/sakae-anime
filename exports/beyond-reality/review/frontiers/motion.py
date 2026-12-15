from lab import *
import numpy as np
from PIL import Image
cache=base/'field'
cache.mkdir(exist_ok=True)
def delta(d):
 frames=[d/'renders'/f'enterprise_desktop_1440x900_t{t}.png' for t in (0,1500)]
 key=''.join(hashlib.sha256(f.read_bytes()).hexdigest()[:20] for f in frames)
 result=cache/(key+'.json')
 if result.exists():return json.loads(result.read_text())
 a,b=[np.asarray(Image.open(f).convert('RGB').resize((240,150),Image.Resampling.BOX),dtype=np.int16) for f in frames]
 change=np.abs(a-b)
 diff=change.mean(axis=2)
 field=diff.reshape(6,25,10,24).mean(axis=(1,3)).flatten()
 motion=dict(mean_abs_delta=round(float(diff.mean()),4),changed_pct=round(float((change.max(axis=2)>8).mean()*100),3),map=[round(float(k),5) for k in field])
 result.write_text(json.dumps(motion))
 return motion
def run():
 items={d.name:delta(d) for d in scenes() if check(d)=='pass'}
 fields=np.asarray([v['map'] for v in items.values()])
 norms=np.linalg.norm(fields,axis=1)
 normalized=fields/np.maximum(norms[:,None],1.e-9)
 cos=normalized@normalized.T
 np.fill_diagonal(cos,-1)
 ids=list(items)
 for i,key in enumerate(ids):
    if norms[i]>0:items[key]['nearest']=[ids[int(cos[i].argmax())],round(float(cos[i].max()),5)]
 matches=[(ids[i],ids[j],round(float(cos[i,j]),6)) for i,j in zip(*np.where(np.triu(cos,1)>.98))]
 print(len(items),len(matches),len([v for v in items.values() if v['changed_pct']==0]))
 (base/'motion.json').write_text(json.dumps(dict(method='Desktop t0 vs t1500 mean absolute RGB delta in a 10 by 6 grid after 240 by 150 area downsampling. Changed percentage uses a channel difference above 8 of 255. Cosine neighbors only locate similar regions of activity. This does not measure trajectory, easing or causality. Scroll-only studies can be static until exercised.', pairs_above_098=matches,entries=items),indent=1))
run()
