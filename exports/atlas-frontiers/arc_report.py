from html import escape
from pathlib import Path
import collections,json,hashlib,shutil
root=Path('static')
log=Path('audit/next')
def read(path):return json.loads(Path(path).read_text())
def save(name,content):
 if not isinstance(content,str):content=json.dumps(content,indent=1)
 (root/name).write_text(content)
 shutil.copyfile(root/name,Path('build')/name)
areas=['3D products','Camera journeys','Athletes','Physics','Rive machines','Documentaries','Architecture','Portals','Branching stories','Shop & book']
sites=read(log/'catalog.json')
assert len(sites)==len({s['slug'] for s in sites})==1000
rows=[]
for engine,count in [('chromium',1000),('firefox',10),('webkit',10)]:
 records=[read(f) for f in sorted((log/engine).glob('*.json'))]
 assert len(records)==count,(engine,len(records))
 for r in records:
  assert r['ok'] and sorted(x['width'] for x in r['layouts'])==[390,768,1440],r
  assert r['before']!=r['after']
 rows.extend(records)
checks=read(log/'recheck.json')
assert checks['search']['drummers']==50 and checks['search']['back']['value']=='circuit-veloce'
assert len(checks['tests'])==126 and all(x['before']!=x['after'] for x in checks['tests'])
clips=read(root/'arc-films.json')
assert len(set(x['sha'] for x in clips))==200
assets=[]
for a in sites:
 group=a['group']
 path=root/'media'/group
 file=str(a['variant'])+'.jpg'
 src=read(path/'sources.json')[file]
 assets.append(dict(slug=a['slug'],source=src,sha256=hashlib.sha256((path/file).read_bytes()).hexdigest(),film=a['film']))
 for img in ['covers/'+a['slug']+'.jpg',*['frames/'+a['slug']+'-'+str(width)+'.jpg' for width in [390,768]]]:
  assert (root/img).stat().st_size>1024,img
allpics=assets+read(root/'inventory.json')
original=Path('../atlas-web/static/inventory.json')
if original.exists():allpics+=read(original)
assert len(set(x['sha256'] for x in allpics))==len(set(x['source'].split('?')[0] for x in allpics))==len(allpics)
print('Sites',len(sites),'checks',len(rows),'images',len(allpics),'transitions',collections.Counter(r.get('transition') for r in rows))
save('arc-browser.json',rows)
save('arc-controls.json',checks)
save('arc-media.json',assets)
save('arc-catalog.json',sites)
save('arc-films.json',clips)
html="""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Arc · Studio index</title>
<style>
@font-face{font-family:Archivo;src:url('/type/archivo.woff2')}@font-face{font-family:Mono;src:url('/type/jetbrains-mono.woff2')}
*{box-sizing:border-box}body{margin:0;background:#f6f5ef;color:#181916;font:clamp(16px,1.4vw,22px)/1.5 Archivo,Arial,sans-serif;padding:0 4vw 6em}
header,nav,section,summary,.links{display:flex;align-items:center;gap:0 1em;flex-wrap:wrap}header,section,summary{justify-content:space-between}section,details{border-top:1px solid #1b201d44}header{min-height:80px;border-bottom:1px solid}
p{max-width:68ch}a{display:inline-flex;align-items:center;min-height:44px;color:inherit;text-underline-offset:.2em}a:focus-visible{outline:3px solid #bd3109}
h1,h2{letter-spacing:-.075em;line-height:.96}h1{font-size:clamp(60px,12vw,180px);margin:.4em 0}h2{font-size:clamp(36px,6vw,112px);margin:.5em 0}small,summary span,nav{font:500 clamp(12px,1vw,17px)/1.5 Mono;text-transform:uppercase}
em{font-style:normal;color:#ee4813}summary{cursor:pointer;min-height:68px}summary:after{content:'+'}details[open] summary:after{content:'−'}summary b{margin-right:auto}.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));gap:26px 14px;padding:0 0 42px}.tiles a{font-size:15px}.tiles .cover{display:block;font-size:20px;text-decoration:none;letter-spacing:-.03em;font-weight:600}img{width:100%;aspect-ratio:1.6;display:block;margin-bottom:5px}
@media(hover:hover) and (pointer:fine){a:hover,summary:hover{color:#bc3507}}</style>
<header><a href="/">← Arc</a><a href="/?area=all">All 2,600 ↗</a></header>
<h1>Studio index<em>.</em></h1>
<nav><a href="/arc.zip" download>Arc + Frontiers ↓</a><a href="/frontiers.zip" download>Previous 600 ↓</a><a href="http://127.0.0.1:4325/atlas.zip">Original 1,000 ↓</a></nav>
<p>Arc brings together 100 collections of ten variations. Each variation has its own opening photograph and a five-colour palette. The ten share a theme, interaction system and a twelve-second photographic film in two cuts. Each soundtrack is synthesized. Sound starts muted.</p>
<p>The product viewers use procedural 3D models. The athlete profiles and results are fictional. Store and reservation examples save choices locally. They do not place orders or reserve dates.</p>
<h2 id="results">Browser checks</h2>
<p>All 1,000 Arc sites passed the main control and layout checks in Chromium. Each walkthrough resized the opening scene to 1440 × 900, 390 × 844 and 768 × 1024, activated its primary control, and visited the notes at tablet width. We also tested one site per area in Firefox and WebKit. Browser engines ran on a desktop with emulated viewport dimensions. Screenshots use a scale factor of 0.6.</p>
<p>The first site in each collection received an additional menu and film playback check. File inspection covered all 200 film encodes. The tests record control state and screen bounds. They do not grade artistic merit or certify performance on a particular phone.</p>
<nav><a href="/arc-browser.json">1,020 walkthroughs</a><a href="/arc-controls.json">Search &amp; fallbacks</a><a href="/arc-films.json">Film streams</a><a href="/arc-catalog.json">Catalog</a><a href="/arc-media.json">Media hashes</a><a href="/proof.html">Frontiers report</a></nav>
<p>Photography from <a href="https://unsplash.com/license">Unsplash</a>. Source links accompany each site. The fictional brands are independent of the products and places shown. <a href="/sources.html">Font and Rive credits</a></p><nav>"""
html+=''.join(f'<a href="#a{i}">{escape(name)}</a>' for i,name in enumerate(areas))+'</nav>'
for i,title in enumerate(areas):
 html+=f'<section id="a{i}"><h2>{escape(title)}</h2><a href="/?area={10+i}">Explore all 100 ↗</a></section>'
 for j in range(10):
  offset=i*100+j*10
  items=sites[offset:offset+10]
  html+=f'<details><summary><b>{escape(items[0]["direction"])}</b><span>10 sites</span></summary><div class="tiles">'
  for k,a in enumerate(items):
   slug=a['slug']
   html+=f'<div><a class="cover" href="/?site={slug}"><img loading="lazy" src="/covers/{slug}.jpg" alt="">{escape(a["name"])} ↗</a><div class="links"><a href="/frames/{slug}-390.jpg">Phone</a><a href="/frames/{slug}-768.jpg">Tablet</a><a href="{escape(assets[offset+k]["source"])}">Photo</a></div></div>'
  html+='</div></details>'
save('arc.html',html+'</html>')

