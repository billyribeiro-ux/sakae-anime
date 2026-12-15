from edition import *
def desk(n,name,label,desc,engine):
 k=n//25
 group,task,control,options,affirm={
 7:('Weave room','Sample review','Repeat',['Single','Twin','Triple'],'Approve swatch'),
 10:('Scale room','Model review','Surface',['Solid','Mesh','Matte'],'Approve model'),
 11:('Glaze room','Firing sample','Finish',['Kiln','Satin','Glass'],'Keep finish'),
 14:('Parts desk','Assembly check','Inspection',['Normal','Sections','Edges'],'Mark checked')}[k]
 w=style(n)
 bg,a,b,c,d,e=colors(w,0)
 light=w in (1,2,4,6,8)
 ink='181920' if light else 'fff9ec'
 paper=['161319','f7f7f2','f8f3ea','1c1324','f1f0fe','14201c','f8f5eb','101c18','f6f8fa','160d2b'][w]
 accent=[d,a,b,c,b,c,a,d,b,c][w]
 family=['Instrument Serif','Archivo','Cormorant Garamond','Syne','Bricolage Grotesque','Plus Jakarta Sans','Newsreader','Fraunces','Space Grotesk','Unbounded'][w]+(' Variable' if w not in [0,2] else '')
 src=engine.split('<main>')[0].replace('let dial=$state(0);','''let dial=$state(0),preset=$state(0),approved=$state(false);
  let revise:(index:number)=>void=()=>{};
  function choose(index:number){preset=index;approved=false;revise(index)}''').replace('change=()=>{};','change=revise=()=>{};')
 idx=n%25+1
 layout=n%6
 note=['sample','item','study','object'][n%4]
 intro=f'<header><strong>{group}</strong><span>{task}</span></header>'
 frame=f'<figure><canvas {{@attach show}} aria-label="{desc}"></canvas><figcaption>3D · {label}</figcaption></figure>'
 title=f'<section><small>{note} &nbsp; {idx:02}/25</small><h1>{name}</h1></section>'
 widget=f"""<form onsubmit={{e=>{{e.preventDefault();approved=!approved}}}}>
    <fieldset><legend>{control}</legend>
      {{#each {options} as option,i (option)}}
        <button type="button" aria-pressed={{preset===i}} onclick={{()=>choose(i)}}>{{option}}</button>
      {{/each}}
    </fieldset>
    <label>Angle <input type="range" min="0" max="100" value={{dial}} oninput={{e=>{{dial=e.currentTarget.valueAsNumber;change(dial/100)}}}}/><output>{{Math.round(dial*1.43)}}°</output></label>
    <button type="submit">{{approved?'Undo':'{affirm}'}}</button>
    <small aria-live="polite">{{approved?'Confirmed':'In review'}}</small>
  </form>"""
 markup=[intro+title+frame+widget,intro+frame+title+widget,intro+title+widget+frame][n%3]
 lines=['"bar bar" "art name" "art form"','"bar bar" "name art" "form art"','"bar bar" "art art" "name form"','"bar bar" "art name" "art form"','"bar bar" "name art" "form art"','"bar bar" "name name" "art form"'][layout]
 cols=['1fr 31%','31% 1fr','1fr 55%','1fr 34%','35% 1fr','1fr 32%'][layout]
 rows=['auto 1fr 1fr','auto auto 1fr','auto 1fr auto','auto auto 1fr','auto 1fr 1fr','auto auto 1fr'][layout]
 rad=['1.65rem','0','0 56px','46% 46% 8px 8px','2px','4rem 0'][layout]
 return src+f"""<main>
  {markup}
</main>
<style>
  main{{--ink:#{ink};--sheet:#{paper};height:100dvh;background:var(--sheet);color:var(--ink);padding:3dvh 5vw;display:grid;grid-template:"bar" auto "name" auto "art" minmax(0,1fr) "form" auto/100%;gap:clamp(10px,2dvh,28px);font:550 14px/1.3 system-ui}}
  header{{grid-area:bar;display:flex;align-items:center;justify-content:space-between;padding-bottom:1rem;border-bottom:1px solid color-mix(in oklch,var(--ink) 32%,transparent)}}
  strong{{font-size:1.2rem;letter-spacing:-.05em}}strong::before{{content:"";display:inline-block;background:#{accent};width:.84em;height:.84em;margin-right:.6em;border-radius:{'50%' if n%2 else '2px'}}}
  section{{grid-area:name;align-self:end}}
  h1{{margin:.28em 0 0;font:{400 if w in [0,2] else 610} clamp(30px,9vw,57px)/1 "{family}",sans-serif;letter-spacing:-.05em;overflow-wrap:anywhere}}
  small,figcaption,legend{{font-size:11px;text-transform:uppercase;letter-spacing:.12em}}
  figure{{grid-area:art;position:relative;overflow:hidden;margin:0;min-height:0;background:radial-gradient(ellipse,#{a},#{bg});border-radius:{rad}}}
  canvas{{position:absolute;inset:0;width:100%;height:100%}}figcaption{{position:absolute;bottom:12px;left:12px;background:var(--sheet);padding:.56rem .84rem;border-radius:.55rem}}
  form{{grid-area:form;display:grid;grid-template-columns:auto 1fr;gap:13px 14px;align-items:center;align-self:center;min-width:0}}
  fieldset,label{{grid-column:1/-1;display:flex;align-items:center;gap:6px;border:0;margin:0;min-width:0;padding:0}}legend{{margin-bottom:9px}}
  input{{min-width:0;flex:1;height:46px;accent-color:#{accent}}}output,small{{text-align:right;font-variant-numeric:tabular-nums}}
  button{{border:1px solid color-mix(in oklch,var(--ink) 46%,transparent);font:inherit;font-size:13px;flex:1;min-width:44px;min-height:47px;padding-inline:9px;color:inherit;background:transparent;border-radius:{'2rem' if n%2 else '6px'};cursor:pointer}}
  [aria-pressed=true]{{border:2px solid #{accent};background:color-mix(in oklch,#{accent} 12%,transparent)}}
  [type=submit]{{background:var(--ink);color:var(--sheet);padding-inline:1.42rem}}
  @media (hover: hover) and (pointer: fine){{button:hover{{outline:2px solid #{accent}}}}}
  @media(min-width:768px){{main{{padding:4dvh 6vw}}}}
  @media(min-width:1100px){{main{{grid-template-areas:{lines};grid-template-columns:{cols};grid-template-rows:{rows};gap:4dvh 4vw}}h1{{font-size:min(5vw,7dvh)}}}}
</style>
"""

