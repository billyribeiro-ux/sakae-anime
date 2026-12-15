from pathlib import Path
from html import escape
from collections import Counter
import json,hashlib,shutil
root=Path('static')
def save(name,data):
 (root/name).write_text(data,encoding='utf-8')
def digest(f):
 return hashlib.sha256(f.read_bytes()).hexdigest()
def page(title,body):
 return f'''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} • Motion Atlas</title>
<style>
@font-face{{font-family:Archivo;src:url(/type/archivo.woff2)}}@font-face{{font-family:Mono;src:url(/type/jetbrains-mono.woff2)}}
*{{box-sizing:border-box}}body{{margin:0 auto;background:#f6f5f0;color:#191918;max-width:1600px;padding:0 4vw 10vw;font:clamp(16px,1.32vw,21px)/1.45 Archivo,Arial,sans-serif}}
a{{overflow-wrap:anywhere}}header,summary,.flex{{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}}
header{{min-height:80px;border-bottom:1px solid}}
a{{display:inline-flex;align-items:center;color:inherit;min-height:44px;text-underline-offset:4px}}h1{{font-size:clamp(50px,9vw,152px);line-height:.93;letter-spacing:-.075em;margin:.6em 0 .3em}}h2{{margin:2em 0 .65em;letter-spacing:-.04em}}p{{max-width:73ch}}summary{{font-size:1.2em;padding:16px 0;border-top:1px solid #19191855;cursor:pointer;min-height:64px}}summary::after{{content:'+';font-size:1.3em}}details[open] summary::after{{content:'−'}}details[open]{{padding-bottom:40px}}
small,.num{{font:500 clamp(11px,1vw,16px)/1.5 Mono;text-transform:uppercase}}.num{{color:#a92c0b}}
.metrics{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,198px),1fr));margin:24px 0;gap:4px}}
.metrics div{{background:#e8e6df;padding:14px;display:grid;gap:6px}}
.frames{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px}}
.frames a{{display:block}}img{{display:block;width:100%;height:175px;background:#e8e6df;object-fit:contain;margin-bottom:10px}}.row{{padding:4px 0;border-top:1px solid #19191833}}
nav{{display:flex;gap:0 1.4em;flex-wrap:wrap}}.list a{{font-size:16px}}@media(hover:hover) and (pointer:fine){{summary:hover,a:hover{{color:#b92908}}}}
</style><header><a href="/">← Frontiers</a><a href="/frontiers.zip" download>Download ↓</a></header><main><h1>{title}</h1>{body}</main></html>'''
sites=json.loads(Path('audit/catalog.json').read_text())
assert len(sites)==len(set(s['slug'] for s in sites))==600
groups=list(dict.fromkeys(s['group'] for s in sites))
assert len(groups)==60
sources='''<p>Photography from <a href="https://unsplash.com/license">Unsplash</a>. Each link opens the source image. The editorial identities are fictional and independent of the brands visible in the photographs.</p>
<p>The 60 looping films and Rive menu animations were made for this collection. Each group shares a film and menu asset. Each of the 60 botanical sites has its own Rive state machine. Audio is synthesized locally. The sport replays use simulated data, and store selections stay in this browser. Sites combine reusable layouts, typography, colour and interactions. The <a href="/rive-LICENSE.txt">Rive runtime</a> and its WebAssembly files are hosted locally.</p><nav>'''
for f in sorted((root/'type').glob('*.txt')):
 sources+=f'<a href="/type/{f.name}">{f.name.split("-LICENSE")[0]} license</a>'
