from pathlib import Path
import zipfile,hashlib,json,os
site=Path('build')
checks=json.loads(Path('autofix.json').read_text())
for f in Path('src').rglob('*.svelte'):
 x=checks[str(f)]
 assert x['sig']==hashlib.sha256(f.read_bytes()).hexdigest() and not x['result']['issues'],f
assert not json.loads(Path('player.json').read_text())['errors']
(site/'player.json').write_bytes(Path('player.json').read_bytes())
files=['conductor.cjs','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','tsconfig.json','vite.config.ts','preview.ts','probe.cjs','assemble.py','review.py','compare.py','selection.py','autofix.py','autofix.json','publish.py','package.py','evidence.html','README.md','sensitivity.cjs','player.cjs','http.cjs','media.py','Start-Folio.command','build.sh','player.json','reduced.json']
with zipfile.ZipFile('Source.tmp','w',compression=zipfile.ZIP_DEFLATED,compresslevel=3) as z:
 for f in files:z.write(f)
 for f in Path('src').rglob('*'):
    if f.is_file() and not f.name.startswith('.'):z.write(f)
 for f in site.rglob('*'):
    if not f.is_file() or '_app' in f.parts or f.name in ['Source.zip','index.html','200.html'] or f.name.startswith('.'):continue
    z.write(f,'static/'+str(f.relative_to(site)),compress_type=zipfile.ZIP_DEFLATED if f.suffix in ['.html','.csv','.json']else zipfile.ZIP_STORED)
with zipfile.ZipFile('Source.tmp') as z:
 assert z.testzip() is None
 assert len([n for n in z.namelist() if n.startswith('static/scores/')])==10000
 print(len(z.namelist()),'entries, CRC clean')
os.replace('Source.tmp',site/'Source.zip')
