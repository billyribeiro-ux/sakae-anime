from studio import *
flip="""  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  import {prefersReducedMotion} from 'svelte/motion';
"""
motion='animate:flip={{duration:prefersReducedMotion.current?0:560,easing:quintOut}}'
for n,(title,sub,item,style) in enumerate([
 ('Midnight Keys','Grand piano','''<b style:height={27+k*9+'%'}><i></i></b>''','''b{background:#ffe3b8;border-radius:3px 3px 18px 18px;box-shadow:inset 0 -17px #bca175;display:grid;justify-items:center}i{width:42%;height:42%;background:#292024;border-radius:0 0 9px 9px}'''),
 ('Parcel Six','Freight elevator','''<b style:height={10+k*12+'%'}></b>''','''b{background:repeating-linear-gradient(0deg,#ed582e 0 23px,#33281c 23px 26px);border:3px solid #33281c}'''),
 ('Terra','Pottery class','''<b style:height={19+k*11+'%'}></b>''','''b{background:linear-gradient(90deg,#8e381d,#f4ca85 40%,#9b4124);border-radius:38% 38% 27% 27%;border-top:9px solid #632715;border-bottom:9px solid #753e23}'''),
 ('Tape Vault','Master tapes','''<b style:height={19+k*11+'%'}></b>''','''b{background:repeating-radial-gradient(circle at center,#262729 0 4px,#141011 4px 8px);border-radius:90px;border:7px solid #f7d148}'''),
 ('Crystal Row','Mineral assay','''<b style:height={18+k*11+'%'}></b>''','''b{background:linear-gradient(118deg,#c68bfa 33%,#baf3ff 33% 62%,#4877dc 62%);clip-path:polygon(50% 0,100% 19%,100% 89%,65% 100%,13% 88%,0 18%)}'''),
 ('Copperline','Switchboard','''<b style:height={17+k*12+'%'}></b>''','''b{background:linear-gradient(90deg,#8e4919,#fee5b9,#b17432);border-radius:40px;box-shadow:inset 0 11px #9b7028}'''),
 ('Canopy','Cypress grove','''<b style:height={24+k*10+'%'}></b>''','''b{background:linear-gradient(90deg,#305435 50%,#849f42 50%);clip-path:polygon(50% 0,100% 85%,57% 85%,57% 100%,43% 100%,43% 85%,0 85%)}'''),
 ('Balloon Race','Ballast crew','''<b style:height={24+k*10+'%'}><i></i></b>''','''b{background:linear-gradient(90deg,transparent 47%,#af9c70 47% 53%,transparent 53%)}i{display:block;width:100%;aspect-ratio:.7;border-radius:48% 48% 60% 60%;background:radial-gradient(ellipse at 36% 25%,#fff,#ff8044 33%,#8c1a14)}'''),
 ('Beacon Hill','Transmission array','''<b style:height={23+k*10+'%'}><i></i></b>''','''b{background:linear-gradient(90deg,transparent 44%,var(--key) 44% 56%,transparent 56%)}i{display:block;background:var(--alt);border-radius:50%;aspect-ratio:1;box-shadow:0 0 29px var(--alt)}'''),
 ('Melt','Neon candles','''<b style:height={22+k*10+'%'}><i></i></b>''','''b{background:linear-gradient(90deg,#813ff6,#e87aca);border-radius:16px 16px 0 0}i{display:block;margin:auto;width:58%;aspect-ratio:.72;border-radius:100% 0 100% 100%;background:#ffdd5d;transform:translateY(-89%) rotate(-33deg)}''')
],1):
 basic=n<=5
 make('sorting',n,title,sub,'Order the '+sub.lower()+' from low to high. '+('Swap two keys and count exchanges.' if basic else 'Move individual entries left or right and undo changes.')+' Allow replay.','Stable keyed buttons keep object identity. FLIP measures first and last positions then eases the displacement with quintic decay.',
 flip+"""  let order=$state("""+json.dumps(random.Random(n).sample(range(1,7),6))+""");
  let selected=$state("""+('-1' if basic else '3')+""");
  let history=$state<number[][]>([]);
  let done=$derived(order.every((v,i)=>i+1===v));
  function swap(a:number,b:number){
    if(a===b)return;
    history.push(order.slice());
    [order[a],order[b]]=[order[b],order[a]];
  }
"""+("""  function pick(i:number){
    if(selected===-1){selected=i;return}
    swap(selected,i);selected=-1;
  }""" if basic else """  function move(by:number){
    const i=order.indexOf(selected);swap(i,i+by)
  }"""),'''<div>{#each order as k,i(k)}
<button '''+motion+''' aria-pressed={selected==='''+('i' if basic else 'k')+'''} onclick={()=>'''+('pick(i)' if basic else 'selected=k')+'''}>'''+item+'''<strong>{k}</strong></button>
{/each}</div>''',
 '''<span>{history.length} moves</span>
<output>{done?'In order!':'Arrange 1 through 6'}</output>
'''+('''<em>Tap two pieces to swap.</em>''' if basic else '''<nav><button disabled={order[0]===selected} onclick={()=>move(-1)}>← Left</button><button disabled={order[5]===selected} onclick={()=>move(1)}>Right →</button></nav>''')+'''
<nav><button disabled={!history.length} onclick={()=>order=history.pop()??order}>Undo</button><button class="go" onclick={()=>{order=[order[5],...order.slice(0,5)];history=[];selected='''+('-1' if basic else '3')+'''}}>Rotate</button></nav>''',
 row+'''div{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;height:clamp(290px,58vw,495px);align-items:end;padding:4px}div button{height:100%;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;gap:8px;border:0;box-shadow:none;border-radius:6px;padding:.4em .1em;background:transparent}strong{font:600 20px monospace;padding:12px 0;border-top:1px solid var(--line)}output{font-size:clamp(21px,2.1vw,31px)}'''+style,True)

