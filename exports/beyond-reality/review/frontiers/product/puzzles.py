from studio import *
puzzles=[
('Level Line','Survey dial','483727 daaa5e efe1bf','<path d="M-254 0H254" stroke={high} stroke-width="23"/><circle r="169" stroke={tone} stroke-width="47" stroke-dasharray="4 17"/><path d="M-90 0H90" stroke={tone} stroke-width="87"/>'),
('Leaf Spin','Lily compass','133f37 7db149 efb758','{#each Array(7) as _,j(j)}<ellipse transform="rotate({j*360/7})" cy="-112" rx="71" ry="114" fill={j%2?tone:high}/>{/each}<circle r="50" fill={base}/>'),
('Bearing','Flight marker','112a39 56e6dc f48d4c','<path d="M0 -216 115 121 0 62 -115 121Z" fill={high}/><path d="M0 -216 115 121 0 62" fill={tone}/><path d="M-227 0H227" stroke={tone} stroke-width="7" stroke-dasharray="12 20"/>'),
('Filament','Light coil','210e48 e25ab3 72f5fd','{#each Array(8) as _,j(j)}<ellipse transform="rotate({j*24})" rx="55" ry="211" stroke={j%3?tone:high} stroke-width="11"/>{/each}'),
('Semaphore','Signal flag','f5e9d2 df2821 2442b2','<path d="M-202 5H202L0 -195Z" fill={tone}/><path d="M-202 5H202L0 205Z" fill={high}/><path d="M0 -149V152" stroke={base} stroke-width="15"/>'),
('Vault Nine','Courtyard','c1956a 73462c fce2af','<path d="M56 474V191Q268 -147 494 191V474Z" fill={tone}/><path d="M167 474V302Q262 131 382 302V474Z" fill={high}/><circle cx="278" cy="158" r="61" fill={base}/>'),
('Astrolabe','Orbital puzzle','201449 f984ec 87f4ed','{#each Array(9) as _,j(j)}<ellipse cx="270" cy="270" transform="rotate({j*20} 270 270)" rx="114" ry="243" stroke={j%2?tone:high} stroke-width="12"/>{/each}<circle cx="270" cy="270" r="81" fill={tone}/>'),
('Sky Gate','Radar crossing','0a1829 3794d9 ff9156','<circle cx="343" cy="169" r="105" fill={high}/><path d="M0 419 271 133 540 478V540H0" fill={tone}/><path d="M0 520 414 318 540 464V540H0" fill={base}/>'),
('Carp Pond','Reed reflections','c8d0bc b73c26 14362e','<path d="M38 336 146 198 146 270Q314 301 428 79Q509 329 164 368V462Z" fill={tone}/><circle cx="404" cy="155" r="13" fill={high}/><path d="M0 130Q255 -24 308 118M199 444Q383 466 552 277" stroke={high} stroke-width="21"/>'),
('Folio','Archive print','f5d7a6 693821 cd6639','<path d="M38 99Q122 0 270 79Q429 9 505 118V488Q407 396 270 466Q130 396 38 477Z" fill={tone}/><path d="M270 87V466" stroke={high} stroke-width="21"/><path d="M91 148Q160 97 222 149M331 149Q413 121 464 168" stroke={base} stroke-width="18"/>'),
('Type 3','Overprint cuts','fbe236 e5221d 0227b9','<text x="53" y="437" fill={tone} font-size="562" font-weight="900">3</text><path d="M-11 198 550 332" stroke={high} stroke-width="64"/>'),
('Goldfinch','Garden field','1b4e35 efbe42 87c477','<ellipse cx="276" cy="242" rx="209" ry="149" fill={tone}/><circle cx="375" cy="117" r="94" fill={tone}/><path d="M438 107 532 154 446 167M386 198Q314 251 65 161Q139 461 386 198" fill={high}/><circle cx="384" cy="94" r="19" fill={base}/>'),
('Floe','Glacial folds','dce0eb 314a79 7c8fc9','<path d="M0 340 186 54 298 321 389 178 540 325V540H0" fill={tone}/><path d="M0 340 186 54 168 324 84 445M313 298 389 178 376 423" fill={high}/><path d="M0 460H540" stroke={base} stroke-width="26"/>'),
('Snapline','Thunderbolt','fc5524 f8f63d 222230','<circle cx="264" cy="280" r="221" fill={high}/><path d="M356 22 201 277H287L153 513 434 182 319 187Z" fill={tone}/>'),
('End Titles','Spot silhouette','2c171f b34432 f0be61','<path d="M0 126H540V427H0" fill={tone}/><circle cx="271" cy="264" r="153" fill={high}/><path d="M0 500 167 419Q139 154 269 154Q406 167 369 428L540 504V540H0" fill={base}/>'),
('Tessera','Stone recess','534538 c99a57 edddc2','{#each Array(8) as _,j(j)}<rect x={20+j*29} y={20+j*29} width={500-58*j} height={500-58*j} fill={j%2?high:tone}/>{/each}<circle cx="336" cy="173" r="85" fill={base}/>'),
('Crystal Key','Light leak','351650 8c42ef f797cb','<path d="M269 21 486 289 281 509 41 298Z" fill={tone}/><path d="M269 21 280 507 162 199 485 287 277 129Z" fill={high}/><path d="M125 258H341L238 419" fill={base}/>'),
('Torque','Lane map','103249 7fd4e4 ed7846','<path d="M111 10V176L461 522M423 10V203L107 484" stroke={tone} stroke-width="61"/><circle cx="298" cy="331" r="119" fill={high}/><path d="M31 89 422 490" stroke={base} stroke-width="22"/>'),
('Origami','Folded star','c3c8b7 b14a26 234742','<path d="M16 92 272 214 493 10 332 313 512 445 224 356 104 518 144 234Z" fill={tone}/><path d="M16 92 275 214 144 234M144 234 332 313 104 518" fill={high}/>'),
('Contact','Type fragments','f2f1db eb4129 234dcb','<text x="-31" y="474" font-weight="900" font-size="643" fill={high}>a</text><circle cx="361" cy="156" r="135" fill={tone}/>'),
('Red Tile','Textile grid','d24228 191829 f7ea28','{#each Array(6) as _,j(j)}<path d="M0 {j*92}L540 {540-j*92}" stroke={j%2?tone:high} stroke-width="57"/>{/each}<circle cx="94" cy="81" r="57" fill={high}/>'),
('Dragon Moon','Paper lantern','e7dbc6 982c1a 2a4135','<circle cx="348" cy="186" r="145" fill={tone}/><path d="M237 0V130" stroke={high} stroke-width="11"/><rect x="87" y="119" width="254" height="302" rx="117" fill={high}/><path d="M117 228H307M117 294H307M166 359H257" stroke={base} stroke-width="23"/>'),
('Iris Gate','Optics deck','273152 bde3f7 6f84cb','{#each Array(9) as _,j(j)}<path transform="rotate({40*j} 270 270)" d="M49 169 221 329 366 22Z" fill={j%2?tone:high} stroke={base} stroke-width="4"/>{/each}<circle cx="272" cy="267" r="83" fill={base}/>'),
('Peony Pin','Petal grid','eac5b1 bd474e 8f9e41','{#each Array(7) as _,j(j)}<ellipse transform="rotate({j*52} 277 277)" cx="282" cy="139" rx="86" ry="130" fill={j%2?tone:high}/>{/each}<circle cx="279" cy="273" r="112" fill={base}/>'),
('Silhouette','Frame shift','1c1720 de5930 fec366','<path d="M0 51H540V507H0" fill={tone}/><ellipse cx="272" cy="274" rx="178" ry="218" fill={high}/><path d="M73 532Q98 361 262 236L487 539" fill={base}/>')]
for n,(name,sub,palette,art) in enumerate(puzzles,1):
 mode=(n-1)//5
 pre='''  import {prefersReducedMotion} from 'svelte/motion';
  const [base,tone,high]='''+json.dumps(['#'+x for x in palette.split()])+''';'''
 if mode==0:
    angle=n*51+26
    target=n*83%360
    script=pre+'''
  let turn=$state('''+str(angle)+''');
  const goal='''+str(target)+''';
  let delta=$derived(((goal-turn)%360+540)%360-180);
  let pointer=-1,x=0,speed=0;
  function grab(e:PointerEvent){
    pointer=e.pointerId;
    (e.currentTarget as SVGSVGElement).setPointerCapture(pointer);
    x=e.clientX;speed=0;
  }
  function drag(e:PointerEvent){
    if(e.pointerId!==pointer)return;
    const step=(e.clientX-x)*.74;
    turn+=step;speed=.42*speed+.58*step;x=e.clientX;
  }
  function snap(e:PointerEvent){
    if(e.pointerId!==pointer)return;
    pointer=-1;
    turn=Math.round(turn+(prefersReducedMotion.current?0:speed*1.25));
    if(Math.abs(delta)<=3)turn+=delta;
  }'''
    make('puzzles',n,name,sub,'Drag a '+sub.lower()+' rotor until its white index aligns with a stationary indicator. Provide fine angular nudges.','Track horizontal pointer velocity for a small overrun. Find the shortest angular difference modulo 360 and latch within three degrees.',script,
    '''<circle cx="300" cy="260" r="248" fill={base}/>
<g transform="translate(300 260) rotate({turn})">
'''+art+'''<path d="M0 -214V-145" stroke="#12111c" stroke-width="23"/><path d="M0 -214V-145" stroke="white" stroke-width="11"/>
</g>
<path transform="rotate({goal} 300 260)" d="M274 19H326L300 64Z" fill={high} stroke="#15151b" stroke-width="5"/>''',
    '''<output>{delta===0?'Locked':Math.abs(Math.round(delta))+'° '+(delta>0?'clockwise':'counterclockwise')}</output>
<small>Slide left or right to line up the white mark and triangle.</small>
<nav><button onclick={()=>turn=Math.round(turn)-1}>−1°</button><button onclick={()=>turn=Math.round(turn)+1}>+1°</button></nav>
<button class="go" onclick={()=>turn+=Math.sign(delta)*Math.min(15,Math.abs(delta))} disabled={delta===0}>Nudge closer</button>
<button onclick={()=>turn='''+str(angle)+'''}>Start over</button>''',
    row+'''output{font:500 clamp(23px,2.4vw,36px) Georgia,serif}svg{cursor:ew-resize;touch-action:none;max-height:none}figure{width:min(100%,724px);justify-self:center}''')
    if not sys.argv[1:] or str(n) in sys.argv[1:]:
      revise('puzzles',n,lambda s:s.replace('<svg viewBox=', '<svg onpointerdown={grab} onpointermove={drag} onpointerup={snap} onpointercancel={snap} viewBox='))
 else:
    columns=3 if n%2 else 2
    rows=2 if n%3 else 3
    init=list(range(columns*rows))
    random.Random(n*66).shuffle(init)
    if sorted(init)==init:init.reverse()
    displacement=['','const [tile]=order.splice(from,1);order.splice(to,0,tile);','[order[from],order[to]]=[order[to],order[from]];','const a=Math.min(from,to),b=Math.max(from,to);order.splice(a,b-a+1,...order.slice(a,b+1).reverse());','const step=from<to?1:-1;for(let j=from;j!==to;j+=step)[order[j],order[j+step]]=[order[j+step],order[j]];'][mode]
    label=['','Move the first tile to the second position','Trade the two tiles','Reverse the span between tiles','Slide a tile across its neighbours'][mode]
    script=pre+'''
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  const seed='''+json.dumps(init)+''';
  let order=$state([...seed]);
  let selected=$state(-1);
  let moves=$state(0);
  let next=$derived(order.findIndex((k,i)=>k!==i));
  function shift(from:number,to:number){
    if(from===to)return;
    '''+displacement+'''
    moves++;selected=-1;
  }
  function pick(i:number){
    if(selected===i)selected=-1;
    else if(selected<0)selected=i;
    else shift(selected,i);
  }
  function drag(e:PointerEvent,index:number){
    const target=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLButtonElement>('button[data-index]');
    if(!target||target===e.currentTarget)return;
    e.preventDefault();
    shift(index,Number(target.dataset.index));
  }'''
    ui='''<output>{next===-1?'Solved':'Moves · '+moves}</output>
<small>Drag or select two numbers. '''+label+''' until they read in order.</small>
<button class="go" disabled={next===-1} onclick={()=>shift(order.indexOf(next),next)}>Place next number</button>
<button onclick={()=>{order=[...seed];moves=0;selected=-1}}>Restart puzzle</button>'''
    content='''<section>
{#each order as tile,index(tile)}
 <button data-index={index} aria-pressed={selected===index}
   animate:flip={{duration:prefersReducedMotion.current?0:470,easing:quintOut}}
   onpointerdown={e=>e.currentTarget.setPointerCapture(e.pointerId)}
   onpointerup={e=>drag(e,index)}
   onclick={e=>{if(!e.detail||document.elementFromPoint(e.clientX,e.clientY)?.closest('button')===e.currentTarget)pick(index)}}>
   <svg viewBox="{tile%'''+str(columns)+'''*'''+str(540//columns)+'''} {Math.floor(tile/'''+str(columns)+''')*'''+str(540//rows)+'''} '''+str(540//columns)+' '+str(540//rows)+'''" aria-hidden="true" fill="none">
    <rect width="540" height="540" fill={base}/>'''+art+'''
   </svg>
   <strong>{tile+1}</strong>
 </button>
{/each}
</section>'''
    css='''section{display:grid;grid-template-columns:repeat('''+str(columns)+''',1fr);width:min(100%,615px);gap:7px;justify-self:center;padding:6px}
section button{position:relative;display:block;padding:0;touch-action:none;user-select:none;border:0;box-shadow:none;overflow:hidden;cursor:grab;border-radius:'''+['8px','4%','26px','12% 3%','0'][n%5]+'''}
section button[aria-pressed=true]{outline:4px solid var(--key);outline-offset:2px}
strong{position:absolute;bottom:6px;right:6px;padding:5px 9px;font:600 17px monospace;background:var(--ink);color:var(--paper);border-radius:20px}
svg{display:block;width:100%}output{font:italic 33px Georgia,serif}small{line-height:1.5}figure{display:grid}'''
    make('puzzles',n,name,sub,label+' in a numbered picture puzzle. Provide drag and keyboard play, a hint and restart.','Slice one vector scene into exact logical viewports. Key each fragment by tile identity and animate its inverse layout transform with quintOut over 470ms.',script,content,ui,css,html=True)

