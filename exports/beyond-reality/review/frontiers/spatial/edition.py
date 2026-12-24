from pathlib import Path
import math,re,json,sys
root=Path('/Users/billyribeiro/model-data-bank/projects/sakae-anime')
lock=json.loads((root/'SAKAE_ANIME_LOCK.json').read_text())
worlds=lock['inventiveness_and_diversity_policy']['visual_worlds']
departments=list(lock['dataset_targets']['department_sft_quotas'])
banned=json.loads((root/'benchmarks/FREEZE_MANIFEST.json').read_text())['blocklisted_brands_never_in_training']
suffix="Use Svelte 5.60.2 with SvelteKit 3.5.2, pnpm, vp and scoped vanilla OKLCH styles. Compose mobile-first from 390×844 through 768×1024 to 1440×900 with 0px horizontal overflow, 100dvh safe framing, clamp() typography, ≥ 44×44px targets and @media (hover: hover) and (pointer: fine) guards. Respect prefers-reduced-motion: reduce. Include an offline poster and clean up the rendering resources."
def loop(resize,free,px=1060,pen=False):
 return """    const policy=matchMedia('(prefers-reduced-motion: reduce)');
    const controller=new AbortController(), options={signal:controller.signal};
    let running=false, frame=0, last=0, t=0, goal=0, amount=0;
    function advance(stamp:number) {
      const dt=last?Math.min(.06,(stamp-last)*.001):0;
      t+=dt;last=stamp;
      amount=policy.matches?goal:goal+(amount-goal)*Math.exp(-7*dt);
      paint(t,amount);
      if(!policy.matches) frame=requestAnimationFrame(advance);
    }
    function resume(){
      cancelAnimationFrame(frame);
      last=0;
      if(running&&!document.hidden&&!gl.isContextLost()) advance(0);
    }
    change=value=>{goal=+value;resume()};
    function resize(){
      const w=node.clientWidth,h=node.clientHeight;
      if(!w||!h)return;
      const scale=Math.min(devicePixelRatio,1.65,MAX/Math.max(w,h));
      RESIZE
      resume();
    }
    const size=new ResizeObserver(resize);
    const sight=new IntersectionObserver(([item])=>{running=item.isIntersecting;resume()});
    resize();size.observe(node);sight.observe(node);
    node.addEventListener('webglcontextlost',()=>{node.style.opacity='0';cancelAnimationFrame(frame)},options);
    policy.addEventListener('change',resume,options);
    document.addEventListener('visibilitychange',resume,options);
    PEN
    return ()=>{
      cancelAnimationFrame(frame);controller.abort();size.disconnect();sight.disconnect();
      change=()=>{};
      FREE
    };""".replace('MAX',str(px)).replace('RESIZE',resize).replace('FREE',free).replace('PEN',"""node.addEventListener('pointermove',e=>{
      if(!policy.matches){pen.x=e.offsetX/node.clientWidth-.5;pen.y=.5-e.offsetY/node.clientHeight}
    },options);
    node.addEventListener('pointerleave',()=>{pen.x=pen.y=0},options);""" if pen else '')

