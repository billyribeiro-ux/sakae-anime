import json,zipfile,sys,os,hashlib
from pathlib import Path
from library import directions,new
root=Path('build')
rows=json.loads(Path('audit/works.json').read_bytes())
def archive(name,files):
 tmp=Path(name+'.partial')
 with zipfile.ZipFile(tmp,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=3)as z:
    for f,label in files:
      z.write(f,label,compress_type=zipfile.ZIP_STORED if f.suffix in {'.webp','.jpg','.woff2'}else zipfile.ZIP_DEFLATED)
 with zipfile.ZipFile(tmp) as z:
    assert z.testzip() is None
    assert len(z.namelist())==len(set(z.namelist()))==len(files)
 print(name,len(files),tmp.stat().st_size,flush=True)
 tmp.replace(root/(name+'.zip'))
if sys.argv[1] in ('media','base','extend'):
 chunk={'base':rows[:40000],'extend':rows[40000:],'media':rows}[sys.argv[1]]
 tmp=Path('media.partial')
 with zipfile.ZipFile(tmp,'a' if sys.argv[1]=='extend' else 'w',compression=zipfile.ZIP_DEFLATED,compresslevel=3)as z:
    for kind in ['projects','covers','strips']:
       for row in chunk:
          k=row['id']
          for suffix in (['html','json'] if kind=='projects' else ['webp']):
             f=root/kind/k[1:3]/(k+'.'+suffix)
             z.write(f,str(f),compress_type=zipfile.ZIP_STORED if suffix=='webp' else zipfile.ZIP_DEFLATED)
       print(kind,len(chunk),flush=True)
 sys.exit()
if sys.argv[1] in ('projects','latest','groups','combined','bundle'):
 complete=sys.argv[1]=='projects'
 allfiles=[]
 for name in directions:
    files=[]
    for row in rows:
      if row['division']!=name:continue
      k=row['id']
      for f in [k+'.html',k+'.json']:
        files.append((root/'projects'/k[1:3]/f,name+'/'+k+'/'+f))
    assert len(files)==5000
    if complete or (name in new and sys.argv[1]=='latest') or (sys.argv[1]=='groups' and name in sys.argv[2:]):archive(name,files)
    allfiles.extend(files)
 if sys.argv[1]=='bundle':
    packs={'10k-projects':allfiles[:20000],'new-10k':allfiles[20000:40000],'20k-projects':allfiles[:40000],'third-20k':allfiles[40000:80000],'new-20k':allfiles[80000:],'40k-projects':allfiles[:80000],'60k-projects':allfiles}
    for label in sys.argv[2:]:archive(label,packs[label])
    sys.exit()
 if complete:
    archive('10k-projects',allfiles[:20000])
    archive('new-10k',allfiles[20000:40000])
    archive('20k-projects',allfiles[:40000])
 if sys.argv[1]!='groups':
    archive('new-20k',allfiles[80000:])
    archive('60k-projects',allfiles)
    if complete:
      archive('third-20k',allfiles[40000:80000])
      archive('40k-projects',allfiles[:80000])
else:
 receipt=[(p,str(p))for p in Path('audit').iterdir() if p.suffix in {'.jpg','.log','.json'} and p.name not in {'docs.json','works.json','first-similar.json','http-archives.json'}]
 receipt.extend((root/f,f) for f in ['projects.csv','checks.json','similar.json','visual.json'])
 receipt.extend((Path(f),f) for f in ['autofix.json','check.cjs','proof.cjs','tour.cjs','tyenn-motion.cjs','tyenn-loop.cjs','tyenn.cjs','views.cjs','scores.cjs','games.cjs','continuity.cjs','proofsheet.cjs','inspect-cues.cjs','seek.cjs','audit/refresh.py','resample.cjs','compare-cuts.cjs','transition-check.cjs','debris-check.cjs','audit/soft/geology-before.js','audit/validate.py','audit/serve-check.cjs','coverage.py','visual.py','README.md'])
 receipt.extend((f,str(f)) for f in Path("audit/next60").glob("*.jpg"))
 baseline=Path('audit/first/E00425.html')
 if baseline.exists():receipt.append((baseline,str(baseline)))
 if sys.argv[1] not in ('source-only','finish'):archive('Verification',receipt)
 if sys.argv[1]=='receipts':
    with (root/'SHA256SUMS.txt').open('w') as f:
       for a in sorted(root.glob('*.zip')):
         h=hashlib.sha256()
         with a.open('rb')as b:
            for block in iter(lambda:b.read(1048576),b''):h.update(block)
         print(h.hexdigest(),a.name,file=f)
    sys.exit()
 files=[]
 files.append((Path('audit/works.json'),'audit/works.json'))
 files.append((Path('audit/soft/geology-before.js'),'audit/soft/geology-before.js'))
 for p in Path('.').iterdir():
    if p.is_file() and p.suffix in {'.ts','.json','.html','.py','.cjs','.yaml','.sh','.command','.md'} and p.name!='BRIEF.md':files.append((p,str(p)))
 for d in ['static','src','build']:
    for p in Path(d).rglob('*'):
       if sys.argv[1]=='finish' and d=='build' and p.parts[1] in ('projects','covers','strips'):continue
       if p.is_file() and p.suffix not in {'.zip','.pyc'} and not p.name.startswith('.') and p.name!='SHA256SUMS.txt':files.append((p,str(p)))
 if sys.argv[1]=='finish':
    tmp=Path('media.partial')
    assert tmp.is_file()
    with zipfile.ZipFile(tmp,'a',compression=zipfile.ZIP_DEFLATED,compresslevel=3) as z:
       assert len(z.namelist())==4*len(rows)
       for f,label in files:z.write(f,label)
    with zipfile.ZipFile(tmp)as z:
       assert len(z.namelist())==len(set(z.namelist()))==len(files)+4*len(rows)
       assert z.testzip() is None
       print('Source',len(z.namelist()),tmp.stat().st_size,flush=True)
    tmp.replace(root/'Source.zip')
 else:archive('Source',files)
 if sys.argv[1] in ('source-only','finish'):sys.exit()
 with (root/'SHA256SUMS.txt').open('w') as f:
    for a in sorted(root.glob('*.zip')):
        h=hashlib.sha256()
        with a.open('rb')as b:
            for block in iter(lambda:b.read(65536),b''):h.update(block)
        print(h.hexdigest(),a.name,file=f)