sources+='</nav>'
actions=[]
checks=['Run and pause the simulated pace trace','Expand the 7,000-point field and measure image change','Scrub the film forward and back','Change the finish and reload the saved configuration','Edit the word, change weight and reverse the background','Close the petals and measure the Rive canvas change','Advance, step back with the keyboard and enlarge the photograph','Measure the analyser signal and stop playback','Visit all five readings, wrap and step backwards','Compare original, adjust the filter and download a 1200 × 1500 PNG']
rows=[]; inventory=[]; content=''; counts=Counter()
for idx,g in enumerate(groups):
 entries=[x for x in sites if x['group']==g]
 direction=escape(entries[0]['direction'])
 sources+=f'<h2>{direction}</h2><div class="list">'
 content+=f'<h2 id="{g}">{direction}</h2>'
 photoSources=json.loads((root/'media'/g/'sources.json').read_text())
 for s in entries:
  name=escape(s['name']); slug=s['slug']; asset=str(s['variant'])+'.jpg'
  source=photoSources[asset]
  image=root/'media'/g/asset
  inventory.append(dict(slug=slug,source=source,photo=str(image),sha256=digest(image),film=g+'.webm',menu=str(idx)+'.riv'))
  sources+=f'<div class="row flex"><a href="/?site={slug}">{name}</a> <a href="{escape(source)}">Photograph ↗</a></div>'
  action=json.loads(Path(f'audit/actions/{slug}.json').read_text())
  assert action['ok'] and action['slug']==slug and action['area']==s['area'],action
  actions.append(action)
  tests=[]
  for width in (390,768,1440):
   r=json.loads(Path(f'audit/runs/{slug}-{width}.json').read_text())
   assert r['width']==width and r['slug']==slug and r['story']==f'?site={slug}&page=story'
   assert r['ok'] and r['framesAfterExit']==0 and r['photo']=='/'+str(image.relative_to(root)) and r['coverage']>.6 and r['decoded']>1, r
   tests.append(r)
   rows.append(r)
   counts[width]+=1
  pics=[('390 × 844','frames/'+slug+'-390'),('768 × 1024','frames/'+slug+'-768'),('1440 × 900','covers/'+slug),('Film section','frames/'+slug+'-1440-film'),('Story page','frames/'+slug+'-1440-story')]
  content+=f'<details id="result-{slug}"><summary><b>{name}</b><small>3 of 3 passed</small></summary><nav><a href="/?site={slug}">Visit website ↗</a> <a href="/?site={slug}&amp;page=story">Read story ↗</a></nav><div class="frames">'
  for title,pic in pics:
   assert (root/(pic+'.jpg')).stat().st_size>1000
   content+=f'<a href="/{pic}.jpg"><img alt="{name} • {title}" loading="lazy" src="/{pic}.jpg"><small>{title} ↗</small></a>'
  content+=f'</div><p>Control passed at {action["width"]} × {action["height"]} · {checks[action["area"]]}</p><p class="num">Phone / tablet / desktop</p><div class="metrics">'
  for label,key in [('WebGL pixel change','glDelta'),('Rive pixel change','riveDelta'),('View timelines moved','viewsChanged'),('Video pixel change','videoDelta'),('Page transition in ms','transition'),('Title entrance in ms','dom'),('Decoded photo width','photoSize'),('Pending frame callbacks','framesAfterExit')]:
   values=' / '.join(str(t[key][0] if key=='photoSize' else t[key]) for t in tests)
   content+=f'<div><small>{label}</small>{values}</div>'
  content+='</div></details>'
 sources+='</div>'
