from pathlib import Path
import numpy as np,json,time,collections
site=Path('build');audit=Path('audit')
load=lambda f:json.loads(Path(f).read_text())
prior=load(site/'prior.json');new=load(site/'current.json')
rows=prior+new
files=load(audit/'originals.json')
assert [r['id']for r in prior]==list(files)
assert [r['id'] for r in new]==['A'+str(k)for k in range(30001,60001)]
for tag,part in [('old',prior),('new',new)]:
 stamps=load(audit/(tag+'.json'))
 for r in part:
    k=r['id']
    path=Path(files[k]) if tag=='old'else site/'thumb'/k[1:3]/(k+'.webp')
    assert path.stat().st_mtime_ns==stamps[k],k
X=np.concatenate([np.load(audit/(s+'.npy'))for s in ['old','new']])
N=len(X)
assert X.shape==(60000,384) and np.max(abs(np.linalg.norm(X,axis=1)-1))<1e-5
vol=np.asarray([r['volume'] for r in rows])
assert (vol==np.repeat(np.arange(1,7),10000)).all()
ids=[r['id']for r in rows]
counts=np.zeros(N,dtype=np.int32)
nearest=np.zeros((N,6),dtype=np.int32)
scores=np.zeros((N,6),dtype=np.float32)
mask=np.empty((N,N//8),dtype=np.uint8)
first=time.time()
for i in range(0,N,400):
 sim=X[i:i+400]@X.T
 sim[np.arange(len(sim)),i+np.arange(len(sim))]=-2
 adj=sim>.84999
 counts[i:i+400]=adj.sum(axis=1)
 mask[i:i+400]=np.packbits(adj,axis=1,bitorder='little')
 a=sim.reshape(len(sim),6,-1)
 best=a.argmax(axis=-1)
 scores[i:i+400]=np.take_along_axis(a,best[:,:,None],axis=-1)[:,:,0]
 nearest[i:i+400]=best+np.arange(6)*10000
 if (i+400)%10000==0:print('compared',i+400,round(time.time()-first,1),flush=True)
# Preserve reach across new disciplines. Visit sparsely connected previews first.
used=np.zeros(N//8,dtype=np.uint8)
picks=[]
def take(i):
 if (int(used[i//8])>>(i%8))&1:return False
 picks.append(int(i))
 used[:]|=mask[i]
 used[i//8]|=1<<(i%8)
 return True
groups=collections.defaultdict(list)
order=np.lexsort((scores.max(axis=1),counts))
for i in order:
 r=rows[i]
 groups[(r['volume'],r['collection'])].append(int(i))
for key in sorted(groups,key=lambda k:(k[0]<4,counts[groups[k][0]],k)):
 for i in groups[key]:
    if take(i):break
for i in order:take(int(i))
sub=X[picks]
peak=0.
for i in range(0,len(sub),500):
 sim=sub[i:i+500]@sub.T
 sim[np.arange(len(sim)),i+np.arange(len(sim))]=-2
 peak=max(peak,float(sim.max()))
assert peak<=.85
other=scores.copy()
other[np.arange(N),vol-1]=-1
report=dict(comparisons=N*(N-1)//2,acrossVolumes=1500000000,above=int((scores.max(axis=1)>.85).sum()),crossAbove=int((other.max(axis=1)>.85).sum()),size=len(sub),peak=peak,volumes=[])
for i in range(6):
 sel=vol==i+1
 vals=scores[sel].max(axis=1)
 report['volumes'].append(dict(volume=i+1,collections=len(set(rows[j]['collection'] for j in np.where(sel)[0])),median=float(np.median(vals)),above=int((vals>.85).sum()),crossAbove=int((other[sel].max(axis=1)>.85).sum()),selected=sum(int(vol[j]==i+1) for j in picks),included=len({rows[j]['collection'] for j in picks if vol[j]==i+1})))
print(report,flush=True)
(site/'range.json').write_text(json.dumps(dict(ids=[ids[j]for j in picks],**report),separators=(',',':')))
(site/'similarity.json').write_text(json.dumps(report,indent=1))
for i in range(0,N,1000):
 data={ids[j]:[[ids[idx],round(float(v),7)] for idx,v in zip(nearest[j],scores[j])] for j in range(i,i+1000)}
 (site/'matches'/f'{i//1000}.json').write_text(json.dumps(data,separators=(',',':')))

