from pathlib import Path
import re,json,math,random,sys
base=Path(__file__).parent
project=Path('/Users/billyribeiro/model-data-bank/projects/sakae-anime')
lock=json.loads((project/'SAKAE_ANIME_LOCK.json').read_text())
worlds=lock['inventiveness_and_diversity_policy']['visual_worlds']
depts={int(k[:2]):k for k in lock['dataset_targets']['department_sft_quotas']}
# base, type, accent, accent type, secondary, highlight
swatches=[
 ['160f12 fff1c8 ff6944 180d0b 562632 f4c366','211624 f8e4da fdbc63 2c111a 623d75 f46e62','061a21 f8eed2 f48a52 190e0e 233e4b 7ee7c7'],
 ['f6f3ea 171a21 c6361c fff6e6 f9cc4c 224fa6','f8f8f4 07172b 1943b6 fff9e5 f45725 c7daed','f9cf32 152126 172323 f9df52 fa852a 1160c4'],
 ['f3ead9 342d28 82371b fff8e5 a3ad8f c18961','fcf5eb 2d2331 593367 fbf2dd e1bf9f 967650','eee7d9 242f2f 185a5a fff6d6 cf9966 887663'],
 ['2425ce fdf9dc e4fb51 0f121a 131583 fe785b','fb5a23 1b1312 1d1917 fff3bc ff9a22 411ec1','1a1919 f6f4ec eef654 1a1616 5e51e1 f35a33'],
 ['0c1624 e4eeff 9cd8ff 17172a 34539f bbeaed','dee3eb 19223a 35386e f3f7ff 8f94aa 514eef','1a121f fdeaff fab5eb 301528 4d344f 8a9ef5'],
 ['d0cfbe 222720 47412a fff6de b39a48 545750','252320 eadfcd e7b870 28221b 46433b e2dcd0','f2e6ce 292725 7c471f f6f1e0 948c75 b86f45'],
 ['f1eee3 25271f 972d24 fbeed4 99aba4 e86943','1b2223 f1ead1 ff6b50 190f0a 4d5e64 e9c889','d2d9d2 131b1d 164351 f2f2e6 c84e32 f1eed1'],
 ['102f29 f4f0cb c7e66d 203125 317869 f9b281','e3e4c7 233327 235542 f8f8e1 d5923d 7e995d','f2e3ed 4a2244 7f2a5e fef2df c68e8c af9cb9'],
 ['061828 dff4ff 6ee9ff 081e2b 184d68 ff9745','091a19 eff8e6 66e3ad 112924 2a4c44 f69e53','e2e6df 172535 14479a eff8ff 92a2a8 e4591c'],
 ['210f36 fceeff fdaaee 2c103a 6730b3 73ffdf','101335 f2f2ff 99c2ff 091223 5031c2 fc74ac','ede6fc 2a1449 531fad f6f3ff bd80ef fd7137']]
fonts=['space-grotesk','inter','newsreader','archivo','plus-jakarta-sans','rethink-sans','instrument-serif','fraunces','jetbrains-mono','bricolage-grotesque']
def fill(s):
 for key,val in env.items():s=s.replace('@'+key+'@',str(val))
 return s
def init(dept,no,brand,title,world,variant,font=None):
 global env
 f=font or fonts[world]
 bg,ink,accent,on,second,high=swatches[world][variant%3].split()
 env=dict(D=dept,N=no,ID=f'SFT-{dept:02}-O{no}',B=brand,T=title,W=world,V=variant,BG='#'+bg,INK='#'+ink,A='#'+accent,ON='#'+on,S='#'+second,H='#'+high,F=f,FONT=f.replace('-',' ').title()+(' Variable' if f!='instrument-serif' else ''),FONTLIB='@fontsource-variable/'+f if f!='instrument-serif' else '@fontsource/instrument-serif/latin-400.css',WT=400 if f=='instrument-serif' else 490 if f in ['newsreader','fraunces'] else 640 if f=='jetbrains-mono' else 740)
 return env
