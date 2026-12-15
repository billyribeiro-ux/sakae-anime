from pathlib import Path
import runpy,json,hashlib,collections,random
dump=lambda x:json.dumps(x,separators=(',',':'),ensure_ascii=False)
site=Path('build')
def load(p):return json.loads(Path(p).read_text())
existing=set()
for file in ['prior','current']:
    src=Path('../atlas60/build')/(file+'.json')
    if src.exists():existing.update(x['title'].casefold()for x in load(src))
Path('audit').mkdir(exist_ok=True)
allrows=[]; seen=set(); fingerprints=set();counts=collections.Counter();shots=set();briefs=set()
from library import directions,motifs
import os
only=os.environ.get("FOLIO_ONLY")
import sys
if len(sys.argv)>1:directions=directions[:int(sys.argv[1])]
transitions=['iris','blinds','cutaway','dissolve','slide','curtain','bands','aperture','fan','fold']
for j,group in enumerate(directions):
    if only and only!=group:continue
    rows=list(runpy.run_path('src/lib/'+group+'/generate.py')['projects']())
    assert len(rows)==2500
    for i,row in enumerate(rows):
        key=row['title'].strip().casefold()
        assert key not in seen and key not in existing,key
        seen.add(key)
        briefs.add(row['brief'])
        code=hashlib.sha256(dump({k:v for k,v in row.items()if k not in ['brief','title','seed','colors','series','action','scenes']}).encode()).hexdigest()
        assert code not in fingerprints, (group,key)
        fingerprints.add(code)
        n=j*2500+i+1
        id='E%05d'%n
        row.update(id=id,division=group)
        assert 4<=len(row['scenes'])<=6
        rng=random.Random(543839+n)
        cuts=rng.sample(transitions,len(row['scenes']))
        if id=='E00425':
            cuts=['dissolve']*len(cuts)
            row['tracking']=True
        for h,s in enumerate(row['scenes']):
            assert 4<=s['seconds']<=12
            s.update(cut=cuts[h],blend=rng.randrange(85,145)*.01)
            if group in motifs:
                s['cut']='dissolve' if h==len(cuts)-1 else ['iris','curtain','cutaway','aperture','fan'][h%5]
                if h!=len(cuts)-1:s['motif']=motifs[group][(h+i)%2]
                s['blend']=rng.randrange(104,139)/100
            shots.add(dump(s))
        counts[len(row['scenes'])]+=1
        row['duration']=sum(s['seconds']for s in row['scenes'])
        allrows.append(row)
print('projects, briefs, counts, shots:',len(allrows),len(briefs),counts,len(shots),flush=True)
assert len(shots)==sum(k*v for k,v in counts.items())
assert len(briefs)==len(allrows)
if only:
    assert len(allrows)==2500
    Path('audit/next60/'+only+'.json').write_text(dump(allrows))
    sys.exit()
base=Path('audit/base40/works.json')
if base.exists():assert base.read_text()==dump(allrows[:40000])
write=Path('audit/works.next');write.write_text(dump(allrows));write.replace('audit/works.json')
for g in directions:
 rows=[x for x in allrows if x['division']==g]
 print(g,len(set(x['series']for x in rows)),sum(len(x['scenes'])for x in rows))
 print(rows[0]['title'],rows[0]['brief'])

