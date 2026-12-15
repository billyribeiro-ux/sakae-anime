from pathlib import Path as P
from collections import Counter
from html import escape
import json,csv,hashlib,zipfile,sys
root=P('audit/flagship')
site=root/'dist'
def read(f):return json.loads(P(f).read_text())
def sha(p):
 with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
data=read(site/'catalog.json')
old=read('audit/folio/dist/catalog.json')
assert len(data)==420 and len(old)==4000 and len({s['url'] for s in data})==420
assert len({s['industry'] for s in data})==21 and all(n==20 for n in Counter(s['industry'] for s in data).values())
assert Counter(s['length'] for s in data)=={n:105 for n in range(5,9)}
assert len({s['style'] for s in data})==20
assert len({sha(site/'previews'/(s['id']+'.jpg')) for s in data})==420
def checks(path):
 return {x.stem:read(x) for x in (site/path).glob('*.json')}
geo=checks('checks')
motion={k:r for k,r in checks('motion-checks').items() if len(r['layouts'])==3 and all('pin' in l for l in r['layouts']) and (site/'scrubs'/(k+'.jpg')).exists()}
measurements=[l for r in motion.values() for l in r['layouts']]
done={s['id']:geo[s['id']]['ok'] and motion.get(s['id'],{}).get('ok',False) for s in data}
layouts=[layout for r in geo.values() for layout in r['layouts']]
transitions=[t for r in motion.values() for l in r['layouts'] for t in l['transitions']]
status={k:'Scroll checked' if v else 'Review pending' for k,v in done.items()}
(site/'review.json').write_text(json.dumps(status))
with (site/'all-websites.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f)
 w.writerow(['Collection','ID','Title','Industry or area','Direction or theme','Sections','Local URL'])
 for s in data:w.writerow(['Longform',s['id'],s['name'],s['industry'],s['style'],s['length'],'http://127.0.0.1:4330'+s['url']])
 for s in old:w.writerow([s['batch'],s['id'],s['name'],s['area'],s['theme'],'',('http://127.0.0.1:4329' if s['url'].startswith('/') else '')+s['url']])
assert len({r['Local URL'] for r in csv.DictReader((site/'all-websites.csv').open(encoding='utf-8-sig'))})==4420
meta=dict(sites=len(data),industries=dict(Counter(s['industry'] for s in data)),sections=sum(s['length'] for s in data),lengths=dict(Counter(s['length'] for s in data)),pageChecks=len(layouts),passed=sum(done.values()),maximumCLS=max(l['cls'] for l in layouts),boundaries=len(transitions),motionChecks=len(motion),gallery=read(root/'gallery.json'),methods=dict(controls='Select, edit, download, save, reload, reset',motion='Illustration pixel differences at three scroll positions and on reversal, caption sequence, pin drift, film playhead forward and back, and adjacent section geometry',limits='Shared interaction tools. Technical checks do not provide individual art direction ratings or validate every subject-specific workflow.'))
meta['scroll']=dict(viewports=len(measurements),maxPinDriftPx=max((l['pin'] for l in measurements),default=None),maxReversePixelDifference=max((l['reverse'] for l in measurements),default=None),minFilmAdvanceFraction=min((l['filmTimes'][1]-l['filmTimes'][0] for l in measurements),default=None))
(site/'results.json').write_text(json.dumps(meta,indent=2))
print(meta['passed'],'pages',len(layouts),'layouts',len(transitions),'boundaries',flush=True)
body=[]
for industry in meta['industries']:
 group=[s for s in data if s['industry']==industry]
 code=group[0]['code']
 body.append(f'<section id="{code}"><h2>{escape(industry)}</h2><a href="/?industry={industry}">Browse all 20 →</a>')
 for wave in range(1,5):
  body.append(f'<h3>Wave {wave}</h3><div class="strip">')
  for s in group:
   if s['wave']!=wave:continue
   k=s['id']
   body.append(f"""<article><a href="{s['url']}"><img loading="lazy" width="288" height="180" src="/previews/{k}.jpg" alt=""/><strong>{escape(s['name'])}</strong></a><span>{k} · {s['length']} sections</span><span>{status[k]}</span><a href="/pages/{k}.jpg">Full page ↗</a> <a href="/scrubs/{k}.jpg">Scroll frame</a> <a href="/checks/{k}.json">Layout</a> <a href="/motion-checks/{k}.json">Motion</a></article>""")
  body.append('</div>')
 body.append('<a href="#top">Back to top ↑</a></section>')
links=' '.join(f'<a href="#{s["code"]}">{escape(s["industry"])}</a>' for s in data if s['number']==1)
(site/'results.html').write_text(f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Longform · Review notes</title>
<style>@font-face{{font-family:Atlas;src:url(/type/bricolage-grotesque.woff2)}}*{{box-sizing:border-box}}body{{background:#f5f3ec;color:#181814;font:17px/1.4 Atlas,system-ui;margin:auto;padding:3vw 5vw;max-width:1800px}}a{{display:inline-flex;min-height:44px;min-width:44px;align-items:center;color:inherit;margin-right:15px;text-underline-offset:4px}}a:focus-visible{{outline:3px solid #dd4822}}h1,h2{{letter-spacing:-.06em;line-height:1;font-weight:550}}h1{{font-size:clamp(54px,9vw,146px);margin:.45em 0}}h2{{font-size:clamp(38px,5vw,72px);margin-bottom:8px}}h3{{border-top:1px solid;padding-top:12px}}p{{max-width:72ch}}nav{{margin-top:30px}}section{{padding:24px 0;border-bottom:2px solid}}.strip{{display:grid;gap:22px;grid-template-columns:repeat(auto-fit,minmax(min(100%,212px),1fr))}}article{{font-size:14px;min-width:0}}article>a:first-child{{display:block;margin:0;text-decoration:none}}img{{width:100%;height:auto;display:block}}strong,span{{display:block}}strong{{font-size:19px;margin:10px 0 5px}}span{{color:#605c51}}@media(min-width:1250px){{.strip{{grid-template-columns:repeat(5,minmax(0,1fr))}}}}</style></head><body id="top">
<a href="/">← Longform</a> <a href="/longform.zip" download>Download ZIP ↓</a> <a href="/all-websites.csv">4,420-site index ↓</a><a href="/comparison/">Compare before and after ↗</a> <a href="/results.json">Test summary ↗</a><h1>Review notes</h1>
<p>420 websites · 21 industries · 2,730 sections. Each wave includes five options per industry. Compare their openings below or follow a full-page link to see the entire layout.</p>
<p>{sum(done.values())} of 420 pages passed both automated runs. Chromium checked {len(layouts):,} layouts at 390 × 844, 768 × 1024 and 1440 × 900, including overflow, controls, visible headings, WebGL, Rive and film metadata. The reduced-motion run also changed a selection, tested an edit and a download, saved locally, reloaded and reset each site.</p>
<p>With motion enabled we scrolled through three illustrated frames and returned to the first in {len(measurements):,} viewport tests. We checked pixel differences, caption order, pin stability and whether the film playhead moved forward and back. We also measured the geometry of {len(transitions):,} section crossings. These tests do not rate the artwork or measure playback smoothness.</p>
<p>The sites use 20 visual directions and 20 shared tools. Reference photographs and silent films come from earlier volumes. These are interactive design studies. Transactions, schedules and scenarios are illustrative. The older 4,000 links in the CSV use their original local servers.</p>
<a href="/sources.json">Photo sources ↗</a><a href="/Briefs.csv">Briefs ↓</a><nav>{links}</nav>{''.join(body)}</body></html>""")
if '--preview' in sys.argv:sys.exit()
frames=read(root/'frames.json')
interaction=read(root/'interaction.json')
assert set(r['id'] for r in frames)==set(s['id'] for s in data if s['number']==1)
assert all(r['advances']==24 and r['frameChanges']==24 and r['filmChange']>0 and r['filmReturn']<r['filmChange']*.05 for r in frames)
assert interaction['comparisons']==40 and not interaction['errors']
assert len(measurements)==1260 and len(motion)==420
assert len(read(site/'comparison'/'after.json'))==len(read(site/'comparison'/'before.json'))==10
assert len(layouts)==1260 and all(done.values()) and len(transitions)==13860
assert all((site/'pages'/(s['id']+'.jpg')).stat().st_size>1024 for s in data)
assert all(not r.get('issues') for r in read(root/'autofixer.json').values())
assert not meta['gallery']['errors']
zpath=site/'longform.zip'
source=[P(f) for f in ['preview.ts','FLAGSHIPS.md','flagship.html','flagship.config.ts','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','tsconfig.json','src/lib/motion.ts','src/lib/lens.ts','src/lib/particles.ts','src/lib/catalog.ts','src/lib/site.ts','src/lib/directions.json','src/lib/legacy.json']]+list(P('src/flagship').glob('*'))+list(P('flagship').glob('*'))
dest=root/'longform.partial'
with zipfile.ZipFile(dest,'w',allowZip64=True) as z:
 for p in sorted(site.rglob('*')):
  if not p.is_file() or p.name in ['longform.zip','longform.sha256','.DS_Store']:continue
  if p.parent==site/'assets' and not (root/'shell'/'assets'/p.name).exists():continue
  z.write(p,'Longform/site/'+p.relative_to(site).as_posix(),compress_type=zipfile.ZIP_STORED if p.suffix in ('.jpg','.webm','.woff2') else zipfile.ZIP_DEFLATED)
 for p in source:
  if p.is_file():z.write(p,'Longform/source/'+str(p),compress_type=zipfile.ZIP_DEFLATED)
 z.write('preview.ts','Longform/preview.ts')
 z.write('FLAGSHIPS.md','Longform/README.md')
 for x in ('frames.json','interaction.json','comparison.jpg','gallery.json','autofixer.json','check.log','test.log','build.log','gallery-390.jpg','gallery-768.jpg','gallery-1440.jpg'):
  z.write(root/x,'Longform/review/'+x)
with zipfile.ZipFile(dest) as z:
 assert z.testzip() is None
 assert all(('Longform/site'+s['url']) in z.namelist() for s in data)
 print('ZIP verified',len(z.filelist),dest.stat().st_size,flush=True)
dest.replace(zpath)
(site/'longform.sha256').write_text(sha(zpath)+'  longform.zip\n')
