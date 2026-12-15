from preview import *
from html import escape
from urllib.parse import quote
def page(title,body):
 return """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>"""+title+""" · Sakae Anime</title><style>
 @font-face{font-family:Sakae;src:url(/beyond.woff2);font-weight:100 900}@font-face{font-family:Books;src:url(/fair-i.woff2)}
 *{box-sizing:border-box}body{color:#16161a;background:#f5f4ef;max-width:1790px;padding:0 4vw 6rem;margin:auto;font:500 16px/1.5 Sakae,system-ui;min-height:100dvh}main{padding-top:clamp(2rem,4vw,6rem)}header,nav,section,article div{display:flex;gap:.5rem 1.5rem;align-items:center;flex-wrap:wrap;justify-content:space-between}header{padding:.6rem 0;border-bottom:1px solid #bdbdb9}header strong{font-weight:710;font-size:1.4rem;letter-spacing:-.055em;display:flex;gap:.6rem;align-items:center}header strong:before{content:"";width:34px;height:30px;border-radius:100%;background:repeating-linear-gradient(110deg,#ee5725 0 4px,transparent 4px 6.5px)}
 a{color:inherit;min-height:46px;text-decoration:none;display:inline-flex;align-items:center}nav a{font-size:.96rem}small,output{font:12px/1.55 ui-monospace,monospace;letter-spacing:.055em;text-transform:uppercase}h1{font:610 clamp(3rem,7.3vw,8.2rem)/.99 Sakae,sans-serif;letter-spacing:-.068em;margin:.21em 0 .4em}i{font:400 1.11em/.8 Books,serif;letter-spacing:-.04em}h2{font-size:clamp(1.45rem,2.2vw,2.44rem);line-height:1.09;letter-spacing:-.04em;font-weight:580;margin:1.45em 0 .5em}p{max-width:66ch;font-size:clamp(1rem,1.3vw,1.26rem);line-height:1.55}section{align-items:flex-end;padding-bottom:1.6rem}section p{max-width:37ch;margin:0 0 1em}article{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,296px),1fr));gap:1.4rem}article a{display:block}img{display:block;width:100%;aspect-ratio:1.6;border-radius:7px;background:#e0ded6}article div{border-bottom:1px solid #c6c4be;padding:.6rem 0;gap:.35rem}article b{font-size:1.21rem;letter-spacing:-.03em;font-weight:590}article a[hidden]{display:none}input{font:inherit;padding:.6rem 1rem;border:1px solid #bdbdb9;border-radius:6px;background:#fffef9;min-height:46px;max-width:100%;width:340px}#links{justify-content:start;margin:1.6rem 0}#links a{border:1px solid #bdbdb9;border-radius:32px;padding:0 1.2rem}
 .table{max-width:100%;overflow:auto}table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums;text-align:right}td,th{padding:1px 6px;border-top:1px solid #c8c6be}th{font-weight:600}th:first-child{text-align:left;position:sticky;left:0;background:#f5f4ef;white-space:nowrap}td a{min-width:44px;justify-content:flex-end}.warm{color:#ad340a;background:#f2e7d7}ol{padding-left:1.4rem;columns:2;max-width:740px}li{break-inside:avoid}li a{text-decoration:underline;text-underline-offset:4px}
 @media(max-width:760px){ol{columns:1}header nav{width:100%;gap:.4rem}header nav a{font-size:.85rem}header{gap:0}th:first-child{font-size:.82rem;white-space:normal;min-width:127px}.table{border-right:1px solid #a4a29d}section{gap:4px}}
 @media(hover:hover) and (pointer:fine){a:hover{color:#ad340a}article a:hover img{outline:2px solid}}
 </style></head><body><header><strong>Sakae Anime</strong><nav><a href="/">All 10,000</a><a href="/?volume=100">New 5,200</a><a href="collections.html">Collections</a><a href="evidence.html">Checks</a></nav></header><main>"""+body+'</main></body></html>'
