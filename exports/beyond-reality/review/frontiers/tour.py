from library import *
from volumes import teams
from urllib.parse import urlencode
from html import escape
choice=[key for t in teams for key in json.load(open(t+'/picks.json'))]
assert len(choice)==len(set(choice))==64
source={d.name:d for d in scenes()}
entries={json.load(open(source[key]/'meta.json'))['collection']:key for key in choice}
if len(entries)!=64:
 print('missing',set(categories)-set(entries))
 for key in sorted(choice):print(key,json.load(open(source[key]/'meta.json'))['collection'])
assert len(entries)==64
pref=[]
html="""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>All 64 collections · New Frontiers</title>
<style>
@font-face{font-family:Sakae;src:url(../beyond.woff2);font-weight:100 900}
@font-face{font-family:Books;src:url(../fair-i.woff2)}
*{box-sizing:border-box}
body{background:#f5f4ef;color:#14141a;font:500 16px/1.43 Sakae,system-ui;min-height:100dvh;max-width:1920px;margin:auto;padding:0 4vw 6vw}
header,nav,.mast,section,footer,article a:last-child{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.68rem 1.43rem}
header,footer{padding:.61em 0;border-bottom:1px solid #c9c8c0}
a{min-height:46px;text-decoration:none;color:inherit;display:inline-flex;align-items:center}
header b{font-size:1.32rem;font-weight:720;letter-spacing:-.05em}
h1,h2,h3{margin:0;font-weight:600;line-height:1.08;letter-spacing:-.06em}
h1{font-size:clamp(2.85rem,7.5vw,9rem)}
h2{font-size:clamp(2rem,4.2vw,5.1rem)}
h3{font-size:clamp(1.47rem,2.3vw,3rem);padding:.55em 0 .16em;overflow-wrap:anywhere}
i{font:1.09em Books;letter-spacing:-.036em}
.mast{margin:2.5rem 0 1rem}
p{margin:0;max-width:42ch;text-wrap:pretty}
section{padding:1.5rem 0;border-top:1px solid #cccac5;margin-top:2.5rem}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:2rem 1.5vw}
article{border-bottom:1px solid #c9c8c0;display:flex;flex-direction:column;min-width:0;gap:.4rem}
article a:first-child{display:block}article a:last-child{margin-top:auto}
small{font:12px/1.26 ui-monospace,monospace;letter-spacing:.04em;text-transform:uppercase}
article img{display:block;width:100%;height:auto;aspect-ratio:1.6;background:#282529;border-radius:.58rem}
span{color:#a33510;font-size:.95rem}
#volumes{justify-content:start;margin-top:1.3em;gap:8px}
#volumes a{border-radius:50px;border:1px solid #c2c1bc;min-width:57px;justify-content:center}
footer{margin-top:4rem}
@media(min-width:1100px){main{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(hover:hover) and (pointer:fine){a:hover{color:#a33510}#volumes a:hover{background:#16161d;color:white}}
@media(max-width:630px){header nav{font-size:.88rem;width:100%;gap:.5rem}section{margin-top:1.4rem;padding:.85rem 0}.mast{margin:1.5rem 0 .7rem;gap:.9rem}}
</style></head><body>
<header><b>Sakae Anime</b><nav><a href="/">All 4,800</a><a href="/?volume=14">Latest 1,600</a><a href="preview.html?format=motion">Filmstrips</a><a href="evidence.html">Balance ↗</a></nav></header>
<div class="mast"><h1>New <i>Frontiers</i></h1><p>Explore 64 collections of 25 scenes each. Play a cover or open its collection to see every scene.</p></div>
<nav id="volumes">Jump to volume　<a href="#XIII">XIII</a><a href="#XII">XII</a><a href="#XI">XI</a><a href="#X">X</a></nav>"""
for i in range(3,-1,-1):
 roman=['X','XI','XII','XIII'][i]
 html+=f'<section id="{roman}"><h2>Volume <i>{roman}</i></h2><a href="/?volume={i+10}">All 400 ↗</a></section><main>'
 for key,label in vols[i].items():
    id=entries[key];pref.append(id)
    name=escape(json.load(open(source[id]/'meta.json'))['title'])
    href=escape(urlencode(dict(volume=i+10,collection=label)))
    html+=f'<article><a href="/?scene={id}"><img loading="lazy" src="thumbs/{id}.webp" alt="{name}"><h3>{escape(label)}</h3><small>▶　{name}</small></a><a href="/?{href}">View all 25 <span>↗</span></a></article>'
 html+='</main>'
html+='<footer><a href="#volumes">Back to top ↑</a><a href="/?volume=14">All new scenes ↗</a></footer></body></html>'
Path('collections.html').write_text(html)
Path('picks.json').write_text(json.dumps(pref))
