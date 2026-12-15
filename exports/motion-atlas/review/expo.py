from audit import *
from html import escape as e
site=base/'site'
site.mkdir(exist_ok=True)
def copy(src,dst):
 if dst.exists() and src.stat().st_size==dst.stat().st_size and dst.read_bytes()==src.read_bytes():return
 dst.parent.mkdir(parents=True,exist_ok=True)
 shutil.copyfile(src,dst)
def page(title,body):
 header=(base/'gallery.html').read_text().split('</head>')[0].replace('Motion atlas · Sakae Anime',title+' · Sakae Anime')
 return header+"""<style>
 body{max-width:1350px}h1{font-size:clamp(3rem,9vw,9rem);margin:4rem 0}h2{margin:3rem 0 1.1rem}p{max-width:75ch;font-size:1.1rem;margin-bottom:1.2rem}
 table{border-collapse:collapse;width:100%;max-width:60rem}td,th{padding:.68em .1em;text-align:left;font-variant-numeric:tabular-nums;border-bottom:1px solid var(--line)}th{border-color:var(--ink)}td:not(:first-child),th:not(:first-child){text-align:right}
 a{text-decoration:underline}details{border-top:1px solid var(--line);padding-block:1em}summary{min-height:44px;cursor:pointer}li{padding:.2em 0}
 </style></head><body><header><strong><span class="badge"></span>Sakae Anime</strong><nav><a href="/">All studies</a><a href="credits.html">Credits</a><a href="evidence.html">Evidence</a></nav></header><h1>"""+title+'</h1>'+body+'</body></html>'
def assemble():
 data={d.name:json.loads((d/'meta.json').read_text()) for d in scenes()}
 cards=[]
 order=json.loads((base/'order.json').read_text())
 assert len(data)==len(order)==400
 for id in order:
    m=data[id];title=m['title'];category=categories[m['collection']]
    world=m['visual_world'].replace('_',' ').capitalize()
    libs=[k for k in m['libraries'] if not k.startswith('@fontsource') and k!='svelte']
    if m['requires_webgl']:libs.append('WebGL')
    search=' '.join([id,title,category,world,m.get('brand',''),m['prompt'],*m['libraries'],*libs]).lower()
    cards.append(dict(id=id,title=title,category=category,world=world,libs=libs,summary=m['prompt'].split('Use scoped vanilla')[0].strip(),search=search))
 (site/'gallery.html').write_text((base/'gallery.html').read_text().replace('DATAROWS',json.dumps(cards,ensure_ascii=False).replace('</','<\\/')))
 body='<p>Image plates come from <a href="https://www.metmuseum.org/hubs/open-access">The Metropolitan Museum of Art Open Access collection</a>. Four silent video excerpts use NASA imagery from Wikimedia Commons. Each study loads a local reproduction or transcode. No endorsement is implied.</p><ol>'
 for id,m in data.items():
    if 'media' in m:
        v=m['media']
        caption=v.get('title',v.get('clip',''))
        body+=f'<li><a href="/?scene={id}">{e(m["title"])}</a>　{e(v["credit"])} · {e(caption)}　<a href="{e(v["source"])}">Source ↗</a></li>'
 (site/'credits.html').write_text(page('Media <em>credits</em>',body+'</ol>'))
 for d in scenes():
    if check(d)=='pass':
        for src in d.rglob('*'):
            if src.is_file() and src.name!='ready':copy(src,site/'scenes'/d.name/src.relative_to(d))
 for f in (base/'thumbs').glob('*.webp'):copy(f,site/'thumbs'/f.name)
 bld=base/'workers/100/verifiers/harness/build'
 for f in bld.rglob('*'):
    if f.is_file():copy(f,site/f.relative_to(bld))
 copy(bld/'200.html',site/'index.html')