layouts=[
 ('"h f" "a f"','minmax(345px,1fr) 1.6fr','aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}'),
 ('"h h" "f a"','1.9fr 1fr','header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}'),
 ('"f h" "f a"','1.6fr 1fr','article{border-top:8px double currentColor;border-bottom:8px double currentColor;padding-block:28px}header{text-align:center}aside{align-self:center}button{border:1px solid;border-radius:7px}h1{font-style:italic}'),
 ('"f h" "f a"','1.4fr 1fr','header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}'),
 ('"h f" "a f"','1fr 1.6fr','main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}'),
 ('"a f" "a h"','minmax(307px,1fr) 1.55fr','header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}'),
 ('"f h" "f a"','1.47fr 1fr','header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}'),
 ('"h f" "a f"','1fr 1.38fr','header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}'),
 ('"f h" "f a"','1.74fr 1fr','article{background:var(--paper);box-shadow:0 0 0 12px var(--paper),0 0 0 13px var(--line)}header{padding:16px;background:var(--key);color:var(--on)}button{border-radius:2px}main{background:repeating-linear-gradient(60deg,var(--paper) 0 6px,var(--tint) 6px 9px)}'),
 ('"h a" "f a"','1.67fr minmax(318px,1fr)','header{text-align:center}h1{font-style:italic}aside{border-inline-start:2px solid var(--key);padding-inline-start:1.2em}button{border-radius:23px}')]
quota=json.loads((base/'quota.json').read_text())
ids=[k for o in json.loads((base/'groups.json').read_text()) for k in o]
def sid(coll,n):return list(quota)[ids.index(coll)*25+n-1]
def revise(coll,n,op):
 p=base/'scenes'/sid(coll,n)
 (p/'CandidateScene.svelte').write_text(op((p/'CandidateScene.svelte').read_text()))
 (p/'ready').touch()
