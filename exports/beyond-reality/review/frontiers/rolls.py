from lab import *
from PIL import Image
import numpy as np
out=base/'motion'
out.mkdir(exist_ok=True)
cache=base/'vectors'
cache.mkdir(exist_ok=True)
def film(d):
 p=base/'tests102'/(d.name+'.json')
 if not p.exists():return
 z=json.loads(p.read_text())
 if z['errors'] or digest(d)!=z['sha']:return
 assert len(z['frames'])==6
 frames=[base/'motionframes'/d.name/(str(i)+'.png') for i in range(6)]
 for f,ref in zip(frames,z['frames']):assert hashlib.sha256(f.read_bytes()).hexdigest()==ref['sha']
 key=cache/(hashlib.sha256(p.read_bytes()).hexdigest()+'.json')
 dest=out/(d.name+'.webp')
 if key.exists() and dest.exists():return json.loads(key.read_text())
 strip=Image.new('RGB',(1195,422),'#15151a')
 small=[]
 for i,f in enumerate(frames):
    with Image.open(f) as im:
        im=im.convert('RGB')
        strip.paste(im.resize((195,422)),(200*i,0))
        small.append(np.array(im.resize((72,152),Image.Resampling.BOX),dtype=np.float32))
 gap=np.abs(np.diff(small,axis=0))
 vectors=gap.reshape(5,19,8,9,8,3).mean(axis=(2,4,5))
 strip.save(dest,quality=88,method=3)
 details=dict(different_frames=len(set(v['sha'] for v in z['frames'])),mean_changes=gap.mean(axis=(1,2,3)).round(4).tolist(),grid=vectors.round(3).flatten().tolist(),sha256=hashlib.sha256(dest.read_bytes()).hexdigest())
 key.write_text(json.dumps(details))
 return details
with concurrent.futures.ThreadPoolExecutor(4) as ex:
 ds=scenes()
 data={d.name:v for d,v in zip(ds,ex.map(film,ds)) if v}
ids=list(data)
x=np.array([r.pop('grid') for r in data.values()])
x/=np.maximum(1e-7,np.linalg.norm(x,axis=1,keepdims=True))
s=x@x.T
np.fill_diagonal(s,-1)
for i,id in enumerate(ids):
 data[id]['closest']=[ids[int(s[i].argmax())],round(float(s[i].max()),6)]
print('count',len(ids),'single frames',[id for id,r in data.items() if r['different_frames']==1],'max cosine',s.max(),flush=True)
if 'final' in sys.argv:assert len(ids)==1600
Path('trajectories.json').write_text(json.dumps(dict(method='Six touch-enabled Chromium captures at 390 × 844 and 0.5 device pixel ratio. Three before interaction and three during or after. Each pair of consecutive captures is reduced to absolute RGB changes over a 9 × 19 grid. Cosine similarity compares the five grids in order. This captures where and when pixels changed, including UI changes, not optical flow or aesthetic quality. Intervals and actions in verification.json.',pairs=len(ids)*(len(ids)-1)//2,entries=data),indent=1))