def evidence():
 for name in ('verification','coverage','motion','similarity','performance'):
    copy(base/(name+'.json'),site/(name+'.json'))
 v=json.loads((site/'verification.json').read_text())['entries']
 c=json.loads((site/'coverage.json').read_text())
 sim=json.loads((site/'similarity.json').read_text())
 motion=json.loads((site/'motion.json').read_text())
 n=c['new'];old=c['previous']
 cls=max(r['max_cls'] for r in v.values())
 audio=[r for r in v.values() if r['mobile_probe'].get('audio',{}).get('peak',0)>0]
 actions=Counter(r['mobile_probe']['action'].split()[0] for r in v.values())
 body=f"""<p>400 studies. Individual builds and browser checks passed on all 400. All Svelte components returned zero issues and zero suggestions from the official Svelte autofixer. The combined build and a separate strict check of extracted component scripts also passed.</p>
 <nav><a href="verification.json">Individual checks</a><a href="coverage.json">Source coverage</a><a href="similarity.json">Image comparisons</a><a href="motion.json">Motion maps</a><a href="performance.json">Performance samples</a></nav>
 <h2>Browser checks</h2>
 <p>Chromium checked 390×844, 768×1024 and 1440×900 with an additional reduced-motion pass at desktop size. The worst standard layout shift was {cls:.4f}. Horizontal overflow was zero. All 400 passed motion detection and the desktop frame cleanup test. {n['webgl_required']} studies passed the WebGL coverage and pixel checks.</p>
 <p>Independent phone probes exercised a control or gesture in every study and checked release of tracked WebGL and audio contexts on exit. {len(audio)} sound studies produced nonzero analyser data. All four films played, paused and sought to a different frame. These are focused smoke tests. They do not cover every state or substitute for testing on physical devices.</p>
 <h2>Source coverage</h2>
 <p>The previous 400 repair studies used {old['layout_count']} structural signatures. The new collection uses {n['layout_count']}. The largest group fell from {old['largest_layout'][1]} to {n['largest_layout'][1]} files. The signature counts a fixed sequence of structural opening tags. It ignores CSS and artwork. Several studies intentionally share components or drawing methods.</p>
 <table><thead><tr><th>Source pattern</th><th>Prior 400</th><th>New 400</th></tr></thead><tbody>"""
 for k,count in n['techniques'].items():body+=f'<tr><td>{e(k)}</td><td>{old["techniques"][k]}</td><td>{count}</td></tr>'
 body+='</tbody></table><h2>Visual similarity</h2>'
 body+='<p>For each size, 79,800 pairs of screenshots were compared with quantized DINOv2-small. The comparison uses one still per viewport. New collection results follow.</p>'
 for key in ['desktop','phone']:
    score=sim[key]
    body+=f'<p>{key.capitalize()} · {len(score["above_085"])} pairs above 0.85. Maximum cosine similarity {score["max"]:.5f}.</p>'
 body+=f"""<p>Across the separate motion maps, {len(motion['pairs_above_098'])} pairs exceed 0.98. A match means roughly the same areas of the screen changed between two frames. It does not establish identical animation. The source and motion flags are included to guide curation.</p>
 <h2>Interaction reports</h2><nav><a href="spatial.json">3D and GPU</a><a href="product.json">Workflows, physics and transitions</a><a href="typography.json">Type, SVG, scroll and browser motion</a></nav>
 <h2>Frame pacing</h2><p>The single-tab performance sample covers one scene per collection. Ten scenes had a median browser frame interval of 16.7 ms, two had 33.3 ms. The longest sampled gap was 183.4 ms. These are short software-rendered measurements, not a sustained frame-rate guarantee. Individual samples and memory readings are included above.</p>
 <h2>Interpretation</h2>
 <p>These results establish what was built and exercised. Human aesthetic preference, production GPU performance, training impact and cross-seed diversity require separate evaluation. The candidates are staged in the inbox. The training set, benchmark and model were left untouched.</p>"""
 (site/'evidence.html').write_text(page('Test <em>record</em>',body))
if __name__=='__main__':
 assemble()
 if 'final' in sys.argv:evidence()

