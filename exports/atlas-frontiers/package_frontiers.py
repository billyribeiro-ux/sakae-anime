from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED,ZIP_STORED
import hashlib
out=Path('build/frontiers.zip')
out.parent.mkdir(exist_ok=True)
files=[]
for d in ('src','static','edition/_app'):
 files.extend(p for p in Path(d).rglob('*') if p.is_file() and not p.name.startswith('.'))
files.extend(Path(p) for p in ('edition/index.html','edition/200.html','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','tsconfig.json','vite.config.ts','preview.ts','README.md','films.cjs','subjects.txt','menu.py','bloom.py','package_frontiers.py','evidence.py','verify.cjs','interactions.cjs','smoke.cjs','autofix.py','autofix.json','audit/gallery-checks.json'))
with ZipFile(out.with_suffix('.part'),'w') as z:
 for p in sorted(files):
  z.write(p,'frontiers/'+str(p),compress_type=ZIP_STORED if p.suffix in ('.jpg','.webm','.woff2') else ZIP_DEFLATED)
with ZipFile(out.with_suffix('.part')) as z:
 assert z.testzip() is None
out.with_suffix('.part').replace(out)
print(len(files),out.stat().st_size,hashlib.sha256(out.read_bytes()).hexdigest())
