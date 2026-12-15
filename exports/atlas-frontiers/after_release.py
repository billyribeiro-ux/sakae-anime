from pathlib import Path
import hashlib, json, shutil
from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED

a=Path('audit/after')
out=a/'dist'
ev=out/'proof'
ev.mkdir(exist_ok=True)
def read(file):
    return json.loads((a/file).read_text())
def digest(f):
    with f.open('rb') as stream:
        return hashlib.file_digest(stream,'sha256').hexdigest()
renders=read('render.json')
visits=read('visits.json')
studio=read('studio.json')
routes=read('routes.json')
catalog=read('dist/catalog.json')
count=read('dist/counts.json')
assert len({r[0] for r in catalog})==len(catalog)==13000
assert len({r['id'] for r in renders})==len({r['hash'] for r in renders})==13000
assert all(r['expected']==r['shots'] and len(r['data'])==3 and all(min(s)>0 for s in r['data']) for r in renders)
assert len({v['id'] for v in visits})==1000 and all(v['ok'] and len(v['sizes'])==3 for v in visits)
assert len({(s['area'],s['theme']) for s in studio})==100 and all(s['ok'] for s in studio)
assert not routes['errors']
assert len(read('pace.json'))==60 and not any(s['disagree'] for s in read('pace.json'))
assert all(len(read(f))==42 and all(s['before']!=s['edited']==s['after'] for s in read(f)) for f in ['navigation.json','navigation-motion.json'])
assert all(s['spans']<=s['graphemes'] for s in read('type.json'))
times=[]
hashes=[]
for id,title,k,theme,duration,n,variant in catalog:
    p=out/'records'/(id+'.html')
    s=json.loads(p.read_text().split('id="score">')[1].split('</script>')[0])
    assert s['id']==id and len(s['cues'])==n and sum(s['times'])==duration
    assert (out/'thumb'/(id+'.jpg')).is_file()
    if s['site']:
        g=s['group']
        assert (out/'motion'/(g+'.webm')).is_file() and (out/'media'/g/(str(variant)+'.jpg')).is_file()
    else:
        times+=s['times']
    hashes.append(digest(p)+'  records/'+p.name)
assert len(times)==95500 and len(set(r[:64] for r in hashes))==13000
(ev/'records.sha256').write_text('\n'.join(hashes)+'\n')
for file in ['render.json','visits.json','studio.json','routes.json','navigation.json','navigation-motion.json','type.json','pace.json','arabic.png','cluster.png','nero-90.png','nero-100.png']:
    shutil.copy(a/file,ev/file)
for file in (a/'prior').glob('*.json'):
    shutil.copy(file,ev/('prior-'+file.name))
