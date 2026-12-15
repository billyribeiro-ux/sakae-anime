from pathlib import Path
import json,hashlib,csv,zipfile,shutil,collections,os,sys
site=Path('build')
read=lambda f:json.loads(Path(f).read_text())
sha=lambda f:hashlib.sha256(Path(f).read_bytes()).hexdigest()
def place(f,g):
 if g.exists() and sha(g)==sha(f):return
 g.parent.mkdir(parents=True,exist_ok=True)
 shutil.copyfile(f,g)
index=read('static/index.json')
assert len(index)==10000
stats=collections.Counter();hashes=set();tags=collections.Counter()
manifest={}
for e in index:
 k=e['id'];part=k[1:3];proof=Path('proof')/(k+'.json')
 if not proof.exists() and '--stage' in sys.argv:continue
 r=read(proof)
 assert r['id']==k and len(r['layouts'])==3 and r['delta']>0 and not r['issues'],r
 for v in r['layouts']:
    u=v['unmount'];assert v['overflow']==0 and not v['short'] and v['spread']>=2 and u['cls']<=.05 and not u['raf'] and not u['contexts'],(k,v)
    if v['gl']:assert v['ratio']>=.6
    stats['gl']+=int(v['gl']>0)
 tags.update(e['tags'])
 f=Path('images')/(k+'.webp')
 assert sha(f)==r['thumb'],k
 hashes.add(sha(f))
 place(f,site/'thumbs'/part/f.name)
 film=Path('strips')/f.name
 place(film,site/'film'/part/f.name)
 place(proof,site/'checks'/part/proof.name)
 path=site/'scores'/part/proof.name
 assert sha(path)==sha(Path('static/scores')/part/proof.name)==r['score'],k
 manifest[k]=dict(file=sha(path),preview=sha(f),strip=sha(film),proof=sha(proof),delta=r['delta'],cls=max(x['unmount']['cls']for x in r['layouts']),spread=min(x['spread']for x in r['layouts']))
print('Unique images',len(hashes),stats,flush=True)
if '--stage' in sys.argv:sys.exit()
assert len(hashes)==len(manifest)==10000
(site/'digest.json').write_text(json.dumps(manifest))
(site/'tags.json').write_text(json.dumps(tags.most_common()))
with zipfile.ZipFile(site/'Volume-III.zip') as z:
 assert len(z.namelist())==10000
 for k,m in manifest.items():assert hashlib.sha256(z.read('scenes/'+k+'.json')).hexdigest()==m['file']
if '--digest' in sys.argv:sys.exit()
near=read('matches.json')
assert set(near)==set(manifest)
for k,(i,v) in near.items():assert k!=i and i in near and 0<v<=1.00001
high=sum(v>.85 for k,v in near.values())
print('nearest > 0.85',high,collections.Counter(e['category']for e in index if near[e['id']][1]>.85))
for f in ['matches.json','static/selection.json','reduced.json','autofix.json']:
 place(Path(f),site/Path(f).name)
with (site/'records.csv').open('w',newline='')as f:
 w=csv.writer(f)
 w.writerow(['id','title','collection','discipline','renderer','tags','url',*manifest[index[0]['id']],'nearest','cosine'])
 for r in index:
    k=r['id']
    w.writerow([k,r['title'],r['collection'],r['category'],r['group'],' | '.join(r['tags']),'http://127.0.0.1:4322/?scene='+k,*manifest[k].values(),*near[k]])
selection=read('static/selection.json')
sub=set(selection['ids'])
print('Selected',len(sub),selection['peak'])
# Keep every title on its original page, leading with a range of visual treatments.
order=[]
for i in range(0,10000,40):
 page=index[i:i+40]
 groups=collections.defaultdict(list)
 for r in page:groups[r['category']].append(r)
 for group in groups.values():group.sort(key=lambda r:(r['id'] not in sub,near[r['id']][1]))
 for r in page:order.append(groups[r['category']].pop(0))
assert len(set(r['id']for r in order))==10000
(site/'index.json').write_text(json.dumps(order,separators=(',',':'),ensure_ascii=False))
print('Start',[(r['id'],r['title'],r['collection']) for r in order[:10]])
html=Path('evidence.html').read_text().replace('COUNT_HERE',format(len(sub),',')).replace('PEAK_HERE',format(selection['peak'],'.6f')).replace('COLLECTION_HERE',str(len(set(r['collection']for r in index if r['id']in sub)))).replace('CLS_HERE',str(max(m['cls'] for m in manifest.values()))).replace('GL_HERE',format(stats['gl'],','))
(site/'evidence.html').write_text(html)
