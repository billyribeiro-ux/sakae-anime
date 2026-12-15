from pathlib import Path
import json,runpy,hashlib,zipfile,collections,random,os
dump=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
site=Path('build')
groups=['fluid transport compute splats rig fracture flock volume material engines','fashion auto architecture product type titles surreal character museum story','scroll morph spatial enterprise audio gestures data navigation adaptive fusion']
by=collections.defaultdict(list)
for folder in ['prism','atelier','studio','director']:
 for w in runpy.run_path('src/lib/'+folder+'/generate.py')['works']():
    w['group']=folder
    by[w['category']].append(w)
assert set(by)==set(' '.join(groups).split()),list(by)
used=set();fingerprints=set();index=[];collectionset=set()
for v,g in enumerate(groups,4):
 n=(v-1)*10000
 with zipfile.ZipFile(site/('Volume-'+str(v)+'.zip'),'w',compression=zipfile.ZIP_DEFLATED,compresslevel=4)as z:
    for c in g.split():
        assert len(by[c])==1000
        sizes=collections.Counter(w['collection']for w in by[c])
        assert len(sizes)==50 and set(sizes.values())=={20},(c,len(sizes))
        assert collectionset.isdisjoint(sizes),c
        collectionset.update(sizes)
        for w in by[c]:
            n+=1;k='A'+str(n)
            if w['title'].casefold()in used:w['title']+=' · '+w['collection']
            assert w['title'].casefold()not in used,(k,w['title'])
            used.add(w['title'].casefold())
            assert 15<=w['duration']<=60
            sig=hashlib.sha256(dump({a:b for a,b in w.items()if a not in ('seed','title','description','tags','collection','subject','theme','name','formName')}).encode()).digest()
            assert sig not in fingerprints,k
            fingerprints.add(sig)
            w.update(id=k,volume=v)
            path=site/'scores'/k[1:3]/(k+'.json')
            path.parent.mkdir(exist_ok=True,parents=True)
            data=dump(w)
            if not path.exists()or path.read_text()!=data:path.write_text(data)
            z.writestr('scenes/'+path.name,data)
            index.append({field:w[field]for field in ('id','title','collection','category','group','duration','tags','volume')})
 print(v,n,flush=True)
assert len(fingerprints)==len(used)==30000 and len(collectionset)==1500
(site/'current.json').write_text(dump(index))
print('Verified 30,000 distinct titles, configurations, 1,500 collections of 20 each')

