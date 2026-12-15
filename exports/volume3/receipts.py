from pathlib import Path
import json,hashlib,zipfile,os
site=Path('build')
read=lambda name:json.loads(Path(name).read_text())
chosen=read(site/'selection.json')
lookup=read(site/'digest.json')
assert len(read('../folio20/build/index.json'))==read('../beyond-reality/site/ten/release.json')['navigation']['uniqueCards']==len(lookup)==10000
distinct2543=Path('Distinct2543-'+str(os.getpid())+'.partial')
with zipfile.ZipFile(distinct2543,'w',compression=zipfile.ZIP_DEFLATED) as z:
 for k in chosen['ids']:
    score=site/'scores'/k[1:3]/(k+'.json')
    assert hashlib.sha256(score.read_bytes()).hexdigest()==lookup[k]['file']
    z.write(score,'scenes/'+score.name)
with zipfile.ZipFile(distinct2543) as z:
 assert len(z.namelist())==2543 and z.testzip() is None
verification=Path('Verification-'+str(os.getpid())+'.partial')
with zipfile.ZipFile(verification,'w',compression=zipfile.ZIP_DEFLATED) as z:
 for f in ['sensitivity.cjs','reduced.json','player.cjs','player.json','http.cjs','http.log','review.py','compare.py','selection.py','probe.cjs','autofix.json','navigation.cjs','navigation.json','navigation.log','player.log','release.log','lint.log','test.log','review.log','reduce.log','qa.log','qa2.log','patch.log','dino.log','pub.log','README.md','sheet.log','sheets.cjs']:
    z.write(f)
 for n in ['digest.json','matches.json','records.csv','tags.json','selection.json']:z.write(site/n,n)
 for f in Path('.').glob('*.jpg'):z.write(f)
 for f in ['conductor.cjs','src/orrery.test.ts','conductor-audit/after-test.json','conductor-audit/before-test.json','conductor-audit/tests.log','conductor-audit/before-41.jpg','conductor-audit/after-41.jpg']:z.write(f)
 for f in Path('proof').glob('V*.json'):z.write(f)
with zipfile.ZipFile(verification) as z:
 assert z.testzip() is None
distinct2543.replace(site/'Distinct2543.zip')
verification.replace(site/'Verification.zip')
print('ZIPs',[(f.name,f.stat().st_size) for f in site.glob('*.zip')])