quota=json.load(open('quota.json'))
uids=list(quota)
groups=[k for g in json.load(open('groups.json')) for k in g]
def deptof(n):return int(uids[n][4:6])
def style(n):return quota[uids[n]]
def choice(d,n):return not sys.argv[1:] or str(n) in sys.argv[1:]
packs=[
'241729 b82e33 ec9950 f9c34e fce9bc 43223c',
'f4db91 df2c17 164cd9 f4b525 fffff0 171929',
'f1decb b04139 00716f f8b751 fff7db 563a50',
'271845 ef4614 6440d3 dfff47 fbe9f7 372247',
'e0dbef 624bd3 1681a5 d6864c fbecef 29345c',
'122927 b44726 278477 da9a3a f1e3aa 18383e',
'f8efda e23317 1f535a ebaf49 fffff4 2a2437',
'112820 e84f54 3c9983 f3b623 fce8bd 254849',
'd1e6ec ff4a0b 155abf fcb340 fffcec 122646',
'160c32 d62d78 6245f3 36d8c7 ffe477 402058']
def colors(w,i):return packs[w].split()
def emit(dept,n,w,name,label,desc,note,action,engine,libs,L=None,mode=None):
 from alignment import adjust
 name,desc,note=adjust(n,name,desc,note)
 uid=uids[n];dept=deptof(n);w=style(n)
 k=n//25
 collection=groups[k]
 brand=name.replace(" ","")+[' Oceanics',' Observatory',' Flex Lab',' Antiquarium',' Microcosm',' Lumen Studio',' Earth Archive',' Cloth Archive',' Movement Works',' Form Cabinet',' Stone Office',' Kiln Studio',' Conservatory',' Jewel House',' Model Works',' Curio Club'][k]
 light=w in (1,2,4,6,8)
 bg,a,b,c,d,e=colors(w,0)
 ink='231d27' if light else 'fff5df'
 page=['141519','f5f2eb','f4efe6','130c15','f8f9ff','17201c','fffff8','0f1014','eaeaea','190f24'][w]
 fonts=['Instrument Serif','Archivo','Cormorant Garamond','Syne','Bricolage Grotesque','Plus Jakarta Sans','Newsreader','Fraunces','Space Grotesk','Unbounded']
 family=fonts[w]
 var=w not in (0,2)
 pkg='@fontsource'+('-variable' if var else '')+'/'+family.lower().replace(' ','-')
 font=pkg+('' if var else '/latin-400.css')
 family+=(' Variable' if var else '')
 serif=w in (0,2,6,7)
 pretty=name.upper() if w in (1,3,8,9) else name
 l=(9*n+dept*5+n//7)%14 if L is None else L
 edge=l in (1,5,8,12)
 aside=l in (0,3,4,7,10,11,13)
 width=len(pretty)*(.51 if serif else .89 if w==9 else .754 if w in (3,8) else .71)
 mobile=min(22,72/width)
 desktop=min(15,(29 if aside else 60)/width)
 mark=f'<p>{label}</p>'
 title=f'<h1>{pretty}</h1>'
 tag=['figure','section','div','article'][(n+(5 if n<25 else dept))%4]
 art=f'<{tag} class="art"><canvas {{@attach show}} aria-label="{desc}"></canvas></{tag}>'
 button=(n+(5 if n<25 else dept))%3==1 if mode is None else mode==0
 if button:
    widget=f'<button aria-pressed={{on}} onclick={{() => {{on=!on;change(+on)}}}}>{action}</button>'
    declare='let on=$state(false);'
    prompt=f'Add a “{action}” switch.'
    control="""button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:RAD}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}""".replace('RAD','2em' if l%2 else '5px')
 else:
    declare='let dial=$state(0);'
    widget=f'<label><span>{action}</span><input type="range" min="0" max="100" value={{dial}} oninput={{e => {{dial=e.currentTarget.valueAsNumber;change(dial/100)}}}} /><output>{{dial}}%</output></label>'
    prompt=f'Let visitors adjust “{action}” with a slider and see the result as a percentage.'
    control="""label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}"""
 markup=[
 f'<header>{mark}{title}</header>{art}<footer>{widget}</footer>',
 f'{art}<header>{title}{mark}</header><footer>{widget}</footer>',
 f'{title}{art}<aside>{widget}{mark}</aside>',
 f'{art}<aside>{title}{mark}{widget}</aside>',
 f'<header>{mark}{widget}</header>{art}{title}',
 f'{art}<aside>{widget}{mark}</aside>{title}',
 f'<header>{mark}{title}</header>{art}<div class="rail">{widget}</div>',
 f'{mark}{art}<footer>{title}{widget}</footer>',
 f'{art}{title}<footer>{mark}{widget}</footer>',
 f'<header>{widget}{mark}</header>{art}{title}',
 f'<aside>{title}{widget}</aside>{art}{mark}',
 f'{art}<header>{mark}{title}{widget}</header>',
 f'{art}{mark}<aside>{title}{widget}</aside>',
 f'<header>{title}{mark}</header><aside>{widget}</aside>{art}'][l]
 stack='display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)'
 line='display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap'
 css1=[
 f'header {{{stack}}} .art {{border-radius:46vw 46vw 0 0}}',
 f'header {{{stack}}} footer {{justify-self:end}}',
 f'aside {{{line}}} h1 {{text-align:center}} .art {{border-radius:1.75rem}}',
 f'aside {{{stack}}} .art {{border-radius:50%}}',
 f'header {{{line}}} h1 {{text-align:right}} .art {{border-radius:1vw 18vw 0 0}}',
 f'aside {{{line};border-bottom:1px solid}}',
 f'header {{{stack}}} .rail {{justify-self:end}} .art {{clip-path:polygon(5% 0,100% 0,95% 100%,0 100%)}}',
 f'footer {{{stack}}} p {{justify-self:end}}',
 f'footer {{{line}}} h1 {{text-align:right}}',
 f'header {{{line}}} .art {{border-block:2px solid}}',
 f'aside {{{stack}}} p {{justify-self:end}} .art {{border-radius:0 37% 0 37%}}',
 f'header {{{stack}}} .art {{clip-path:polygon(12% 0,100% 0,100% 88%,88% 100%,0 100%,0 12%)}}',
 f'aside {{{stack};justify-items:end}}',
 f'header {{{stack}}} aside {{justify-self:end}} .art {{border-inline:1px solid}}'][l]
 right='main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3}'
 left='main {grid-template-columns:3fr 2fr;grid-template-rows:1fr}'
 big=[right+' header {align-self:center}','main {padding-inline:7vw} footer {justify-self:start}', 'main {padding-inline:9vw}',left+' aside {align-self:center}',right+' header {'+stack+'} h1 {text-align:left}', 'h1 {text-align:right}', 'header {'+line+'} .rail {justify-self:start}', 'main {grid-template-columns:3fr 2fr;grid-template-rows:auto 1fr} .art {grid-area:1/1/3/2} footer {align-self:end} p {justify-self:start}', 'footer {flex-direction:row-reverse}', 'main {padding-inline:11vw} h1 {text-align:right}',right+' aside {align-self:end} p {justify-self:start}',left+' header {align-self:end}', 'aside {justify-items:start}',right+' aside {justify-self:start}'][l]
 grid='align-content:space-between' if edge else 'grid-template-rows:'+('1fr auto' if l in [3,11] else 'auto auto 1fr' if l==13 else 'auto 1fr auto')
 stage=f'.art {{position:absolute;inset:0;z-index:-1}} .art::after {{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#{page}fb,transparent 36% 64%,#{page}fa)}}' if edge else ''
 sig=(a if light else d)
 if w in (6,4):sig=b
 imp,core=engine.split('BODY')
 target='button' if button else 'input'
 source=f"""<script lang="ts">
  import '{font}';
  import type {{Attachment}} from 'svelte/attachments';
  {imp.strip()}
  {declare}
  let change:(amount:number)=>void=()=>{{}};
  const show:Attachment<HTMLCanvasElement>=node=>{{
    {core.strip()}
  }};
</script>

<main>
  {markup}
</main>

<style>
  main {{--sheet:#{page};--ink:#{ink};color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);{grid};gap:clamp(12px,2.4dvh,28px)}}
  .art {{position:relative;background:radial-gradient(ellipse at 48% 45%,#{c} 3%,#{b} 21%,#{a} 29%,#{bg} 63%);margin:0;min-width:0;min-height:0;overflow:hidden}}
  canvas {{position:absolute;inset:0;width:100%;height:100%}}
  p {{margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}}
  p::before {{content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#{sig};clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}}
  h1 {{margin:0;font:{400 if not var else 540 if serif else 740} min({mobile:.2f}vw,13dvh)/.99 "{family}",{'serif' if serif else 'sans-serif'};letter-spacing:-.052em;white-space:nowrap}}
  {control}
  {target}:focus-visible {{outline:3px double currentColor;outline-offset:4px}}
  @media (hover: hover) and (pointer: fine) {{{target}:hover {{outline:2px solid oklch(72% .19 48);outline-offset:4px}}}}
  {stage}
  {css1}
  @media (min-width:768px) {{main {{padding-block:5dvh}} h1 {{font-size:min({min(mobile,desktop*1.4):.2f}vw,14dvh)}}}}
  @media (min-width:1200px) {{h1 {{font-size:min({desktop:.2f}vw,16dvh)}} {big}}}
</style>
"""
 if dept==10:
  from desk import desk
  source=desk(n,name,label,desc,source)
  prompt="Include three inspection presets, an angle slider and a reversible local approval decision."
 start=[f'Compose “{name}” for {brand} as a study in {collection}. Show {desc}.',f'Imagine {desc} for the {collection} collection. Title it “{name}” and caption it “{label}”.',f'I want a poster in motion for {brand}. Stage {desc} and name it “{name}”.',f'Design “{name}” for the {collection} collection. Depict {desc} with the caption “{label}”.'][n%4]
 shape='an edge-to-edge stage' if edge else 'a split between typography and art' if aside else 'a wide central frame'
 think=note+f' Stack the controls and stage within 390×844 and use {shape} at 1440×900. Approach the input with 1 − exp(−7Δt) and settle immediately for reduced motion. Release the frame loop, observers, listeners and GPU objects on unmount.'
 prompt+= {7:" Apply a spring and exponential drag to pointer movement.",8:" Support captured drag rotation and decaying inertia.",9:" Animate entrance and alternate-view reveals, skipping the curtain for reduced motion."}.get(dept,'')
 meta=dict(id=uid,department=departments[dept-1],title=name,brand=brand,collection=collection,tier='T3',teacher_model='openai',requires_webgl=True,visual_world=worlds[w],libraries=['svelte',pkg]+libs,prompt=start+' '+prompt+' '+suffix,think=think)
 for term in banned:assert not re.search(r'\b'+re.escape(term)+r'\b',meta['prompt']+think,re.I),term
 path=Path("scenes")/uid;path.mkdir(exist_ok=True)
 (path/'meta.json').write_text(json.dumps(meta,indent=2,ensure_ascii=False)+'\n')
 (path/'CandidateScene.svelte').write_text(source)

