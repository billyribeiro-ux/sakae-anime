from audit import *
from html import escape as e
site=base/'site'
site.mkdir(exist_ok=True)
def copy(src,dst):
 if dst.exists() and src.stat().st_size==dst.stat().st_size and dst.read_bytes()==src.read_bytes():return
 dst.parent.mkdir(parents=True,exist_ok=True)
 shutil.copyfile(src,dst)
def page(title,body):
 header=(base/'gallery.html').read_text().split('</head>')[0].replace('Beyond Reality · Sakae Anime',title+' · Sakae Anime')
 return header+"""<style>
 body{max-width:1350px}h1{font-size:clamp(3rem,9vw,9rem);margin:4rem 0}h2{margin:3rem 0 1.1rem}p{max-width:75ch;font-size:1.1rem;margin-bottom:1.2rem}
 table{border-collapse:collapse;width:100%;max-width:60rem}td,th{padding:.68em .1em;text-align:left;font-variant-numeric:tabular-nums;border-bottom:1px solid var(--line)}th{border-color:var(--ink)}td:not(:first-child),th:not(:first-child){text-align:right}
 a{text-decoration:underline}details{border-top:1px solid var(--line);padding-block:1em}summary{min-height:44px;cursor:pointer}li{padding:.2em 0}
 </style></head><body><header><strong><span class="badge"></span>Sakae Anime</strong><nav><a href="/?volume=9">All studies</a><a href="credits.html">About</a><a href="evidence.html">Evidence</a></nav></header><h1>"""+title+'</h1>'+body+'</body></html>'