def views():
 new,plans,modules=load()
 allrows=new+archive
 series=collections.defaultdict(list)
 for r in allrows:series[r['category']].append(r)
 s='<small>Volumes I — XXVI</small><h1>Scene <i>collections</i></h1><section><input type="search" aria-label="Find a collection" placeholder="Find a collection"><output>'+str(len(series))+' collections</output></section><article>'
 for key,records in sorted(series.items(),key=lambda v:('team' not in v[1][0],v[0].lower())):
    r=records[0];k=r['id'];img='/'+('ten/' if 'team' in r else 'frontiers/' if r['volume']>=10 else '' if r['volume']==9 else 'archive/')+'thumbs/'+k+'.webp'
    s+='<a href="/?collection='+quote(key,safe='')+'"><img loading="lazy" src="'+img+'" alt="'+escape(r['title'])+'"><div><b>'+escape(key)+'</b><small>'+str(len(records))+' ↗</small></div></a>'
 s+="""</article><script>const q=document.querySelector('input'),links=[...document.querySelectorAll('article a')];q.oninput=()=>{const s=q.value.trim().toLowerCase();let n=0;for(const a of links){a.hidden=!a.textContent.toLowerCase().includes(s);if(!a.hidden)n++}document.querySelector('output').value=n+' collections'}</script>"""
 put(out/'collections.html',page('Collections',s))
 matrix=collections.Counter((r['id'][4:6],r['world'])for r in allrows)
 assert set(matrix.values())=={83,84} and len(matrix)==120
 s="""<small>Volumes I — XXVI　 /　 10,000 scenes</small><section><h1>Catalog <i>checks</i></h1><p>Each visual world has 1,000 scenes. Every department has 833 or 834. Choose a cell to see the artwork behind the count.</p></section><div class="table" tabindex="0" role="region" aria-label="Department by visual world"><table><thead><tr><th>Department</th>"""+''.join('<th><a href="/?style='+str(i+1)+'" title="'+name+'">'+str(i+1).zfill(2)+'</a></th>'for i,name in enumerate(names))+'<th>Total</th></tr></thead><tbody>'
 for j,title in sorted(dept.items()):
    s+='<tr><th><a href="/?dept='+j+'">'+escape(title)+'</a></th>'
    for i,name in enumerate(names):
       n=matrix[j,name]
       s+='<td class="'+('warm'if n==84 else '')+'"><a href="/?dept='+j+'&amp;style='+str(i+1)+'" aria-label="'+escape(title+' · '+name+' · '+str(n))+'">'+str(n)+'</a></td>'
    s+='<th>'+str(sum(matrix[j,name]for name in names))+'</th></tr>'
 s+='</tbody></table></div><h2>Visual worlds</h2><ol>'+''.join('<li><a href="/?style='+str(i+1)+'">'+name+'</a></li>'for i,name in enumerate(names))+'</ol>'
 summary=json.loads(Path('totals.json').read_text())
 nearest=json.loads(Path('nearest.json').read_text())
 high={l:max(x[l][1]for x in nearest.values())for l in ('desktop','phone')}
 s+=f"""<h2>Inside the new 5,200</h2>
 <p>Volumes XIV–XXVI contain {len(set(r['category']for r in new))} collection names and {sum(r['scroll'] for r in new):,} scroll-driven scenes. The scenes use shared Svelte components. Each scene has its own composition file, with parameters for layout, shape, motion and color. Use Inspect to see the code, score, screenshots and raw browser report.</p>
 <nav id="links"><a href="/?volume=100&amp;tech=Scroll%20choreography">Browse scroll scenes ↗</a><a href="summary.json">Measurements ↗</a><a href="controls.json">Spatial controls ↗</a><a href="../frontiers/evidence.html">Earlier 4,800 ↗</a></nav>
 <h2>What the browser measured</h2>
 <p>Chromium rendered each addition at 390 × 844, 768 × 1024 and 1440 × 900 CSS pixels, with a 0.65 device scale. An extra phone run used reduced motion. We checked horizontal overflow, control sizes, frame changes, console errors and layout stability. The highest observed layout shift score was {summary['cls']:.5f} against a limit of 0.05.</p>
 <p>Every new scene changed between resting frames on phone and desktop. Desktop tests checked for animation frames and WebGL contexts left active after leaving the scene. Scroll tests moved forward and back on phone and desktop and measured pixel changes. These measurements include any ambient motion. The spatial collections also passed 110 control tests, including 84 checks for reversible scrolling. These tests cover a sample of interactions.</p>
 <h2>Visual similarity</h2>
 <p>We compared desktop and phone stills separately using DINOv2 Small embeddings. The closest pair involving a new scene scored {high['desktop']:.5f} on desktop and {high['phone']:.5f} on phone. The review threshold was 0.85 cosine similarity. The archive comparisons used the earlier PNG renders. New frames used the WebP gallery previews.</p>
 <p>The 0.85 cutoff screens this gallery for close pairs. It is separate from the training release test across three seeds. One frame can miss similarities in timing and interaction. These are engineering checks. Artistic quality remains a judgment for the viewer.</p>"""
 put(out/'summary.json',json.dumps(dict(scenes=len(allrows),worlds=names,departments=dept,cells={j:[matrix[j,w]for w in names]for j in dept},new=summary,closestNew=high),indent=1))
 put(out/'evidence.html',page('Catalog checks',s))
if __name__=='__main__':views()
