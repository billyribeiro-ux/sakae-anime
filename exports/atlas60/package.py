import sys,zipfile,hashlib
from pathlib import Path
site=Path("build")
source=sys.argv[1]=='source'
label='Atlas-source' if source else 'Verification'
archive=site/(label+'.zip')
temp=Path(label+'.partial')
def add(f):
 if f.is_file() and f.name!='.DS_Store' and '__pycache__' not in f.parts:
    z.write(f,str(f),compress_type=zipfile.ZIP_STORED if f.suffix in {'.webp','.jpg','.zip','.woff2'} else zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(temp,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=2) as z:
 if source:
    for d in ['src','static','build']:
        for f in Path(d).rglob('*'):
            if f.name not in ['Atlas-source.zip','Verification.zip']:add(f)
    for f in Path('.').iterdir():
        if f.suffix in {'.sh','.command','.ts','.py','.json','.yaml','.cjs','.md','.html'} and f.name!='app.py':add(f)
 else:
    for f in Path('audit').iterdir():
        if f.suffix in {'.json','.jpg'} or f.stem in 'navigation comparison wheel rest http1 final-http report publish sheets reactions studio atelier gpu af check sync tests types release distance catalog'.split() and f.suffix=='.log':add(f)
    for f in ['records.csv','similarity.json','summary.json','range.json','baseline.json','wheel.json']:add(site/f)
    for f in Path('.').iterdir():
        if f.suffix in {'.py','.cjs','.md'} and f.name!='app.py' or f.name=='autofix.json':add(f)
with zipfile.ZipFile(temp) as z:
 assert len(z.namelist())==len(set(z.namelist()))
 assert z.testzip() is None
 print('verified',len(z.namelist()),'entries',temp.stat().st_size,flush=True)
temp.replace(archive)
with archive.open("rb") as f:
 h=hashlib.sha256()
 for b in iter(lambda:f.read(65536),b''):h.update(b)
 print(h.hexdigest(),archive)