def assemble():
 font=base/'workers/100/verifiers/harness/node_modules/@fontsource/instrument-serif'
 copy(font/'LICENSE',site/'fair-LICENSE.txt')
 for style,ext in [('normal',''),('italic','-i')]:copy(font/'files'/('instrument-serif-latin-400-'+style+'.woff2'),site/('fair'+ext+'.woff2'))
 brand=base/'workers/100/verifiers/harness/node_modules/@fontsource-variable/bricolage-grotesque'
 copy(brand/'LICENSE',site/'beyond-LICENSE.txt')
 copy(brand/'files/bricolage-grotesque-latin-wght-normal.woff2',site/'beyond.woff2')
 locations={d.name:d for d in scenes()}
 data={i:json.loads((d/'meta.json').read_text()) for i,d in locations.items()}
 curated=json.loads((base/'picks.json').read_text())
 assert len(curated)==len({data[i]['collection'] for i in curated})==16
 cards=[]
 order=json.loads((base/'order.json').read_text())
 if 'preview' in sys.argv:order.extend(sorted(set(data)-set(order)))
 assert len(data)==len(order)==400
 for id in order:
    d=locations[id];m=data[id];title=m['title'];category=categories[m['collection']]
    world=m['visual_world'].replace('_',' ').capitalize()
    libs=[k for k in m['libraries'] if not k.startswith('@fontsource') and k!='svelte']
    if m['requires_webgl']:libs.append('WebGL')
    search=' '.join([id,title,category,world,m.get('brand',''),m['prompt'],*m['libraries'],*libs]).lower()
    parts=[f.name for f in d.iterdir() if f.suffix in ['.ts','.js','.glsl','.css']]
    cards.append(dict(files=parts,id=id,title=title,category=category,world=world,libs=libs,summary=m['prompt'].split('Use scoped vanilla')[0].strip(),search=search))
 comparison=[{k:r[k] for k in ['id','category','title']} for r in cards]
 (site/'compare.html').write_text((base/'compare.html').read_text())
 (site/'gallery.html').write_text((base/'gallery.html').read_text().replace('PICKLIST',json.dumps(curated)).replace('DATAROWS',json.dumps(cards,ensure_ascii=False).replace('</','<\\/')))
 body='<p>Original motion studies for Sakae Anime. Each work includes a local Svelte source file, prompt, library list, verification record and frame captures. Select Inspect on any study to see the details.</p>'
 (site/'credits.html').write_text(page('About the <em>series</em>',body))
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
 def read(name):
    copy(base/(name+'.json'),site/(name+'.json'))
    return json.loads((base/(name+'.json')).read_text())
 v=read('verification')['entries'];c=read('coverage')['new'];s=read('similarity');mo=read('motion');perf=read('performance')
 assert len(v)==400 and all(r['exit_code']==0 for r in v.values())
 music=[r['mobile_probe']['audio'] for r in v.values() if r['category']=='Sound worlds']
 assert len(music)==25 and all(r['silentOnEntry'] and r['peak']>0 and r['tempo']!=r['changed'] for r in music)
 scans=read('trajectories')
 assert len(scans['entries'])==400 and all(len(r['mobile_probe']['frames'])==6 for r in v.values())
 for f in (base/'motion').glob('*.webp'):copy(f,site/'motion'/f.name)
 assert len(list((site/'motion').glob('*.webp')))==400
 allrows=perf['rows']
 slow=[r for r in allrows if r['p95']>50]
 worst=max(r['max'] for r in allrows)
 pauses=sum(gap>100 for r in allrows for gap in r['gaps'])
 highest=max(r['max_cls'] for r in v.values())
 total=sum(s[k]['pairs_tested']+s[k]['previous_vs_new']['count'] for k in ['phone','desktop'])
 assert total==2399600
 body=f"""<p>All 400 studies passed the project verifier. The gallery uses the same source files that produced the captures. Open Inspect beneath any study to read its brief, Svelte component and individual verdict.</p>
 <h2>What ran</h2><p>Every component passed SvelteKit sync, Vite+ checks and build, TypeScript and the Svelte autofixer. Chromium checked 390 × 844, 768 × 1024 and 1440 × 900, plus a reduced-motion run. No horizontal overflow or console, page or WebGL errors appeared at the three standard sizes. The highest cumulative layout shift was {highest:.4f}.</p>
 <p>All desktop studies registered a motion delta and passed the unmount check. {c['webgl_required']} used WebGL and passed a canvas contrast test. The combined player also loaded, exercised and exited each scene in a touch-enabled phone viewport. No tracked WebGL or audio contexts remained open. All 25 sound worlds waited for activation before creating audio. Each produced an analyser signal, stopped playback, accepted a tempo change and played again.</p>
 <p><a href="verification.json">Source hashes and browser checks ↗</a></p>
 <h2>Visual comparisons</h2>
 <p>We compared phone and desktop captures against each other within each size and with the 2,800 earlier studies. None of the {total:,} DINOv2-small cosine scores exceeded 0.85. This screen can flag similar still frames. It cannot grade artistic quality or detect every repeated motion. The 16 collections share design systems, interaction patterns and code.</p>
 <table><tr><th>Highest similarity</th><th>New pairs</th><th>Earlier work</th></tr>"""
 for k in ['phone','desktop']:
    body+=f"<tr><td>{k.title()}</td><td>{s[k]['max']:.4f}</td><td>{s[k]['previous_vs_new']['max']:.4f}</td></tr>"
 body+=f"""</table><p><a href="similarity.json">Nearest frames ↗</a>　<a href="motion.json">Motion maps ↗</a></p>
 <h2>Closer look at motion</h2>
 <p>Each filmstrip contains six mobile captures, three before and three around an action. Compare the changing regions of each image sequence using the <a href="trajectories.json">motion comparisons ↗</a>. The measurements include control movement. Timing varies with browser load. A scene may settle or wait for input. Select Inspect in the gallery to open a strip.</p>
 <p><a href="/">All scenes ↗</a></p>
 <h2>Frame timing</h2><p>Each of 16 highlights ran in desktop headless Chromium with SwiftShader. Of the 16 runs of 40 browser frame intervals each, {len(slow)} had a 95th percentile over 50 ms. There were {pauses} intervals over 100 ms. The longest gap was {worst} ms. These short runs do not predict hardware frame rates or performance on physical phones.</p>
 <table><tr><th>Highlight</th><th>Median</th><th>95th percentile</th></tr>"""
 for r in allrows:
    id=r['id']
    body+=f"""<tr><td><a href="/?scene={id}">{e(v[id]['title'])}</a></td><td>{r['median']} ms</td><td>{r['p95']} ms</td></tr>"""
 body+='</table><p><a href="performance.json">View all intervals ↗</a></p><h2>Further checks</h2>'
 for link,label in [('coverage','Source patterns and libraries'),('product','Interactive workflows'),('typography','Type and scroll interactions'),('spatial','3D scenes and shaders')]:
    body+=f'<p><a href="{link}.json">{label} ↗</a></p>'
 (site/'evidence.html').write_text(page('Evidence',body))
if __name__=='__main__':
 assemble()
 if 'final' in sys.argv:evidence()

