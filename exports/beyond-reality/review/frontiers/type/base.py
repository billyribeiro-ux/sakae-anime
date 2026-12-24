from pathlib import Path
import json, math, sys, re
root=Path(__file__).resolve().parent
repo=Path('/Users/billyribeiro/model-data-bank/projects/sakae-anime')
lock=json.load(open(repo/'SAKAE_ANIME_LOCK.json'))
worlds=lock['inventiveness_and_diversity_policy']['visual_worlds']
depts=list(lock['dataset_targets']['department_sft_quotas'])
styles=[
['16182c fff4d9 e86145 843f5f','170d24 f5dacc e43b55 5d4289','0d1e1b f7eacc eaa958 316461','261011 ffdfa3 e46027 754921'],
['e9e4d3 221f1d 144dd5 ff532c','003eaf f6f1dd f3d62f 0b151b','eb3c18 161619 f4edda 37227d','edeecf 191814 08784a ff9957'],
['e7ddc9 372a23 975226 c2aa78','e7dfd5 242129 943634 355578','25180d f8e8cd e9ad67 c0542b','d6ccc0 342328 7b3626 75614c'],
['161615 f8f6dc f64316 c8ea26','090918 f3f4de e155ff a0ff00','5511d0 fffff0 faff44 f22a82','ff5126 13111b fdf3dc 401952'],
['e2e4f8 14132a 386add c0b3d8','0c1529 e7f0ff 4bfad4 555fb9','c2e7f0 222148 7421ab 55719a','1b2335 f3fbff 8fbeff b381d1'],
['171918 efede0 c05939 8f9b8f','e9dbc3 352c23 8c6426 92816d','242325 efe9df dbb78a 8e4f32','dad0ba 201f1c 8f351d a99760'],
['f1e1cd 1c2c2c ad1807 68867b','172326 daddc3 ff735d 7b9380','e3dfcf 232522 67584c a9462a','442323 f4ebd7 f38969 758573'],
['152d16 f7f29f ffba58 51895d','d4ddb5 213b21 b64125 699146','180f2b f3e2dc eb8cab 8e8adb','eaddda 392030 962446 cc8876'],
['130e2d f3f4f2 b4ed54 5667bb','f9ebd0 0b2146 004ecc ff6317','061a1c bef4de a3f431 428086','0a1029 dfe6ff 8c9cff 616ee2'],
['1c1539 e8fafa 88fcff c57ce7','e7dbff 231638 ac33af 5258d2','140a30 dbeaff 89fbea ff6772','062330 f7e8ff f57dcf 7170ef']]
families=['Instrument Serif','Archivo','Newsreader','Unbounded','Space Grotesk','Plus Jakarta Sans','Cormorant Garamond','Fraunces','JetBrains Mono','Bricolage Grotesque']
def fontinfo(w):
 family=families[w]
 key=family.lower().replace(' ','-')
 if w in (0,6):
    return (f'@fontsource/{key}/latin-400.css',family,'400')
 return ('@fontsource-variable/'+key,family+' Variable',str([400,850,500,850,560,700,400,480,500,770][w]))
def oklch(h):
 r,g,b=[int(h[i:i+2],16)/255 for i in [0,2,4]]
 r,g,b=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in [r,g,b]]
 l,m,s=[x**(1/3) for x in (.41222147*r+.53633254*g+.05144599*b,.21190350*r+.68069954*g+.10739696*b,.08830246*r+.28171884*g+.62997870*b)]
 L=.21045426*l+.79361779*m-.00407205*s
 a=1.9779985*l-2.4285922*m+.4505937*s
 b=.025904*l+.78277177*m-.80867577*s
 return f'oklch({100*L:.1f}% {math.hypot(a,b):.3f} {math.degrees(math.atan2(b,a))%360:.1f})'
def theme(w,k):
 return ' '.join(f'--{key}: {oklch(hex)};' for key,hex in zip(['paper','ink','spot','shade'],styles[w][k%4].split()))
def base(w,k):
 fi,font,weight=fontinfo(w)
 return f"""  main {{ {theme(w,k)}
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:{weight} clamp(1rem,1.6vw,2rem)/1.15 '{font}',sans-serif;
  }}
  button {{ border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:{['30px','0','1em','0','99px','0','50px','28px','2px','999px'][w]} }}
  button:focus-visible {{outline:3px solid currentColor;outline-offset:4px}}
  @media (hover: hover) and (pointer: fine) {{
    button:hover {{ background:var(--ink); color:var(--paper); border-color:var(--ink) }}
  }}"""
quota=json.loads((root/'quota.json').read_text())
labels=[k for v in json.loads((root/'groups.json').read_text()) for k in v]
def lookup(group,idx):
 scene=list(quota)[group*25+idx]
 return int(scene[4:6]),int(scene[-4:])-1101,quota[scene]
def save(dep,i,w,title,brand,prompt,note,code,libs=[],tier='T2'):
 scene=f'SFT-{dep:02d}-O{1101+i}'
 assert w==quota[scene],scene
 if sys.argv[1:] and str(1101+i) not in sys.argv[1:]: return
 out=root/'scenes'/scene
 out.mkdir(exist_ok=True,parents=True)
 prompt+= ' Use Svelte 5.60.2 and scoped vanilla OKLCH CSS. Start mobile-first at 390×844, adapt through 768×1024 to 1440×900 with 0px horizontal overflow, ≥44×44px touch targets, @media (hover: hover) and (pointer: fine) guards, 100dvh framing, fluid clamp() type and reduced motion support.'
 meta=dict(id=scene,department=depts[dep-1],tier=tier,title=title,collection=labels[list(quota).index(scene)//25],teacher_model='openai',visual_world=worlds[w],brand=brand,requires_webgl=False,libraries=['svelte',*([fontinfo(w)[0].split('/latin')[0]] if True else []),*libs],prompt=prompt,think=note)
 (out/'CandidateScene.svelte').write_text(code.strip()+'\n')
 (out/'meta.json').write_text(json.dumps(meta,indent=2,ensure_ascii=False)+'\n')


def loop(n,body,var="j"):
 return f"""{{#each Array.from({{length:{n}}},(_,index)=>index) as {var} ({var})}}
          {body}
        {{/each}}"""
def lens(src):
 return src.replace("@p","var(--paper)").replace("@i","var(--ink)").replace("@a","var(--spot)").replace("@b","var(--shade)")
