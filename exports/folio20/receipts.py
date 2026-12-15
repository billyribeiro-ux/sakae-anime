from pathlib import Path
import json,hashlib,zipfile
site=Path('build')
read=lambda name:json.loads(Path(name).read_text())
chosen=read(site/'selection.json')
lookup=read(site/'digest.json')
with zipfile.ZipFile(site/('Distinct'+str(len(chosen['ids']))+'.zip'),'w',compression=zipfile.ZIP_DEFLATED) as z:
 for k in chosen['ids']:
    score=site/'scenes'/(k+'.json')
    assert hashlib.sha256(score.read_bytes()).hexdigest()==lookup[k]['file']
    z.write(score,'scenes/'+score.name)
with zipfile.ZipFile(site/('Distinct'+str(len(chosen['ids']))+'.zip')) as z:
 assert len(z.namelist())==len(chosen["ids"]) and z.testzip() is None
with zipfile.ZipFile(site/'Verification.zip','w',compression=zipfile.ZIP_DEFLATED) as z:
 for f in ['reduce.cjs','reduce.json','gallery.cjs','http.cjs','review.py','compare.py','selection.py','probe.cjs','autofix.json','final-gallery.log','finalbuild.log','finalcheck.log','test.log','checks/actions.log','checks/troika.log','compare-final.log','published.log','README.md']:
    z.write(f)
 for n in ['digest.json','matches.json','records.csv','tags.json','selection.json']:z.write(site/n,n)
 z.write('wind-check.cjs')
 for f in Path('checks/wind').glob('*'):
    if f.is_file():z.write(f)
 for f in Path('checks').glob('*.png'):z.write(f)
 for f in Path('.').glob('*.jpg'):z.write(f)
print('ZIPs',[(f.name,f.stat().st_size) for f in site.glob('*.zip')])

