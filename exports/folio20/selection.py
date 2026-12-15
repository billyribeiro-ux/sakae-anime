from pathlib import Path
import numpy as np,json,collections
data=json.loads(Path("build/digest.json").read_text())
lookup={r['id']:r for r in json.loads(Path('static/index.json').read_text())}
ids=list(data)
x=np.stack([np.load('features/'+data[k]['preview']+'.npy') for k in ids])
matches=json.loads(Path('matches.json').read_text())
adj=[]
for i in range(0,len(x),250):
 sim=x[i:i+250]@x.T
 for j,v in enumerate(sim):
    v[i+j]=-1
    assert abs(v.max()-matches[ids[i+j]][1])<1e-5
    adj.append(set(np.flatnonzero(v>.84999).tolist()))
left=set(range(len(x)))
degree=np.array(list(map(len,adj)))
chosen=[]
# Cover all collections first. Prefer members that exclude few other works.
def accept(i):
 chosen.append(i)
 removed=left.intersection(adj[i]|{i})
 left.difference_update(removed)
 for j in removed:
    degree[j]=10**8
    for n in adj[j]&left:degree[n]-=1
for col in sorted(set(r['collection'] for r in lookup.values())):
 a=[i for i in left if lookup[ids[i]]['collection']==col]
 if a:accept(min(a,key=lambda i:(degree[i],matches[ids[i]][1])))
while left:
 i=int(degree.argmin())
 accept(i)
sub=x[chosen]
peak=max(float(np.max((sub[i:i+200]@sub.T)-np.eye(len(sub),dtype=np.float32)[i:i+200])) for i in range(0,len(sub),200))
assert peak<=.85
print(len(chosen),peak,len(set(lookup[ids[i]]['collection']for i in chosen)),collections.Counter(lookup[ids[i]]['group']for i in chosen))
Path('static/selection.json').write_text(json.dumps(dict(ids=[ids[i]for i in chosen],peak=peak)))