assert len(set(r['sha256'] for r in inventory))==600
assert len(set(r['source'].split('?')[0] for r in inventory))==600
assert counts=={390:600,768:600,1440:600}
peak=max(max(r['home']['cls'],r['detail']['cls']) for r in rows)
intro=f'''<p class="num">1,800 / 1,800 walkthroughs passed · Chromium {rows[0]['engine']}</p>
<p>The first 480 websites contributed 1,440 walkthroughs. The 120 newest sites add 360. The latest checks include all 60 chart controls and 60 individual PNG downloads. Each site has three responsive walkthroughs and one separate test of its main control. The control tests rotate through the three widths. Open a site below to see five captures and its measurements.</p><p>Every walkthrough opens the menu, returns with Escape, scrolls to the film and follows a link into the story. Tests run at 390 × 844, 768 × 1024 and 1440 × 900 CSS pixels. Captures use a device scale of 0.6.</p>
<p>WebGL, Rive and video changes are mean absolute differences between two 48 × 32 RGBA samples on a 0–255 scale. The ten interaction designs span 60 collections, with ten variations per collection. We also check decoded photo dimensions, native view timelines, heading animation and the page transition. The measurements describe motion and layout. Artistic quality is a separate judgment.</p>
<p>Both pages showed zero horizontal overflow and the highest recorded cumulative layout shift was {peak}. No page or console errors were recorded. Two frames after leaving the cover, the test checks for released WebGL, paused video and pending frame callbacks.</p>
<nav><a href="/sheets.html">View all 600 covers ↗</a><a href="/interactions.json" download>600 control tests ↓</a><a href="/report.json" download>Raw measurements ↓</a><a href="/sources.html">Media credits ↗</a><a href="/inventory.json" download>Photo hashes ↓</a></nav>
<h2>Explore by direction</h2><nav>'''
intro+=''.join(f'<a href="#{g}">{escape(next(s["direction"] for s in sites if s["group"]==g))}</a>' for g in groups)+'</nav>'
legacy=Path('../atlas-web/static/inventory.json')
if legacy.exists():
 old=json.loads(legacy.read_text())
 assert len(old)==1000
 assert not set(v['source'].split('?')[0] for v in old).intersection(v['source'].split('?')[0] for v in inventory)
 for key in ['slug','sha256']:
  assert not set(v[key] for v in old).intersection(v[key] for v in inventory)
for folder,ext,count in [('motion','webm',60),('marks','riv',60),('instruments','riv',60),('covers','jpg',600)]:
 hashes={digest(p) for p in (root/folder).glob('*.'+ext)}
 assert len(hashes)==count,(folder,len(hashes))
assert len(set(a['sha256'] for a in actions if a['area']==9))==60
assert all(len(a['stops'])==5 for a in actions if a['area']==8)
save('interactions.json',json.dumps(actions,indent=1))
save('report.json',json.dumps(rows,indent=1))
save('inventory.json',json.dumps(inventory,indent=1))
save('proof.html',page('Browser results',intro+content))
save('sources.html',page('Media credits',sources))
print(len(rows),counts,peak)

areas=['Racing & sport','WebGL worlds','Scroll cinema','Luxury objects','Kinetic type','Rive gardens','Spatial galleries','Reactive sound','Field guides','Print studios']
sheets="""<style>.sheet{display:grid;gap:8px;grid-template-columns:repeat(2,minmax(0,1fr))}.sheet a{display:block;text-decoration:none}.sheet img{object-fit:cover;height:auto;aspect-ratio:1.6;margin:0 0 4px}.sheet small{display:block;margin-bottom:10px}h3{margin:30px 0 12px} @media(min-width:768px){.sheet{grid-template-columns:repeat(5,minmax(0,1fr))}}</style><p>Each photograph opens a live site. Choose an area to jump to its six collections.</p><nav>"""
sheets+=''.join(f'<a href="#area-{i}">{escape(a)}</a>' for i,a in enumerate(areas))+'</nav>'
for i,a in enumerate(areas):
 sheets+=f'<h2 id="area-{i}">{escape(a)}</h2>'
 for g in groups[6*i:6*i+6]:
  sets=[s for s in sites if s['group']==g]
  sheets+=f'<h3>{escape(sets[0]["direction"])}</h3><div class="sheet">'
  for s in sets:
   slug=s['slug']
   sheets+=f'<a href="/?site={slug}"><img loading="lazy" alt="" src="/covers/{slug}.jpg"><small>{escape(s["name"])} ↗</small></a>'
  sheets+='</div>'
 sheets+='<nav><a href="#">Back to top ↑</a><a href="/proof.html">Browser results ↗</a></nav>'
save('sheets.html',page('600 covers',sheets))
