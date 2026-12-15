from package import *
from preview import preview
h=base/'workers/101/verifiers/harness'
review=dest.parent/'review'
def compare(a,b):
 for f in a.rglob('*'):
    if f.is_file() and f.name!='ready':assert same(f,b/f.relative_to(a)),(f,b)
def validate():
 rows=json.loads(Path('records.json').read_text())
 expected=collect()
 assert rows==[[r,str(d)]for r,d in expected]
 assert same(h/'src/routes/+page.svelte',base/'player.svelte')
 assert (h/'build/200.html').stat().st_mtime_ns>=(h/'src/lib/catalogue.ts').stat().st_mtime_ns
 assert Path('ready.html').stat().st_mtime_ns>=Path('coverage.json').stat().st_mtime_ns
 final=[]
 verified=json.load(open(stage/'verification.json'))['entries']
 assert len(verified)==1600
 for r,d in expected:
    id=r['id']
    ext=r['volume']>=10
    site=folder if ext else dest if r['volume']==9 else dest/'archive'
    live=site/'scenes'/id
    test=stage/'scenes'/id if ext else live
    assert digest(d)==digest(h/'src/lib/studies'/id)==digest(test)==json.load(open(test/'verdict.json'))['source_sha256'],id
    if ext:
        assert check(d)=='pass' and verified[id]['source_sha256']==digest(test)
        compare(d,test)
        assert hashlib.sha256((test/'meta.json').read_bytes()).hexdigest()==verified[id]['metadata_sha256']
        if destination(d).exists():compare(test,destination(d))
        if live.exists():compare(test,live)
    for suf in ['.webp','-m.webp']:
        assert (site/'thumbs'/(id+suf)).read_bytes()[8:12]==b'WEBP',id
    final.append([r,str(live)])
 print('All source trees and thumbnails validated',len(final),flush=True)
 return final
def keep():
 for pattern in ['*.py','*.cjs','*.sh','*.svelte','*.html','picks.json','before.json','plan.json','monitor.log','ulint.log','utsc.log','ucompile.log','strict.log','lint.log','tsc.log','compile.log','live*.log','http.log','live-performance.json','timed.log','sfinal.log','finalaudit.log','finalpack.log','proof.log','strips*.png','legacy.log','strictfinal.log','player-check.json']:
    for f in base.glob(pattern):
        if f.is_file():copy(f,archive/f.name)
 for team in ['studio','product','spatial','type']:
    for pattern in ['*.py','*.cjs','*.mjs','*.sh','af.json','picks.json','groups.json','quota.json']:
        for f in (base/team).glob(pattern):
            if f.is_file():copy(f,archive/team/f.name)
 copy(base.parent/'sakae7/library.html',archive/'inputs/library.html')
 copy(base/'library-manual.md',dest.parent/'README.md')
def install():
 final=validate()
 shutil.copytree(stage,folder,dirs_exist_ok=True)
 for d in scenes():
    inbox=destination(d)
    if not inbox.exists():shutil.copytree(stage/'scenes'/d.name,inbox)
    compare(d,inbox)
    compare(d,folder/'scenes'/d.name)
 print('Published sources to inbox and gallery',flush=True)
 shutil.copytree(h/'build/_app',dest/'_app',dirs_exist_ok=True)
 copy(base/'ready.html',dest/'gallery.html')
 for name in ['200.html','index.html']:copy(h/'build/200.html',dest/name)
 (archive/'records.json').write_text(json.dumps(final,ensure_ascii=False))
 preview(True)
 keep()
 print('Installed and indexed 4800 scenes',flush=True)
if __name__=='__main__':
 if 'archive' in sys.argv:keep()
 elif 'test' in sys.argv:validate()
 else:install()