def make(coll,n,name,sub,brief,physics,script,art,ui,css='',html=False,view='0 0 600 520',font=None):
 if sys.argv[1:] and str(n) not in sys.argv[1:]:return
 scene=sid(coll,n);i=ids.index(coll);d=int(scene[4:6]);vol=int(scene[-4:])-n
 world=quota[scene]
 v=(n*3+n//7+i*2)%3;l=(n*7+n//4+i*3)%10
 e=init(d,vol+n,name+' '+['Timbre','Shuffle Works','Collection House','Records','Form Studies','Arena','Transit Co','Atlas Series','Material Lab','Mechanica','Editions','Insights','Workshop','Pieces','Overland','Supply'][i],name,world,v,font)
 area,cols,custom=layouts[l]
 adjust=(i*13+n*3+n//7)%17
 custom+=[
 'article{border-inline:1px solid var(--line);padding:clamp(7px,1vw,18px)}',
 'main{background:linear-gradient(155deg,var(--tint) 51%,var(--paper) 51%)}',
 'figure{background:radial-gradient(var(--line) .7px,transparent .9px) 0 0/18px 18px}',
 'aside{border:1px dashed var(--key);padding:16px}h1{text-transform:uppercase;font-size:clamp(31px,4.1vw,51px)}',
 'main{background:radial-gradient(ellipse at bottom left,var(--tint),transparent 70%),var(--paper)}figure{border-block:1px solid var(--line);padding-block:6px}',
 '@media(min-width:940px){article{grid-template-areas:"h" "f" "a";grid-template-columns:1fr}header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap}aside{display:flex;flex-wrap:wrap;justify-content:center;align-items:center}aside>*{min-width:110px}}' if not html else 'h1{letter-spacing:-.055em}',
 'figure{border-radius:20px;background:var(--tint)}',
 'main{background:linear-gradient(90deg,var(--tint) 25%,var(--paper) 25%)}',
 'header{text-align:center}article{padding-bottom:16px;border-bottom:10px solid var(--key)}',
 'figure{padding:12px;border:1px solid var(--line);background:var(--tint)}',
 'header{border-top:6px solid var(--key);padding-top:12px}',
 'article{gap:16px}aside{box-shadow:4px 4px 0 var(--key);padding:12px;border:1px solid}',
 'main{background:repeating-linear-gradient(45deg,var(--paper) 0 42px,var(--tint) 42px 44px)}',
 'h1{font-style:italic}header{padding-block-end:11px;border-bottom:3px double var(--ink)}',
 'header{text-align:center}figure{background:radial-gradient(ellipse closest-side,var(--tint) 79%,transparent 80%)}',
 'aside{background:var(--tint);padding:15px}figure{border-radius:14px}',
 'main{background:linear-gradient(-35deg,var(--paper) 63%,var(--tint) 63%)}'][adjust]
 hsize='clamp(34px,4vw,57px)' if l in [1,3,5,9] or max(map(len,name.split()))>=9 or world==8 else 'clamp(41px,5.5vw,80px)'
 enters=['translateY(50px) rotate(7deg)','translateX(-32px) scale(.85)','scale(.62) rotate(-12deg)','rotateX(45deg)','scale(1.2)','translateY(-55px)','rotateY(50deg)','rotate(-18deg)','translateX(45px)','scaleY(.57)'][l]
 body=fill('''<script lang="ts">
  import '@FONTLIB@';
'''+script+'''
</script>

<main>
  <article>
    <header><span>'''+sub+'''</span><h1>@T@</h1></header>
    <figure>
      <svg viewBox="'''+view+'''" role="img" aria-label="@T@" fill="none" stroke-linecap="round" stroke-linejoin="round">
'''+art+'''
      </svg>
    </figure>
    <aside>
'''+ui+'''
    </aside>
  </article>
</main>

<style>
  main{--paper:@BG@;--ink:@INK@;--key:@A@;--on:@ON@;--wash:@S@;--alt:@H@;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:@WT@ '''+hsize+'''/.98 '@FONT@',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:'''+('56dvh' if l in [1,5,9] else '76dvh')+''';animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:'''+enters+'''}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:'''+area+''';grid-template-columns:'''+cols+'''}'''+('header{align-self:end}aside{align-self:start}' if l not in [1,5,9] else '')+'''}
  '''+custom+'''
  '''+css+'''
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
''')
 if html:
    body=body[:body.index('      <svg')]+fill(art)+'\n'+body[body.index('    </figure>'):]
    body=re.sub(r'  svg\{display:block;[^}]*\}', '  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}',body)
 body=body.replace('grid-template-areas:"h" "f" "a"', 'grid-template-areas:'+['"h" "f" "a"','"f" "h" "a"','"h" "a" "f"'][(n//4+i)%3])
 if 'aria-pressed' not in body.split('<style>')[0]:body=body.replace('button[aria-pressed=true],','')
 if 'class="go"' not in body:body=body.replace(',.go{','{')
 p=base/'scenes'/e['ID'];p.mkdir(exist_ok=True)
 meta=dict(id=e['ID'],department=depts[d],title=name,brand=e['B'],collection=coll,tier='T2',teacher_model='openai',visual_world=worlds[world],requires_webgl=False,libraries=['svelte',e['FONTLIB'].split('/latin')[0]],prompt=f"Build {name} for the {coll} collection. {brief} Use Svelte 5.60.2, SvelteKit 3.5.2, vp, pnpm and scoped OKLCH CSS. Make it mobile-first at 390×844, 768×1024 and 1440×900 with 100dvh, clamp() type, ≥44×44px targets, 0px horizontal overflow, @media (hover: hover) and (pointer: fine) guards and prefers-reduced-motion: reduce.",think=f"{name} takes the form of a {sub.lower()} exhibit. {physics} Enter via {enters} with cubic-bezier(.19,.76,.22,1) and settle immediately in reduced motion. Stack from 390×844 to 768×1024 and split into {cols} columns at 1440×900.")
 for lib in ['d3-scale','d3-shape','matter-js','motion','animejs','gsap']:
    if "from '"+lib+"'" in body:meta['libraries'].append(lib)
 (p/'meta.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n')
 (p/'CandidateScene.svelte').write_text(body)
 (p/'ready').touch()
gradient='''<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs>'''
def gl(shape):
 return '<'+shape+'/>'+'<'+re.sub('fill=(?:"[^"]*"|{[^}]*})','fill="url(#glaze)"',shape)+'/>'
rangeCss='label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}'
row='nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}'

