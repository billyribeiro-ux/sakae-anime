from vectors import *
from concurrent.futures import ThreadPoolExecutor
from collections import Counter
import time
pool=ThreadPoolExecutor(4)
catalog={q['id']:t for t in teams for q in json.load(open(t+'/quota.json'))}
archive=[r['id']for r,d in oldrows]
cachev={}
def scan():
 def good(k):
    t=catalog[k]
    f=Path(t)/'qa'/(k+'.json')
    return f.exists() and not json.loads(f.read_text())['errors']
 rows=[k for k in catalog if good(k)]
 print(time.strftime('%H:%M:%S'),len(rows),flush=True)
 if not rows:return
 names=archive+rows
 flags={};scores={};worst={}
 for mode,suffix in [('desktop',''),('phone','-m')]:
    def read(k):
        f=Path(catalog[k])/'thumbs'/(k+suffix+'.webp')
        mtime=f.stat().st_mtime_ns
        if f not in cachev or cachev[f][0]!=mtime:cachev[f]=(mtime,encode(f))
        return cachev[f][1]
    x=np.stack(list(pool.map(read,rows)))
    full=np.concatenate([np.load('old-'+mode+'.npy'),x])
    high=0
    for a in range(0,len(x),256):
        xx=x[a:a+256]@full.T
        for i,z in enumerate(xx):
            k=rows[a+i]
            z[a+i+len(archive)]=-1
            m=int(z.argmax())
            high=max(high,float(z[m]))
            scores.setdefault(k,{})[mode]=[names[m],float(z[m])]
            for j in np.flatnonzero(z[:a+i+len(archive)]>.85):
                pair=k+' '+names[j]
                flags.setdefault(pair,{})[mode]=float(z[j])
    worst[mode]=high
 degree=Counter(k for pair in flags for k in pair.split() if k in catalog)
 graph={k:[]for k in degree}
 for pair in flags:
    i,j=pair.split()
    if i in graph:graph[i].append(j)
    if j in graph:graph[j].append(i)
 fix=[]
 while degree and degree.most_common(1)[0][1]>0:
    k=degree.most_common(1)[0][0]
    fix.append(k)
    for j in graph[k]:
        if j in degree:degree[j]-=1
    del degree[k]
 for t in teams:
    Path(t+'/similar.txt').write_text('\n'.join(k for k in fix if catalog[k]==t))
 print(time.strftime('%H:%M:%S'),worst,len(flags),'pairs',Counter(catalog[k]for k in fix),flush=True)
 for f,data in [('flags',flags),('nearest',scores)]:
    p=Path(f+'.tmp');p.write_text(json.dumps(data));p.replace(f+'.json')
if __name__=='__main__':
 while True:
    try:scan()
    except Exception as e:
        if 'watch' not in sys.argv:raise
        print(e)
    if 'watch' not in sys.argv or Path('finishScan').exists():break
    time.sleep(10)
