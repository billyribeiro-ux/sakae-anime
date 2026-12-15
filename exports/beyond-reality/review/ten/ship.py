from balance import *
from gallery import gallery
import tarfile
review=site.parent/'review/ten'
review.mkdir(exist_ok=True)
builddir=base/'show/app/build'
def guards():
 n,p,modules=load()
 assert json.load(open('manifest.json'))==n+archive
 assert not json.load(open('issues.json'))
 assert not json.load(open('flags.json'))
 close=json.load(open('nearest.json'))
 assert len(close)==5200
 af=json.load(open('af.json'))
 for f in [Path('qa.svelte'),Path('player.svelte'),Path('studio/app/src/routes/+layout.svelte')]+[f for j in modules for f in Path(j+'/src').glob('*.svelte')]:
    assert hashlib.sha256(f.read_bytes()).hexdigest()==af[str(f)]['sig'],f
    assert not af[str(f)]['result']['issues'],f
 assert 'Wrote site to "build"' in Path('show/log').read_text()
 print('Source and similarity checks passed',len(n),len(modules),len(close),flush=True)
def prepare():
 new,plans,modules=load()
 nearest=json.loads(Path('nearest.json').read_text())
 for d in ['qa','scores','source']:(out/d).mkdir(exist_ok=True)
 for j in modules:
    dest=out/'source'/group(j)
    dest.mkdir(exist_ok=True)
    for src in Path(j+'/src').iterdir():
       if src.name=='works.json':continue
       put(dest/(src.name+'.txt'),src.read_text())
 for r in new:
    k=r['id'];t,j,i,w=plans[k]
    report=json.loads(Path(t+'/qa/'+k+'.json').read_text())
    transfer(t,k)
    report.update(closest=nearest.get(k),renderer=group(j))
    put(out/'qa'/(k+'.json'),json.dumps(report,indent=1))
    put(out/'scores'/(k+'.json'),json.dumps(dict(id=k,renderer=group(j),index=i,visualWorld=r['world'],score=w),ensure_ascii=False,indent=1))
 views()
 gallery()
 print('Reference pages and previews ready',flush=True)
def ship():
 guards()
 prepare()
 for f in (builddir/'_app').rglob('*'):
    if f.is_file():
       target=site/f.relative_to(builddir)
       target.parent.mkdir(parents=True,exist_ok=True)
       if target.exists() and target.read_bytes()==f.read_bytes():continue
       tmp=target.with_suffix(target.suffix+'.part');shutil.copy2(f,tmp);tmp.replace(target)
 for name in ['200.html','index.html']:put(site/name,(builddir/'200.html').read_text())
 put(site/'gallery.html',Path('gallery.html').read_text())
 put(out/'progress.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/?volume=100"><title>New scenes</title><a href="/?volume=100">Open all 5,200 additions</a></html>')
 put(out/'controls.json',Path('spatial/release-controls.json').read_text())
 print('Installed',site,flush=True)
def save():
 for f in ['spatial/release-controls.json','type/report.txt','product/proofs.json','final.sh','verify.log','af.json','gallery.html','player.svelte','qa.svelte','show/log','original.html','play.cjs','check.cjs','ui.cjs','editions.py','balance.py','gallery.py','preview.py','ship.py','manifest.json','registry.json','order.json','probe.cjs','verify.cjs','mounted.json','totals.json','flags.json','issues.json','nearest.json','old-desktop.npy','old-phone.npy','vectors.py','fast.py','af.py','base.py','show.sh','build.sh','sim.log','fast.log','ui-live.log','links.log','play.log','studio/edits.json','generation.md']:
    if Path(f).is_file():shutil.copy2(f,review/('compile.log' if f=='show/log' else Path(f).name))
 for f in list(base.glob('*.jpg')):
    if f.name.split('-')[0]in ['gallery','collections','evidence']:shutil.copy2(f,review)
 with tarfile.open(review/'svelte-gallery.tar.gz','w:gz',compresslevel=4)as tar:
    h=base/'show/app'
    for f in ['src','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','tsconfig.json','vite.config.ts']:tar.add(h/f,arcname='gallery/'+f)
 print('Source and audit',review)
if __name__=='__main__':
 for task in sys.argv[1:]:dict(test=guards,prepare=prepare,ship=ship,save=save)[task]()