areas=['Cut room','Long take','Dynamics','Sound studio','Projection','Racing','Living type','Print studio','Story paths','Field films']
rows=''.join(f'<tr><td>{areas[i]}</td><td><a href="/?mode=W&area={i}">{s:,}</a></td><td><a href="/?mode=F&area={i}">{p:,}</a></td><td>{n:,}</td></tr>' for i,(s,p,n) in enumerate(count))
record={'sites':1000,'projects':12000,'shots':len(times),'shortest':min(times),'longest':max(times),'under5':sum(t<5 for t in times),'over10':sum(t>10 for t in times),'over60':sum(t>60 and k[0]=='F' for k,_,_,_,t,*_ in catalog),'studioSamples':len(studio),'viewportChecks':sum(len(v['sizes'])for v in visits)}
print(record,flush=True)
(ev/'summary.json').write_text(json.dumps(record,indent=2))
(out/'evidence.html').write_text(f"""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rushes · Results</title><link rel="stylesheet" href="/after/style.css">
<style>main{{max-width:1000px;padding:0 var(--pad) 44px;margin:auto}}h1{{font-size:clamp(52px,10vw,136px);letter-spacing:-.08em;margin:40px 0 25px}}h2{{font-size:clamp(32px,5vw,64px);margin-top:44px}}p{{line-height:1.55;max-width:68ch;margin:16px 0}}table{{width:100%;border-collapse:collapse;font-size:clamp(12px,2vw,20px);font-variant-numeric:tabular-nums}}td,th{{text-align:right;border-bottom:1px solid #bbb;padding:0 4px}}td:first-child,th:first-child{{text-align:left}}th{{padding-bottom:9px}}a{{text-decoration:underline;text-underline-offset:4px;margin-right:7px}}td a{{margin:0}}img{{max-width:100%;height:auto}}.gallery{{display:grid;grid-template-columns:1fr 1fr;gap:12px}}</style>
<main><header><a href="/">← Rushes</a><a href="/rushes.zip" download>Download ZIP ↓</a></header>
<h1>Results.</h1>
<p>15 December 2026 · Motion Atlas 05</p>
<p>1,000 sites and 12,000 motion projects. Each has a separate HTML file, a score and a preview. The collection uses shared code, ten families of controls and 100 art directions. Website and project counts are separate. Shot counts below include projects only.</p>
<table><tr><th>Collection</th><th>Sites</th><th>Projects</th><th>Shots</th></tr>{rows}<tr><th>Total</th><th>1,000</th><th>12,000</th><th>95,500</th></tr></table>
<h2>Editing range</h2><p>{record['under5']:,} shots run under five seconds and {record['over10']:,} run over ten. {record['over60']:,} projects exceed a minute. Durations are authored cue lengths. Scroll position and playback speed can change viewing time.</p>
<div class="gallery"><a href="/records/W00501.html"><img src="/thumb/W00501.jpg" alt="Alpine switchbacks"></a><a href="/records/W00801.html"><img src="/thumb/W00801.jpg" alt="The Lantern Ferry"></a></div>
<h2>Browser checks</h2>
<p>Chromium drew all 13,000 entries at 390 × 844, 768 × 1024 and 1440 × 900. Two early frames 480 ms apart were sampled at lower resolution for brightness range and motion. Each shot also produced a nonblank small midpoint sample. Every preview has a distinct SHA-256. These tests detect blank, static or identical files. Similar visual variations are intentional.</p>
<p>All 1,000 site pages passed reduced-motion Chromium walkthroughs with three viewport sizes, WebGL output, a ready Rive icon, a shot change and checks for overflow, small controls and heading bounds. A separate phone-size sample of 100 sites tested studio interaction, video playback, undo, redo, saving and reloading. A normal-motion gallery test covered filters, scroll reversal and resume. These are desktop browser simulations.</p>
<a href="/proof/render.json">Render log</a> <a href="/proof/visits.json">Site checks</a> <a href="/proof/studio.json">Studio sample</a> <a href="/proof/routes.json">Navigation</a> <a href="/proof/records.sha256">File hashes</a>
<h2>Earlier sites</h2>
<p>The previous 100 conflicting pace intervals fell to zero across the same 600 comparisons. All 42 sampled edits survived the trip through Notes in both motion modes. Six type styles now preserve combined emoji, accents and connected Arabic. Earlier site drafts remain in memory during navigation. Rushes uses Save to store edits locally.</p>
<a href="/proof/pace.json">Pace</a> <a href="/proof/navigation.json">Reduced motion</a> <a href="/proof/navigation-motion.json">Normal motion</a> <a href="/proof/type.json">Text shaping</a>
<h2>Source material</h2><p>New illustrations and animations are drawn procedurally in Canvas 2D, with a WebGL presentation pass. The photographic reels, posters, Rive marks and fonts come from the Arc collection. Story variants share authored prose within each theme. Racing data is simulated and the field films are illustrated studies.</p>
<a href="/arc-media.json">Photo sources</a><a href="/proof/summary.json">Summary</a><a href="/catalog.json">Complete catalog</a></main></html>""")
tmp=a/'rushes.tmp'
with ZipFile(tmp,'w',allowZip64=True) as z:
    for f in out.rglob('*'):
        if not f.is_file() or f.name in ['rushes.zip','rushes.sha256','probe.html']:continue
        z.write(f,'rushes/site/'+str(f.relative_to(out)),compress_type=ZIP_STORED if f.suffix in ['.webm','.jpg','.woff2'] else ZIP_DEFLATED)
    for f in [Path(n) for n in ('after.config.ts','after.html','after_make.mjs','after_render.cjs','after_visit.cjs','after_release.py','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','vite.config.ts','tsconfig.json','autofix.json','AFTER.md')]+list(Path('src').rglob('*'))+list(Path('static/after').rglob('*'))+list(a.glob('*.cjs')):
        if f.is_file():z.write(f,'rushes/source/'+str(f),compress_type=ZIP_DEFLATED)
    z.write('preview.ts','rushes/preview.ts')
    z.write('AFTER.md','rushes/README.md')
with ZipFile(tmp) as z:
    assert z.testzip() is None
    print('ZIP verified',len(z.namelist()),tmp.stat().st_size,flush=True)
tmp.replace(out/'rushes.zip')
(out/'rushes.sha256').write_text(digest(out/'rushes.zip')+'  rushes.zip\n')

