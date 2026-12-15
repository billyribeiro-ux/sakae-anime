from pathlib import Path
import hashlib, json, shutil, zipfile
from urllib.parse import quote

base=Path('audit/folio')
root=base/'dist'
proof=root/'proof'
proof.mkdir(exist_ok=True)
def load(name):
    return json.loads((base/name).read_text())
def sha(p):
    with p.open('rb') as f:
        return hashlib.file_digest(f,'sha256').hexdigest()
all_sites=load('dist/catalog.json')
sites=load('dist/editions.json')
visit=load('visits.json')
render=load('render.json')
nav=load('index.json')
assert len(all_sites)==len({s['url'] for s in all_sites})==nav['urls']==4000
assert not nav['errors'] and not nav['failures'] and nav['requests']==8000
ids={s['id'] for s in sites}
assert ids=={v['id'] for v in visit}=={r['id'] for r in render}
assert len(ids)==len({r['sha'] for r in render})==len(sites)==400
assert all(v['ok'] and not v['errors'] and len(v['layouts'])==3 for v in visit)
assert all(len(r['data'])==3 and all(d['motion']>0 and d['control']>0 and min(d['range'])>0 for d in r['data']) for r in render)
assert sum(bool(r.get('studio')) for r in visit)==40
assert len({s['theme'] for s in sites})==40
hashes={s['url']:sha(root/s['url'][1:]) for s in sites}
assert len(set(hashes.values()))==400
assert all((root/s['img'][1:]).is_file() for s in all_sites)
assert all(sha(root/'thumb'/(r['id']+'.jpg'))==r['sha'] for r in render)
(proof/'files.sha256').write_text(''.join(v+'  '+p[1:]+'\n' for p,v in hashes.items()))
for file in ('visits.json','render.json','index.json','before.json','check.log','garden.png','phone.jpg'):
    shutil.copy(base/file,proof/file)
areas=list(dict.fromkeys(s['area'] for s in sites))
assert len(areas)==10
rows=''
for cat in areas:
    existing=sum(s['area']==cat and s['batch']!='Folio' for s in all_sites)
    count=sum(s['area']==cat for s in sites)
    assert existing==60 and count==40
    link=quote(cat)
    rows+=f'<tr><td>{cat}</td><td>{existing}</td><td><a href="/?area={link}">{count}</a></td><td><a href="/?view=All&amp;area={link}">{existing+count}</a></td></tr>'
(root/'results.html').write_text(f"""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="/after/style.css"><title>Folio · Results</title>
<style>main{{max-width:920px;padding:0 var(--margin) 60px;margin:auto}}h1{{font:600 clamp(52px,9vw,100px)/1 News;letter-spacing:-.06em;margin:35px 0 10px}}h2{{font-size:clamp(32px,5vw,56px);margin-top:50px}}p{{line-height:1.6;max-width:69ch;margin-bottom:1rem}}table{{width:100%;border-collapse:collapse;font-size:clamp(13px,2vw,18px)}}td,th{{text-align:right;border-bottom:1px solid #a09d94}}td:first-child,th:first-child{{text-align:left}}th{{padding-bottom:9px}}a{{text-decoration:underline;text-underline-offset:3px;margin-right:12px}}table a{{margin:0}}.examples{{display:grid;grid-template-columns:1fr 1fr;gap:10px}}.examples a{{margin:0}}img{{display:block;width:100%}}</style>
<main><header><a href="/">← New 400</a><a href="/?view=All">All 4,000</a><a href="/folio.zip" download>ZIP ↓</a></header>
<h1>Folio results</h1><p>15 December 2026 · 3,600 previous websites plus 400 new pages. The 12,000 separate projects in Rushes are excluded. Each of the ten categories below now has 100 websites across the combined index.</p>
<table><tr><th>Category</th><th>Earlier</th><th>New</th><th>Total</th></tr>{rows}</table>
<h2>Inside the new edition</h2>
<p>Forty themes each have ten named variations. Each page has its own HTML file and parameters. The variations share rendering code, interaction patterns and the Arc collection’s reference photography and short films. The hero scenes use procedural drawings with a WebGL finishing pass. The gardens also use existing Rive flower files.</p>
<div class="examples"><a href="/records/W01047.html"><img src="/thumb/W01047.jpg" alt="Ring systems"></a><a href="/records/W01201.html"><img src="/thumb/W01201.jpg" alt="Rain garden"></a></div>
<h2>What passed</h2><p>The gallery check visited all 100 index pages and collected 4,000 distinct links. All 4,000 site and 4,000 thumbnail addresses answered HTTP HEAD requests. The earlier sites are hosted by the local galleries on ports 4325, 4326 and 4328.</p>
<p>Chromium opened all 400 new sites at 390 × 844, 768 × 1024 and 1440 × 900 in reduced motion mode. Checks covered headings, overflow, touch target dimensions, Rive menu readiness, WebGL and switching chapters. One site per theme also passed menu, video and saved-setting tests.</p>
<p>A separate rendering test compared two frames 600 ms apart and tested a parameter change at fixed time on each format. It sampled all three chapters for nonblank output. Eleven sites initially had a parameter change with no visible effect. All 400 passed after correction. Unique preview hashes measure file differences. They do not score design quality. These are desktop browser simulations.</p>
<a href="/proof/index.json">Index checks</a><a href="/proof/visits.json">Page checks</a><a href="/proof/render.json">Frames</a><a href="/proof/before.json">First pass</a><a href="/proof/files.sha256">File hashes</a><a href="/editions.json">Media credits</a><a href="/folio.sha256">ZIP checksum</a></main></html>""")
tmp=base/'folio.tmp'
with zipfile.ZipFile(tmp,'w',allowZip64=True) as z:
    for file in sorted(root.rglob('*')):
        if not file.is_file() or file.name in ['folio.sha256','folio.zip','probe.html']:continue
        rel=file.relative_to(root)
        if rel.parts[0]=='assets' and not (base/'shell'/rel).is_file():continue
        z.write(file,'folio/site/'+str(rel),compress_type=zipfile.ZIP_STORED if file.suffix in ('.jpg','.png','.woff2','.webm') else zipfile.ZIP_DEFLATED)
    for path in list(Path('src/folio').rglob('*'))+list(Path('static/folio').glob('*'))+[Path(p) for p in ['src/folio.ts','src/lib/motion.ts','src/lib/lens.ts','src/lib/particles.ts','src/lib/catalog.ts','src/lib/site.ts','src/lib/directions.json','static/after/surface.js','folio.config.ts','folio.html','folio_data.mjs','folio_build.mjs','folio_render.cjs','folio_visit.cjs','folio_release.py','audit/folio/index.cjs','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','tsconfig.json']]:
        if path.is_file():z.write(path,'folio/source/'+str(path),compress_type=zipfile.ZIP_DEFLATED)
    z.write('preview.ts','folio/preview.ts')
    z.write('FOLIO.md','folio/README.md')
with zipfile.ZipFile(tmp) as z:
    assert z.testzip() is None
    assert sum(x.startswith('folio/site/records/') and x.endswith('.html') for x in z.namelist())==400
    print('verified',len(z.namelist()),tmp.stat().st_size)
tmp.replace(root/'folio.zip')
(root/'folio.sha256').write_text(sha(root/'folio.zip')+'  folio.zip\n')

