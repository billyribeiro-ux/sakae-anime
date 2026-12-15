import json,glob,collections,sys
from pathlib import Path
a={s['id']:s for s in json.loads(Path('static/index.json').read_text())}
issues=collections.defaultdict(list)
shared=collections.Counter()
hashes=[collections.defaultdict(list) for i in range(3)]
metrics=collections.defaultdict(list)
groups=collections.Counter()
for f in Path('proof').glob('V*.json'):
 d=json.loads(f.read_text());k=f.stem;groups[a[k]['group']]+=1
 if d['issues'] or len(d['layouts'])!=3:issues['load'].append(k)
 if d.get('delta',0)<=0:issues['still'].append(k)
 metrics['delta'].append(d.get('delta',0))
 for i,r in enumerate(d['layouts']):
    u=r['unmount']
    if u['raf']:issues['raf'].append(k)
    if u['contexts']:
        if a[k]['collection']in ('Cast letters','Constellation') and u['contexts']==1:shared[a[k]['collection']]+=1
        else:issues['gl'].append(k)
    if r['gl'] and r['ratio']<.6:issues['ratio'].append(k)
    if r['short']:issues['small'].append(k)
    if r['overflow']>0:issues['overflow'].append(k)
    if r['spread']<2:issues['blank'].append(k)
    if u['cls']>.05:issues['shift'].append(k)
    metrics['spread'].append(r['spread']);metrics['CLS'].append(u['cls'])
    hashes[i][r['hash']].append(k)
print(groups,shared,{k:len(v) for k,v in issues.items()})
for k,v in issues.items():print(k,list(set(v))[:6])
for m,v in metrics.items():print(m,len(v),min(v),max(v))
for z in hashes:print(len(z),[v[:4] for v in z.values() if len(v)>1][:4])
Path('retry.txt').write_text(','.join(sorted(set(sum(issues.values(),[])))))

