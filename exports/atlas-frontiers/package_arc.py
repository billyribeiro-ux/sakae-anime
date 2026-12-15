from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED,ZIP_STORED
import hashlib
out=Path('build/arc.zip')
files=[p for d in ('src','static','edition/_app') for p in Path(d).rglob('*') if p.is_file() and not p.name.startswith('.')]
files.extend(Path(p) for p in ('edition/index.html','edition/200.html','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','tsconfig.json','vite.config.ts','preview.ts','README.md','films.cjs','subjects.txt','menu.py','bloom.py','rig.py','series.txt','arc_titles.txt','package_arc.py','arc_check.cjs','arc_films.py','arc_report.py','probe_arc.py','autofix.py','autofix.json','audit/next/recheck.json','audit/next/recheck.cjs','audit/catalog.json'))
with ZipFile(out.with_suffix('.part'),'w') as z:
 for p in sorted(files):
  z.write(p,'arc/'+str(p),compress_type=ZIP_STORED if p.suffix in ('.jpg','.webm','.woff2') else ZIP_DEFLATED)
with ZipFile(out.with_suffix('.part')) as z:
 assert z.testzip() is None
out.with_suffix('.part').replace(out)
with out.open('rb') as f:
 sig=hashlib.file_digest(f,'sha256').hexdigest()
print(len(files),out.stat().st_size,sig)
Path('build/arc.sha256').write_text(sig+'  arc.zip\n')
