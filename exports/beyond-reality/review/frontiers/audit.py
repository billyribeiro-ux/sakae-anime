from lab import *
import re,collections,html,statistics
from collections import Counter
from volumes import categories
patterns={
 'Canvas 2D':r"""getContext\(['"]2d""",'WebGL (manual context)':r"""getContext\(['"]webgl""",'Three.js':r"""['"]three['"]""",'OGL':r"""['"]ogl['"]""",
 'Framebuffers or render targets':r'createFramebuffer|RenderTarget','GPU transform feedback':r'createTransformFeedback|beginTransformFeedback',
 'Textures':r'sampler2D|createTexture|texture2D\(','GLSL ray marching':r'\b(?:march|raymarch|mapScene|sceneSDF|origin\+d\*ray|eye\+ray\*depth)\b',
 'GSAP':r"""['"]gsap['"]""",'GSAP timeline':r'gsap\.timeline\(','ScrollTrigger':r'\bScrollTrigger\b','GSAP Flip':r'\bFlip\.','Svelte FLIP':r'animate:flip',
 'GSAP SplitText':r'\bSplitText\b','GSAP ScrambleText':r'ScrambleTextPlugin','Motion paths':r'MotionPathPlugin',
 'Web Audio':r'new AudioContext\(','Web Animations API':r'\.animate\(','CSS keyframes':r'@keyframes','Typed CSS properties':r'@property ',
 'View Transitions API':r'startViewTransition','CSS scroll timelines':r'animation-timeline','SVG':r'<svg\b','Video':r'<video\b','Image':r'<img\b',
 'Pointer handlers':r"""['"]pointer(?:down|move)|onpointer(?:down|move)""",'Matter.js':r"""['"]matter-js['"]""",'Lenis':r"""['"]lenis['"]""",'Tempus':r"""['"]tempus['"]""",'Anime.js':r"""['"]animejs['"]""",'Motion':r"""['"]motion['"]""",
 'D3':r"""['"]d3(?:-scale|-shape)?['"]""",'Table':r'<table\b','Navigation':r'<nav\b','Dialog or popover':r'<dialog\b|\bpopover\b','SvelteKit navigation':r'\$app/navigation'}
def inspect(d):
 m=json.loads((d/'meta.json').read_text())
 s=(d/'CandidateScene.svelte').read_text()
 markup=re.sub(r'<(script|style)\b.*?</\1>','',s,flags=re.S)
 tags=re.findall(r'<(main|header|h1|figure|article|canvas|footer|section|nav|aside|table|h2)\b',markup)
 return {'id':d.name,'collection':m.get('collection'),'layout':' '.join(tags),'techniques':[k for k,r in patterns.items() if re.search(r,s)],'requires_webgl':m['requires_webgl'],'libraries':m['libraries'],'fonts':[x for x in m['libraries'] if x.startswith('@fontsource')]}
def coverage(ds):
 rows=[inspect(d) for d in ds]
 hist=Counter(x['layout'] for x in rows)
 return dict(count=len(ds),techniques={k:sum(k in r['techniques'] for r in rows) for k in patterns},webgl_required=sum(r['requires_webgl'] for r in rows),font_packages=len({x for r in rows for x in r['fonts']}),library_counts=Counter(l for r in rows for l in r['libraries']),layout_count=len(hist),largest_layout=hist.most_common(1)[0],layout_signatures=hist,entries=rows)
def measure():
 data={'method':'Count files once per source pattern. Layout signature is the ordered subset of opening tags main, header, h1, figure, article, canvas, footer, section, nav, aside, table and h2. It deliberately ignores styling, SVG internals and repeated rendered elements. These are coverage proxies, not separate design ratings. Library counts use metadata.','source_patterns':patterns}
 from baseline import summary,patterns as more
 patterns.update(more)
 data['previous']=json.load(open('before.json'))
 data['all']=summary(json.load(open('records.json')))
 data['new']=coverage(scenes())
 print(data['new']['techniques'],data['new']['largest_layout'],data['new']['layout_count'])
 (base/'coverage.json').write_text(json.dumps(data,indent=2))
