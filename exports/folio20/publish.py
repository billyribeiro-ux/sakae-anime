from pathlib import Path
import json,hashlib,csv,zipfile,shutil,collections,os
root=Path(__file__).parent
site=root/'build'
read=lambda f:json.loads(Path(f).read_text())
sha=lambda f:hashlib.sha256(Path(f).read_bytes()).hexdigest()
def place(f,g):
 if g.exists() and sha(g)==sha(f):return
 shutil.copyfile(f,g)
index=read('static/index.json')
settled=read('settled.json')
assert len(index)==10000
stats=collections.Counter();hashes=set();tags=collections.Counter()
for d in ['thumbs','film','checks']:(site/d).mkdir(exist_ok=True)
manifest={}
for e in index:
 k=e['id'];r=read('proof/'+k+'.json')
 assert r['id']==k and len(r['layouts'])==3 and r['delta']>0 and not r['issues'],r
 for v in r['layouts']:
    u=v['unmount'];assert v['overflow']==0 and not v['short'] and v['spread']>=2 and u['cls']<=.05 and not u['raf']
    if v['gl']:assert v['ratio']>=.6
    if u['contexts']:assert u['contexts']==1 and e['collection'] in ['Cast letters','Constellation']
    stats['shared']+=u['contexts']
    stats['gl']+=int(v['gl']>0)
 tags.update(e['tags'])
 f=Path('images')/(k+'.webp')
 assert sha(f)==r['thumb']
 if k in settled:
    f=Path('settled')/(k+'.webp')
    assert sha(f)==settled[k]
 hashes.add(sha(f))
 place(f,site/'thumbs'/f.name)
 film=Path('strips')/f.name
 place(film,site/'film'/f.name)
 place(Path('proof')/(k+'.json'),site/'checks'/(k+'.json'))
 path=site/'scenes'/(k+'.json')
 assert sha(path)==sha(Path('static/scenes')/path.name)
 manifest[k]=dict(file=sha(path),preview=sha(f),strip=sha(film),proof=sha(site/'checks'/(k+'.json')),delta=r['delta'],cls=max(x['unmount']['cls']for x in r['layouts']),spread=min(x['spread']for x in r['layouts']))
print('Unique images',len(hashes),stats,flush=True)
assert len(hashes)==10000
(site/'digest.json').write_text(json.dumps(manifest))
(site/'tags.json').write_text(json.dumps(tags.most_common()))
with zipfile.ZipFile(site/'Folio20.zip') as z:
 assert len(z.namelist())==10000
 for k,m in manifest.items():assert hashlib.sha256(z.read('scenes/'+k+'.json')).hexdigest()==m['file']
if Path('static/selection.json').exists():place(Path('static/selection.json'),site/'selection.json')
if Path('matches.json').exists():
 near=read('matches.json')
 assert set(near)==set(manifest)
 for k,(i,v) in near.items():assert k!=i and i in near and 0<v<=1.00001
 high=sum(v>.85 for k,v in near.values())
 print('nearest > 0.85',high,collections.Counter(e['group']for e in index if near[e['id']][1]>.85))
 (site/'matches.json').write_text(json.dumps(near))
 with (site/'records.csv').open('w',newline='')as f:
    w=csv.writer(f)
    w.writerow(['id','title','collection','group','tags','url',*manifest[index[0]['id']],'nearest','cosine'])
    for r in index:
        k=r['id']
        w.writerow([k,r['title'],r['collection'],r['group'],' | '.join(r['tags']),'http://127.0.0.1:4321/?scene='+k,*manifest[k].values(),*near[k]])
 # Four balanced sequences in which visually remote studies lead each collection.
 pools=collections.defaultdict(lambda:collections.defaultdict(list))
 for e in index:pools[e['group']][e['collection']].append(e)
 for d in pools.values():
    for c,arr in d.items():arr.sort(key=lambda e:near[e['id']][1])
 order=[]
 for n in range(2500):
    for g,d in pools.items():
        keys=list(d);i=n%len(keys);j=n//len(keys)
        order.append(d[keys[(i*7+j*3)%len(keys)]][j])
 assert len(set(r['id']for r in order))==10000
 (site/'index.json').write_text(json.dumps(order,separators=(',',':'),ensure_ascii=False))
 print('Start',[(r['title'],r['collection']) for r in order[:8]])
if Path('evidence.html').exists():place(Path('evidence.html'),site/'evidence.html')

with zipfile.ZipFile(site/'Source.zip','w',compression=zipfile.ZIP_DEFLATED) as z:
 for d in ('src','static','tools'):
    for f in Path(d).rglob('*'):
        if f.is_file() and f.suffix!='.zip' and f.name!='index.json':z.write(f)
 for f in ['package.json','pnpm-lock.yaml','pnpm-workspace.yaml','tsconfig.json','vite.config.ts','preview.ts','probe.cjs','assemble.py','review.py','compare.py','selection.py','autofix.py','autofix.json','publish.py','evidence.html','README.md']:
    if Path(f).exists():z.write(f)
 for folder in ('thumbs','film','checks'):
    for f in (site/folder).iterdir():z.write(f,'static/'+folder+'/'+f.name,compress_type=zipfile.ZIP_STORED if folder!='checks' else zipfile.ZIP_DEFLATED)
 for f in ['index.json','matches.json','tags.json','digest.json','records.csv','Folio20.zip','evidence.html']:z.write(site/f,'static/'+f)