for n,(title,sub,names,icon,ratio) in enumerate([
 ('After Hours','Night market','Neon Jazz Tea Film','<circle r="35"/><circle r={8+4*k} fill="#24152c"/>','1'),
 ('Proof Set','Color press','Gold Coral Blue Mint','<path d="M-38 37V-37H38V37Z"/><path d="M-23 28 27 -29" stroke="#fff" stroke-width="12"/>','.66'),
 ('Petit Four','Bakers box','Honey Plum Cocoa Rose','{#each [0,60,120] as a(a)}<ellipse transform="rotate({a})" rx="42" ry="19"/>{/each}<circle r="13" fill="#fff3a5"/>','1.35'),
 ('Side A','Cassette deck','Loop Beat Vox Outro','<rect x="-49" y="-34" width="98" height="68" rx="8"/><path d="M-17 0H17" stroke="#1b1921" stroke-width="23" stroke-dasharray="5 25"/>','1.7'),
 ('Night Bus','City loop','Hill Park Arcade Wharf','<path d="M0 43Q-72 -29 0 -41Q72 -29 0 43"/><circle cy="-10" r="15" fill="white"/>','1.1'),
 ('Book Cart','Library','Tide Atlas Haze Delta','<path d="M-32 41V-41H32V41Z"/><path d="M-26 -24H25M-26 -12H15" stroke="#fff" stroke-width="6"/>','.79'),
 ('Cha House','Tea flight','Jade Gold Amber White','<ellipse rx="42" ry="38"/><circle r="30" fill="#eab866" stroke="white" stroke-width="6"/>','1.1'),
 ('Petals','Floral desk','Iris Lily Rose Sage','{#each Array(5) as _,j(j)}<ellipse transform="rotate({j*72})" cy="-19" ry="22" rx="12"/>{/each}<circle r="10" fill="#ffd770"/>','1.22'),
 ('Orbit List','Mission queue','Probe Link Scan Land','<circle r="31"/><ellipse rx="47" ry="14" transform="rotate(-25)" fill="none" stroke="currentColor" stroke-width="4"/>','1.65'),
 ('Phase Shift','Light show','Wash Spot Fade Prism','{#each Array(9) as _,i(i)}<rect x="-6" y="-43" width="12" height="37" transform="rotate({i*40})"/>{/each}','1'),
 ('Cut Deck','Opening credits','Titles Cast City Music','<rect x="-44" y="-36" width="88" height="72"/><path d="M-32 -25H31M-32 26H31" stroke="#fff" stroke-width="6" stroke-dasharray="3 9"/>','1.4'),
 ('Wayfinder','Walking tour','Cafe Lake Pier Inn','<path transform="rotate({90*k})" d="M0 -46 32 37 0 24 -32 37Z"/>','1'),
 ('Clay Club','Workshop','Throw Trim Glaze Fire','<path d="M-21 -38H21Q8 -19 31 8Q47 26 18 40H-18Q-47 26 -31 8Q-8 -19 -21 -38"/>','.9'),
 ('Spin Cycle','Record rack','Soul Tech Bass Pop','<circle r="44"/><circle r="22" fill="#241d1d"/><circle r="5" fill="white"/>','1'),
 ('Aurora Lab','Crystal shelf','Opal Ruby Onyx Quartz','<path d="M-45 -19 -25 -38H25L45 -19 0 39Z"/><path d="M-17 -18H18L0 39Z" fill="#fff6"/>','1.2')
],11):
 mode=(n-11)//5
 make('sorting',n,title,sub,'Arrange '+names.replace(' ', ', ')+' for the '+sub.lower()+'. '+['Tap to promote a step, flip order and reset.','Move the selected piece to the top or bottom, sort alphabetically.','Rotate left and right or move one card to the end.'][mode],
 'Each object has a stable identity and a separate passing rank. Capture the displacement with Svelte FLIP, then interpolate to zero via quintic easing.',
 flip+'''  const labels='''+json.dumps(names.split())+''';
  const colors='''+json.dumps(random.Random(n).sample(['#364ac1','#dd5231','#efa933','#197968','#b53c8a','#8c45b0'],4))+''';
  let order=$state([0,1,2,3]);
'''+('  let active=$state(2);' if mode==1 else '')+'''
  function send(k:number,last:boolean){
    const rest=order.filter(x=>x!==k);
    order=last?[...rest,k]:[k,...rest];
  }''',
 '''<section>{#each order as k,i(k)}
<button '''+motion+''' '''+['onclick={()=>send(k,false)}','aria-pressed={active===k} onclick={()=>active=k}','onclick={()=>send(k,true)}'][mode]+'''>
<svg viewBox="-50 -50 100 100" aria-hidden="true" fill={colors[k]}>'''+icon+'''</svg>
<b>0{i+1}　{labels[k]}</b></button>{/each}</section>''',
 ['''<span>First　/　{labels[order[0]]}</span>
<strong>Tap to bring forward</strong><button class="go" onclick={()=>order.reverse()}>Reverse</button>
<button onclick={()=>order=[0,1,2,3]}>Reset</button>''',
 '''<span>Move {labels[active]}</span>
<nav><button onclick={()=>send(active,false)}>First</button><button onclick={()=>send(active,true)}>Last</button></nav>
<button class="go" onclick={()=>order.sort((a,b)=>labels[a].localeCompare(labels[b]))}>Alphabetize</button>''',
 '''<span>Lead　/　{labels[order[0]]}</span><strong>Tap a card to send it back.</strong>
<nav><button onclick={()=>order=[...order.slice(1),order[0]]}>← Cycle</button>
<button class="go" onclick={()=>order=[order[3],...order.slice(0,3)]}>Cycle →</button></nav>'''][mode],
 (row if mode else '')+'''section{display:grid;gap:10px;padding:6px}section button{display:grid;place-items:center;gap:8px;font-size:clamp(14px,1.3vw,20px);padding:10px;min-width:0}svg{display:block;width:100%;max-height:26dvh;aspect-ratio:'''+ratio+'''}strong{font:italic clamp(23px,2vw,35px) serif}'''.replace('strong{font:italic clamp(23px,2vw,35px) serif}','' if mode==1 else 'strong{font:italic clamp(23px,2vw,35px) serif}')+[
 '''section{grid-template-columns:1fr 1fr}section button{background:var(--tint);border-radius:23px}''',
 '''section button{grid-template-columns:1fr 2fr}svg{max-height:96px}b{justify-self:start}''',
 '''section{grid-template-columns:1fr 1fr}section button{border:3px solid var(--line);border-radius:80px 80px 4px 4px}section button:first-child{background:var(--tint);border-color:var(--key)}'''][mode],True)

