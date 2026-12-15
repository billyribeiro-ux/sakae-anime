from pathlib import Path
import json,hashlib,shutil,csv,collections,zipfile,os,sys
site=Path('build')
logs=Path('checks/wind')
def load(f):return json.loads(Path(f).read_text())
def sha(f):return hashlib.sha256(Path(f).read_bytes()).hexdigest()
changed=set((logs/'ids.txt').read_text().split(','))
digest=load(site/'digest.json')
rows={e['id']:e for e in load(site/'index.json')}
near=load('matches.json')
old=load(site/'selection.json')['ids']
for k in changed:
 r=load('proof/'+k+'.json')
 assert r['delta']>0 and not r['issues'] and len(r['layouts'])==3
 for layout in r['layouts']:
    t=layout['unmount']
    assert not layout['overflow'] and not layout['short'] and t['cls']<=.05 and not t['raf'] and not t['contexts'] and layout['spread']>=2
 assert r['thumb']==sha('images/'+k+'.webp')
 digest[k].update(preview=r['thumb'],strip=sha('strips/'+k+'.webp'),proof=sha('proof/'+k+'.json'),delta=r['delta'],cls=max(x['unmount']['cls'] for x in r['layouts']),spread=min(x['spread'] for x in r['layouts']))
if '--select' in sys.argv:
 import numpy as np
 ids=list(digest)
 vec=np.stack([np.load('features/'+digest[k]['preview']+'.npy')for k in ids])
 pos={k:i for i,k in enumerate(ids)}
 keep=set(old)-changed
 mx=np.zeros(len(ids))
 for a in range(0,len(ids),250):mx[a:a+250]=(vec[a:a+250]@vec[[pos[k]for k in keep]].T).max(axis=1)
 def add(k):
    keep.add(k)
    np.maximum(mx,vec@vec[pos[k]],out=mx)
 available=[k for k in ids if mx[pos[k]]<=.84999]
 missing=set(rows[k]['collection']for k in ids)-set(rows[k]['collection']for k in keep)
 print('keep',len(keep),'available',len(available),'missing',missing)
 for c in sorted(missing):
    can=[k for k in available if rows[k]['collection']==c and mx[pos[k]]<=.84999]
    if can:add(min(can,key=lambda k:(k not in old,near[k][1])))
 for k in sorted(available,key=lambda k:(k not in old,rows[k]['group']!='workflow',near[k][1])):
    if len(keep)>=len(old):break
    if mx[pos[k]]<=.84999:add(k)
 chosen=[k for k in old if k in keep]+sorted(keep-set(old))
 x=vec[[pos[k]for k in chosen]]
 peak=float((x@x.T-np.eye(len(x))).max())
 print('selection',len(chosen),peak,len(set(rows[k]['collection']for k in chosen)),collections.Counter(rows[k]['group']for k in chosen),len(set(old)-keep),'replacements')
 print('closest',max(near.items(),key=lambda p:p[1][1]))
 (logs/'selection.json').write_text(json.dumps(dict(ids=chosen,peak=peak)))
 sys.exit()

selection=load(logs/'selection.json')
assert len(selection['ids'])==3358 and selection['peak']<.85
assert len(set(rows[k]['collection'] for k in selection['ids']))==95
assert set(near)==set(digest)
for k in changed:
 for base,target,ext in [('images','thumbs','.webp'),('proof','checks','.json'),('strips','film','.webp')]:
    shutil.copyfile(Path(base)/(k+ext),site/target/(k+ext))
for target in ['static','build']:shutil.copyfile(logs/'selection.json',Path(target)/'selection.json')
for f in ['matches.json','evidence.html']:shutil.copyfile(f,site/f)
(site/'digest.json').write_text(json.dumps(digest))
with (site/'records.csv').open('w',newline='') as f:
 w=csv.writer(f)
 w.writerow(['id','title','collection','group','tags','url',*digest['F14912'],'nearest','cosine'])
 for k,r in rows.items():
    w.writerow([k,r['title'],r['collection'],r['group'],' | '.join(r['tags']),'http://127.0.0.1:4321/?scene='+k,*digest[k].values(),*near[k]])
affected={'src/lib/workflow/Data.svelte','src/routes/+page.svelte','README.md','autofix.json','evidence.html','wind-check.cjs'}
replace={f:Path(f) for f in affected}
for f in ['selection.json','evidence.html','matches.json','digest.json','records.csv']:replace['static/'+f]=site/f
for k in changed:
 for group,suffix in [('thumbs','.webp'),('checks','.json'),('film','.webp')]:
    p=group+'/'+k+suffix
    replace['static/'+p]=site/p
with zipfile.ZipFile(site/'Source.zip') as src,zipfile.ZipFile('WindSource.tmp','w',compression=zipfile.ZIP_DEFLATED,compresslevel=3) as out:
 for rec in src.infolist():
    if rec.filename not in replace:out.writestr(rec.filename,src.read(rec),compress_type=rec.compress_type)
 for name,path in replace.items():out.write(path,name,compress_type=zipfile.ZIP_STORED if name.endswith('.webp')else zipfile.ZIP_DEFLATED)
with zipfile.ZipFile('WindSource.tmp') as z:
 assert z.testzip() is None
 for name,path in replace.items():assert z.read(name)==path.read_bytes()
os.replace('WindSource.tmp',site/'Source.zip')
print('Refreshed and verified',len(changed),'renders')
