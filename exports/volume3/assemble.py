from pathlib import Path
from collections import Counter,defaultdict
import json,hashlib,random,zipfile
root=Path(__file__).resolve().parent
quota=dict(cinema=1250,shader=1250,simulation=1000,scroll=1250,art=1000,film=1000,enterprise=1000,spatial=750,audio=750,gesture=750)
catalog=[]
seen=set()
forms=set()
source=defaultdict(lambda:defaultdict(list))
for group in ('kinema','flux','reel','craft'):
 data=json.loads((root/'src/lib'/group/'works.json').read_text())
 for i,w in enumerate(data):
    k='V'+str(20001+len(catalog))
    if w['title'].lower()in seen:w['title']+=' · '+w['collection']
    assert 15<=w['duration']<=60,(k,w['duration'])
    seen.add(w['title'].lower())
    forms.add(hashlib.sha256(json.dumps({a:b for a,b in w.items()if a not in ['title','description','tags','seed','collection']},sort_keys=True).encode()).digest())
    w.update(id=k,group=group)
    source[w['category']][w['collection']].append(w)
    catalog.append(w)
assert len(seen)==len(forms)==len(catalog)==10000
assert Counter(r['category']for r in catalog)==quota
print('distinct configurations',len(forms),'collections',sum(map(len,source.values())))
out=root/'static'
out.mkdir(exist_ok=True)
with zipfile.ZipFile(out/'Volume-III.zip','w',zipfile.ZIP_DEFLATED) as z:
 for w in catalog:
    k=w['id']
    p=out/'scores'/k[1:3]/(k+'.json')
    p.parent.mkdir(exist_ok=True,parents=True)
    t=json.dumps(w,ensure_ascii=False,separators=(',',':'))
    if not p.exists()or p.read_text()!=t:p.write_text(t)
    z.writestr('scenes/'+p.name,t)
def sequence():
 rng=random.Random(873)
 buckets={}
 for cat in quota:
    sets=list(source[cat].values())
    for pool in sets:rng.shuffle(pool)
    buckets[cat]=[]
    for j in range(50):
        rng.shuffle(sets)
        buckets[cat].extend(pool[j] for pool in sets)
 for page in range(250):
    for round in range(5):
        for j,cat in enumerate(['cinema','scroll','art','shader','enterprise','film','audio','gesture','spatial','simulation']):
            if (round+j+page)%5 < quota[cat]//250:yield buckets[cat].pop()
rows=[{k:w[k]for k in ('id','title','group','category','collection','tags','duration')} for w in sequence()]
assert len(set(w['id']for w in rows))==10000
(out/'index.json').write_text(json.dumps(rows,separators=(',',':'),ensure_ascii=False))
print(Counter(w['category'] for w in rows))

