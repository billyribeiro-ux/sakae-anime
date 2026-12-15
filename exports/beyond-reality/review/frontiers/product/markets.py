from studio import *
products=[
('After Five','Film rental','Noir Vista Duet','1c112a f3b865 e75b32 874cb0','''<g transform="translate(296 252) rotate({-18+active*16})">
  <rect x="-235" y="-164" width="470" height="328" rx="51" fill="#373240"/>
  <rect x="-206" y="-122" width="412" height="245" rx="31" fill={ink}/>
  <path d="M-176 66H183M-172 92H181" stroke="#30172a" stroke-width="13"/>
  {#each [-98,98] as x(x)}<circle cx={x} cy="-27" r="83" fill="#241f26"/><circle cx={x} cy="-27" r="50" stroke="#ffe3b1" stroke-width="39" stroke-dasharray="42 36"/>{/each}
</g>'''),
('Juice Stand','Cold press','Lime Berry Gold','fcd928 8ba923 c22d43 f07a2e','''<path d="M0 347H600V520H0" fill="#f14f24"/>
<g transform="rotate({-17+active*18} 310 297)">
<rect x="184" y="94" width="228" height="344" rx="52" fill={ink} stroke="#fffbd8" stroke-width="14"/>
<rect x="235" y="41" width="129" height="73" rx="9" fill="#252826"/>
<ellipse cx="300" cy="263" rx="89" ry="99" fill="#fffade"/>
<text x="301" y="280" font-size="51" text-anchor="middle" fill="#181425" font-weight="900">POP</text>
<path d="M210 143V253" stroke="#fff7" stroke-width="18"/></g>'''),
('Koi Paper','Journals','Reed Pine Coal','d9d7c2 bd4526 275542 33302b','''<circle cx="381" cy="207" r="167" fill="#f6eacc"/>
<g transform="rotate({active*15-18} 297 224)"><rect x="149" y="60" width="321" height="421" fill="#b19b73"/>
<rect x="142" y="40" width="320" height="420" fill={ink}/><path d="M169 54V441" stroke="#fff5" stroke-width="5" stroke-dasharray="8 16"/>
<path d="M218 261Q368 241 399 149Q409 321 282 307L212 394 233 309 198 282Z" fill="#fff2dd"/>
<circle cx="378" cy="209" r="7" fill="#161714"/></g>'''),
('Fruit Box','Orchard trays','Pear Gala Plum','1b4836 87b846 d24733 864b8b','''<rect x="75" y="67" width="450" height="393" rx="39" fill="#ddb175" stroke="#8e6336" stroke-width="19"/>
{#each Array(12) as _,j(j)}<g transform="translate({133+110*(j%4)} {127+130*Math.floor(j/4)})">
<ellipse rx="53" ry="55" fill={ink}/><ellipse rx="53" ry="55" fill="url(#glaze)"/><ellipse transform="rotate(-37)" cx="38" cy="-26" rx="21" ry="9" fill="#255537"/><ellipse cx="-18" cy="-21" rx="9" ry="15" fill="#fff6"/></g>{/each}'''),
('Laser Disc','Record orders','Glow Ultraviolet Warm','21143f f378be 7565fa f4bc63','''<circle cx="304" cy="256" r="220" fill={ink}/>
{#each Array(9) as _,i(i)}<circle cx="304" cy="256" r={118+i*11} stroke="#34154e" stroke-width="3"/>{/each}
<circle cx="304" cy="256" r="93" fill="#1e173c"/><circle cx="304" cy="256" r="24" fill="#fff4da"/>
<path d="M249 70 290 135 426 84 393 56" fill="white" opacity=".7"/>'''),
('Steel Dept','Bicycle parts','Ash Mist Ice','121b32 6b86ab b4dcdf 7d7ecb','''<g transform="translate(300 260) rotate({active*23})"><circle r="195" stroke={ink} stroke-width="58" stroke-dasharray="36 25"/><circle r="162" stroke={ink} stroke-width="43"/>
{#each Array(6) as _,j(j)}<path transform="rotate({j*60})" d="M0 0V-161" stroke={ink} stroke-width="46"/>{/each}
<circle r="59" fill="#192434" stroke={ink} stroke-width="19"/><circle r="29" stroke="#e4ebff" stroke-width="5"/></g>'''),
('Casa Alta','Linen bundles','Wheat Clay Olive','dfbc8f edd4a0 b6734e 637141','''{#each Array(6) as _,i(i)}
<g transform="translate({95+36*Math.sin(i)} {368-61*i}) rotate({4*Math.sin(i*1.28)})">
<rect width="392" height="83" rx="42" fill={i%2?ink:"#f4dfc2"} stroke="#8e6849" stroke-width="3"/>
<path d="M109 0V83M303 0V83" stroke="#583727" stroke-width="9" stroke-dasharray="4 9"/>
<path d="M44 45H365" stroke="#44332533" stroke-width="6"/></g>{/each}'''),
('Kiosk 51','Poster series','Jolt Snap Heat','f7efdb 163bb4 e84127 16151a','''<rect x="124" y="27" width="352" height="466" fill={ink}/>
<text x="142" y="264" font-size="259" font-weight="900" fill="#fff7d9">{51+active}</text>
<path d="M150 317H433M150 362H433M150 411H433" stroke="#fcda27" stroke-width="24"/>'''),
('Forge Works','Pendant lights','Brass Rust Iron','49423a e9ac59 a2512a 1c252c','''<path d="M299 0V194" stroke="#e3cdab" stroke-width="12"/>
<path d="M198 287 84 543H517L413 287Z" fill="#fbeaaf4d"/><circle cx="300" cy="293" r="103" fill="#fff7c0"/>
<path d="M102 285Q106 99 298 99Q476 100 498 285Z" fill={ink}/><path d="M102 285Q106 99 298 99Q476 100 498 285Z" fill="url(#glaze)"/>'''),
('Scan Optics','Field supplies','Blue Orange Mint','102432 5fcadf f18442 6fe8ae','''<path d="M127 42V472H470V42Z" stroke={ink} stroke-width="7"/>
<circle cx="300" cy="258" r="176" stroke={ink} stroke-width="79"/><circle cx="300" cy="258" r="135" fill="#2f4863"/>
<circle cx="300" cy="258" r="103" stroke="#132130" stroke-width="55" stroke-dasharray="33 19"/><circle cx="264" cy="221" r="41" fill="#fff7"/>'''),
('Night Shift','Ticket series','Front Box Deck','391525 de6842 b33535 efb665','''<path d="M-10 0H600V492H0" fill="#271826"/>
{#each [0,1,2] as i(i)}<g transform="rotate({(i-1)*21} 313 305) translate({28*i} {-39*i})">
<rect x="97" y="193" width="381" height="214" rx="23" fill={i===2?ink:"#9a5d43"} stroke="#34201f" stroke-width="4"/>
<path d="M388 206V390" stroke="#271826" stroke-width="8" stroke-dasharray="1 20"/>
<text x="124" y="335" fill="#fff2d4" font-size="102">N°{i+1}</text></g>{/each}'''),
('Pool Toy','Float rental','Lemon Sky Char','fc6121 f5e84e 2d26d7 111925','''<path d="M0 299H600V520H0" fill="#2f2dbd"/>
<ellipse cx="335" cy="365" rx="213" ry="69" fill="#1f1140"/>
<g transform="rotate(-17 300 219)"><ellipse cx="300" cy="219" rx="185" ry="126" stroke={ink} stroke-width="119"/>
<ellipse cx="300" cy="219" rx="185" ry="126" stroke="#fff6de" stroke-width="117" stroke-dasharray="89 158" stroke-linecap="butt"/></g>'''),
('Salt Bar','Tea blends','Ocha Rice Moss','ddd5bf 306853 b36132 445241','''<circle cx="391" cy="206" r="150" fill="#cc4927"/>
<path d="M97 216Q115 448 299 448Q482 448 504 216" fill={ink}/>
<ellipse cx="300" cy="213" rx="205" ry="89" fill="#f8efdf"/>
<ellipse cx="300" cy="220" rx="167" ry="65" fill="#879b42"/>
<path d="M297 201Q196 187 177 220Q306 178 385 231" fill="#efe1a5"/><path d="M204 387H389" stroke="#e8e6c4" stroke-width="8"/>'''),
('Apricot','Jam batches','Peach Plum Fig','ece8ac dc7729 953c5b 894031','''<rect x="148" y="95" width="306" height="364" rx="78" fill={ink}/>
<rect x="148" y="95" width="306" height="364" rx="78" fill="url(#glaze)"/>
<rect x="164" y="57" width="274" height="72" rx="17" fill="#315944"/><ellipse cx="300" cy="289" rx="128" ry="91" fill="#fff2d8"/>
<circle cx="299" cy="304" r="53" fill={ink}/><ellipse transform="rotate(-28 324 241)" cx="324" cy="241" rx="36" ry="14" fill="#427434"/>'''),
('Moon Glass','Vase editions','Pink Iris Blue','231426 f5b7de b485e1 6d9cd4','''{#each Array(18) as _,j(j)}
<ellipse cx="300" cy={66+j*22} rx={173+64*Math.sin(j*.43+4)} ry="38" fill={ink} fill-opacity=".47" stroke="#ffecff" stroke-width="4"/>{/each}'''),
('Chrome Set','Watch bands','Silver Storm Opal','11172a d9e8ff 7897b5 b6bbff','''<g transform="rotate(26 300 259)">
{#each Array(10) as _,j(j)}<rect x="206" y={21+j*49} rx="19" width="188" height="44" fill={ink}/>{/each}
<rect x="159" y="118" width="282" height="275" rx="80" fill="#212539" stroke={ink} stroke-width="19"/>
<path d="M300 193V260L355 275" stroke="white" stroke-width="14"/><circle cx="300" cy="260" r="16" fill="#f19842"/></g>'''),
('Paper Goods','Wrap rolls','Pearl Bark Brick','e7cca4 fff3da 774029 b5684b','''<g transform="rotate(-19 300 251)">
{#each Array(4) as _,j(j)}<rect x={81+j*109} y="75" width="108" height="361" fill={ink}/>
<rect x={81+j*109} y="75" width="108" height="361" fill="url(#glaze)"/>
<ellipse cx={135+109*j} cy="75" rx="54" ry="21" fill="#fef2d2"/><ellipse cx={135+109*j} cy="75" rx="23" ry="9" fill="#37231d"/>
<path d="M{88+j*109} 243h94" stroke="#714321" stroke-width="23" stroke-dasharray="5 8"/>{/each}</g>'''),
('Spin Print','Zine bundles','Mono Vermilion Indigo','fbe031 191922 dc3722 183cb1','''<g transform="rotate(13 288 260)">
{#each Array(7) as _,j(j)}<rect x={184-j*9} y={37+j*9} width="309" height="344" fill={j===6?ink:"#fff7da"} stroke="#15151f" stroke-width="5"/>{/each}
<text x="142" y="305" font-size="173" font-weight="900" fill="#fdf4e1">SP</text><path d="M174 373H396" stroke="#ffbc42" stroke-width="33" stroke-dasharray="3 9"/></g>'''),
('Rail Goods','Handle kits','Wood Brass Zinc','393833 995735 d6933f bcbcb1','''{#each [0,1,2] as i(i)}<g transform="translate({128+i*174} 257)"><rect x="-46" y="-161" width="92" height="322" rx="44" fill={ink}/><circle cy="-151" r="63" fill={ink}/><circle cy="147" r="63" fill={ink}/><path d="M-15 -150V148" stroke="#fff6" stroke-width="12"/></g>{/each}'''),
('Air Office','Flight tags','Dash Plus Edge','092734 69ced7 7dd1a8 e48243','''<g transform="rotate({active*15-18} 300 260)"><path d="M135 454V123L199 50H396L465 123V454Z" fill={ink}/>
<circle cx="300" cy="111" r="27" fill="#103040"/><path d="M164 338H441" stroke="#182134" stroke-width="109" stroke-dasharray="4 16 9 8"/><text x="174" y="244" font-size="88" fill="#12202f">T0{active+1}</text></g>'''),
('Late Hours','Concert merch','Red Gold Peach','231222 e54139 f8ba55 f88368','''<path d="M203 54Q298 147 391 54L563 133 499 269 420 225V469H177V225L103 269 38 133Z" fill={ink}/>
<circle cx="295" cy="265" r="93" fill="#261620"/><path d="M264 216 351 265 264 313Z" fill={ink}/>'''),
('Courtside','Sneaker store','Black Blue Zest','e9e02f 111121 2329b7 f56525','''<g transform="rotate(-16 300 250)">
<path d="M45 239Q126 279 169 113L282 98 382 221Q566 239 550 329L550 383H54Z" fill={ink}/>
<path d="M65 362H540" stroke="#f7f3d8" stroke-width="57"/><path d="M284 156 218 199M319 195 254 237M354 233 291 270" stroke="white" stroke-width="15"/></g>'''),
('Mist Pack','Scent samples','Red Tea Wood','ded5cb b0422c 3c5845 76523a','''<circle cx="221" cy="223" r="173" fill="#f1e8ca"/><rect x="172" y="175" width="266" height="259" rx="35" fill={ink} stroke="#ece9dd" stroke-width="17"/><rect x="239" y="48" width="122" height="131" rx="15" fill="#352b23"/><path d="M201 284H412" stroke="#fff1db" stroke-width="89"/><circle cx="306" cy="287" r="33" fill={ink}/>'''),
('Mauve Field','Cut stems','Rose Sun Iris','f7dba8 933e54 dd7b4f 725490','''{#each Array(7) as _,j(j)}
<g transform="rotate({j*15-45} 300 441)">
<path d="M300 554V144" stroke="#315741" stroke-width="8"/><ellipse cx="300" cy="254" rx="21" ry="78" fill="#54832d" transform="rotate(31 299 297)"/>
<path d="M239 104 280 142 302 76 334 139 356 89Q373 189 299 189Q227 189 239 104" fill={ink} stroke="#952744" stroke-width="5"/></g>{/each}'''),
('Aurora','Festival badges','Night Pink Cloud','221439 8c72d9 ea7ab9 64dae8','''<path d="M100 0 241 218M500 0 361 218" stroke={ink} stroke-width="57"/>
<rect x="158" y="163" width="284" height="310" rx="47" fill={ink}/>
<path d="M235 201H365" stroke="#271539" stroke-width="19"/>{#each Array(7) as _,j(j)}<ellipse transform="rotate({j*27} 300 337)" cx="300" cy="337" rx="96" ry="29" stroke="#fffada" stroke-width="4"/>{/each}''')]
for n,(name,sub,names,palette,art) in enumerate(products,1):
 m=(n-1)//5
 bg,*colors=['#'+c for c in palette.split()]
 base=7+n*2
 mode=n%6
 motion=n%2==1
 physics='Use Motion springs for tactile scale feedback.' if motion else 'Use the Anime.js outBack easing to settle the new choice.'
 importname='motion' if motion else 'animejs'
 animate=('''    const enter=animate(node,{scale:[.81,1.05,1]},{duration:.58});
    clean=()=>enter.cancel();''' if motion else '''    const enter=animate(node,{scale:[.8,1],duration:640,ease:'outBack'});
    clean=()=>enter.revert();''')
 script='''  import {animate} from "'''+importname+'''";
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const names='''+json.dumps(names.split())+''';
  const colors='''+json.dumps(colors)+''';
  let active=$state(0);
  let ink=$derived(colors[active]);
  let units=$state(3);
  const rates='''+json.dumps([base,base+4,base+7])+''';
  let saved=$state([0,0,0]);
  let clean:(()=>void)|undefined;
  function preview(i:number,button:HTMLButtonElement){
    active=i;clean?.();
    const node=button.closest('article')?.querySelector<SVGSVGElement>('figure svg');
    if(!node||prefersReducedMotion.current)return;
'''+animate+'''
  }
  onDestroy(()=>clean?.());
'''+[
 '''  let total=$derived(saved.reduce((sum,q,i)=>sum+q*rates[i],0));
  function add(){saved[active]+=units}''',
 '''  let tier=$derived(units>=6?80:100);
  let quote=$derived(Math.ceil(units*rates[active]*tier/100));
  function add(){saved[active]=quote}''',
 '''  let stock=$derived(15-saved[active]);
  function add(){if(units<=stock)saved[active]+=units}''',
 '''  let reserve=$derived(12-saved.reduce((a,b)=>a+b,0));
  function add(){if(units<=reserve)saved[active]+=units}''',
 '''  let merged=$derived((units+saved[active])*rates[active]);
  function add(){saved[active]+=units}'''][m]
 script=script.replace('from "'+importname+'";',"from '"+importname+"';")
 namesui='<section>{#each names as label,i(i)}<button aria-pressed={active===i} onclick={e=>preview(i,e.currentTarget)}><i style:background={colors[i]}></i>{label}</button>{/each}</section>'
 heading=['Register a batch at the counter','Calculate tiered quotes, with 20% off six or more','Manage fifteen units per option in the reservation desk','Allocate a shared dozen between options','Update an existing order by variant'][m]
 metric=['Basket · €{total}','Quote · €{quote}','{stock} units left','{reserve} of 12 free','After add · €{merged}'][m]
 detail=['{saved[active]} in basket','{tier===80?"20% discount":"20% off 6+"} · Saved €{saved[active]}','{saved[active]} reserved','{saved[active]} allocated','Existing €{saved[active]*rates[active]}'][m]
 disable=['','','disabled={units>stock}','disabled={units>reserve}',''][m]
 unit=['Add batch','Save quote','Reserve','Allocate','Add units'][m]
 headingui='<output>'+metric+'</output>'
 info='<small>{names[active]} · '+detail+'</small>'
 unitprice='<span>€{rates[active]} per unit</span>' if m!=3 else '<span>€{rates[active]} per unit · €{units*rates[active]}</span>'
 ui=unitprice+'\n<label>Units · {units}<input type="range" bind:value={units} min="1" max="9"/></label>\n'+info+'''\n<nav><button class="go" '''+disable+''' onclick={add}>'''+unit+'''</button><button disabled={!saved[active]} onclick={()=>saved[active]=0}>Clear option</button></nav>'''
 svg='<svg viewBox="0 0 600 520" fill="none" role="img" aria-label="'+sub+'" stroke-linecap="round">'+(gradient if 'glaze' in art else '')+'<rect width="600" height="520" fill="'+bg+'"/>'+art+'</svg>'
 main,aside=[(svg+namesui,headingui+ui),(svg+headingui,namesui+ui),(headingui+svg,namesui+ui),(namesui+svg,headingui+ui),(svg,headingui+namesui+ui),(svg,namesui+headingui+ui)][mode]
 css=row+rangeCss+'svg{width:100%;display:block;max-height:56dvh}section{display:flex;gap:8px;flex-wrap:wrap}section button{flex:1;font-size:14px}i{display:block;border:1px solid var(--line);width:26px;height:26px;margin:auto auto 7px}output{display:block;font:500 clamp(25px,2.6vw,45px) Georgia,serif}small{font-size:16px}nav button{padding:.4em .5em}'+[
 'section{padding:10px}section button{border-radius:28px}i{border-radius:50%;display:inline-block;vertical-align:middle;margin:0 6px 0 0}svg{border-radius:7%}',
 'figure{position:relative}svg{border-radius:52% 52% 5px 5px}output{background:var(--key);color:var(--on);padding:.6em;text-align:center}section button{min-height:84px}i{border-radius:50%}',
 'output{border-block:2px solid var(--ink);padding:12px 0;margin-bottom:18px}section{display:grid;gap:4px}section button{display:flex;align-items:center;gap:12px;border-radius:2px}i{margin:0;width:38px;height:21px}',
 'section{background:var(--tint);padding:9px}section button{font-weight:bold}figure{border-bottom:9px double var(--ink)}svg{max-height:49dvh}i{width:60%;height:13px}',
 'svg{border-radius:50% 8px 50% 8px}output{font-style:italic}i{height:46px;width:46px;border-radius:50%}section button{border-radius:90px 90px 4px 4px;padding:17px 6px}',
 'figure{border:1px solid;padding:13px;background:var(--tint)}section button{border-radius:5px;flex:1 0 29%}i{border-radius:3px 45px;width:38px;}aside{background:var(--paper);padding:21px}'][mode]
 make('markets',n,name,sub,heading+'. Preview three colors and clear any option. Use local state only.',physics.replace('Motion springs','Motion scale keyframes')+' Roll up quantities by variant and preserve all other edits.',script,main,aside,css,html=True)