def audit(final=False):
 data={};issues=collections.defaultdict(list)
 a={k:v for p in base.glob('*/af.json') for k,v in json.loads(p.read_text()).items()}
 schedule=json.load(open('plan.json'))
 studies=base/'workers/102/verifiers/harness/src/lib/studies'
 for d in scenes():
    id=d.name
    m=json.loads((d/'meta.json').read_text())
    assert id==m['id'] and m['department'].startswith(id[4:6])
    assert schedule[id]['visual_world']==m['visual_world'],id
    src=hashlib.sha256((d/'CandidateScene.svelte').read_bytes()).hexdigest()
    af=a.get(id,{})
    if af.get('issues')!=[] or af.get('suggestions')!=[] or af.get('sha')!=src:issues['autofixer'].append(id)
    if not all(x in m['prompt'] for x in ['390×844','768×1024','1440×900','44×44','100dvh','clamp()','@media (hover: hover) and (pointer: fine)']):issues['prompt'].append(id)
    if digest(d)!=digest(studies/id):issues['build'].append(id)
    test=base/'tests102'/(id+'.json')
    qa=json.loads(test.read_text()) if test.exists() else {}
    if not qa:issues['needs probe'].append(id)
    elif qa.get('sha')!=digest(d):issues['old probe'].append(id)
    elif qa['errors']:issues['probe errors'].append(id)
    if qa.get('tabletOverflow',0)>0:issues['tablet overflow'].append(id)
    if qa.get('sample',{}).get('overflow',0)>0:issues['probe overflow'].append(id)
    product=base/'product/tests'/(id+'.json')
    more=json.loads(product.read_text()) if product.exists() else None
    if d.parents[1].name=='product' and (not more or more['sha']!=src or more['errors']):issues['product'].append(id)
    if check(d)!='pass':
        issues[check(d)].append(id);continue
    log=(base/'logs'/(id+'.log')).read_text()
    v=json.loads((d/'verdict.json').read_text())
    assert log.startswith('[PASS] '+id) and v['source_sha256'][:12] in log and log.endswith('exit_code=0\n')
    g=v['gates']; r=g['chromium']
    assert len(r)==4 and r[-1]['reducedMotion']=='reduce'
    assert all(g[t]['ok'] for t in ['svelteKitSync','vpCheck','tscNoEmit','vpBuild'])
    assert all(x['overflowPx']==0 and x['cls']<=.05 and not any(x[k] for k in ['pageErrors','webglErrors','consoleErrors']) for x in r[:3])
    assert r[2]['motionDeltaDetected'] and not any(r[2]['unmountLeakAudit'].values()) and not r[0]['smallTapTargets']
    if m['requires_webgl']:
        if not r[2]['canvasPixelAudit']['nonFlat']:issues['blank'].append(id)
    for x in r[1:]:
        if x['smallTapTargets']:issues['small larger'].append(id);break
    png={f.name:hashlib.sha256(f.read_bytes()).hexdigest() for f in sorted((d/'renders').glob('*.png'))}
    assert len(png)==3
    data[id]=dict(title=m['title'],category=categories[m['collection']],world=m['visual_world'],source_sha256=digest(d),metadata_sha256=hashlib.sha256((d/'meta.json').read_bytes()).hexdigest(),frames=png,autofixer=af,exit_code=0,verifier_output=log.splitlines()[0],desktop_motion=True,desktop_unmount=r[2]['unmountLeakAudit'],max_cls=max(x['cls'] for x in r[:3]),webgl=m['requires_webgl'],max_overflow=max(x['overflowPx'] for x in r),mobile_probe=qa,workflow=more)
 print(len(data),'verified')
 for k,v in issues.items():print(k,len(v),v[:10])
 if final:
    assert not issues and len(data)==1600
    assert len({r['source_sha256'] for r in data.values()})==1600
    assert len({(r['category'],r['title']) for r in data.values()})==1600
    assert len(Counter(r['category'] for r in data.values()))==64
    assert max(Counter(r['world'] for r in data.values()).values())<=192
    assert all(re.fullmatch(r'SFT-\d{2}-O1[1234]\d{2}',id) for id in data)
    assert all(not r['mobile_probe']['release']['gl'] and not r['mobile_probe']['release']['audio'] for r in data.values())
    info=dict(verification='Project scripts/verify_scene.mjs hard-linked in isolated harness copies. SHA-256 of final source trees checked against individual verdicts and compiled gallery inputs. Full raw gates are in scenes/ID/verdict.json.',mobile='Additional combined SvelteKit player checks against the same scene sources at 390×844. Each study was loaded, probed and exited. Actions are smoke tests. Graphics contexts are checked for release. A separate workflow field records the product-specific tests.',performance='Each mobile probe records 12 consecutive animation frame intervals in ms and two JS heap readings in bytes, before interaction and shortly after exit without forcing garbage collection. Headless Chromium using ANGLE Metal where available, multiple builds and other browser checks in parallel. These samples show contention and are unsuitable as hardware frame rate or memory leak benchmarks.',entries=data)
    (base/'verification.json').write_text(json.dumps(info,indent=2,ensure_ascii=False))
 return data
if __name__=='__main__':
 if 'counts' in sys.argv:measure()
 audit('final' in sys.argv)

