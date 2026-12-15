from studio import *
mechanisms=[
('Tower Crane','Hoist','#1d2f36','#edbc4a','''<path d="M96 450V140H510M128 420V70L461 140" stroke="#cf9542" stroke-width="24"/>
<path d="M16 452H237" stroke="#da7232" stroke-width="48"/>
<path d="M438 139V{265+109*s}" stroke="#e4daba" stroke-width="5"/>
<g transform="translate(438 {267+109*s})"><path d="M0 0 -104 62H104Z" stroke="#ebe4d2" stroke-width="5"/><rect x="-99" y="52" width="198" height="77" rx="8" fill="{color}"/><path d="M-87 91H88" stroke="#855125" stroke-width="48" stroke-dasharray="7 18"/></g>
<g transform="translate(119 134) rotate({angle})">{@render wheel(67)}</g>'''),
('Bramble','Tendril dance','#174437','#faab45','''{#each Array(7) as _,i(i)}
<g transform="translate({63+81*i} 455)">
 <path d="M0 0Q-47 -140 {23*c} {-230+119*Math.sin(i+r)}" stroke="#8db055" stroke-width="12"/>
 <g transform="translate({23*c} {-230+119*Math.sin(i+r)}) rotate({angle+i*23})">{#each Array(6) as _,j(j)}
 <ellipse transform="rotate({j*60})" cy="-33" rx="22" ry="46" fill={i%2?"#f88375":"#fbba48"}/>{/each}<circle r="22" fill="#402037"/></g>
</g>{/each}<path d="M0 463H600V520H0" fill="#a7ca79"/>'''),
('Lazuli','Crystal clutch','#180f38','#6be6e3','''<circle cx="300" cy="260" r={171+s*56} stroke="#69428e" stroke-width="64"/>
<g transform="translate(300 260) rotate({angle})">{#each Array(14) as _,i(i)}
<g transform="rotate({i*360/14}) translate(0 {-149+51*c})"><path d="M0 -80 29 0 0 47 -30 0Z" fill={i%2?"#f871ab":color}/><path d="M0 -80 29 0 0 47Z" fill="#fff7"/></g>{/each}
{@render wheel(60)}</g>'''),
('Zenith One','Azimuth antenna','#0b232e','#48e7b3','''{#each Array(6) as _,i(i)}<circle cx="300" cy="258" r={35+i*39} stroke="#33728a" stroke-width="3" stroke-dasharray="2 6"/>{/each}
<g transform="rotate({angle} 300 258)"><path d="M300 258 537 229A237 237 0 0 0 414 53Z" fill="#98ffd348"/><path d="M300 258 537 229" stroke={color} stroke-width="6"/>
<path d="M234 157Q86 313 305 400L234 157" fill="#a7bfcd"/><path d="M255 284 346 232" stroke="white" stroke-width="15"/><circle cx="346" cy="232" r="12" fill="#efb06c"/></g>'''),
('Offset 01','Registration','#eee8d4','#f24029','''{#each ["#1232ca","#ffce12",color] as ink,i(i)}
<g transform="translate({300+(i-1)*127*c} {260+(i-1)*108*s}) rotate({angle*(i-1)})" style="mix-blend-mode:multiply">
<rect x="-97" y="-109" width="194" height="218" fill={ink}/><circle r="46" fill="white"/></g>{/each}
<path d="M44 89V41H98M511 41H555V89M44 430V474H99M505 474H555V430" stroke="#0a1830" stroke-width="5"/>'''),
('Melody Box','Barrel comb','#5d352a','#edbb70','''<rect x="80" y="66" width="440" height="337" rx="54" fill="#bc8545"/><rect x="80" y="66" width="440" height="337" rx="54" fill="url(#glaze)"/>
{#each Array(13) as _,i(i)}
<path d="M{115+i*31} 458V{310+37*Math.cos(r+i)}" stroke={color} stroke-width="17"/>
<circle cx={116+i*31} cy={199+100*Math.sin(r+i*3.11)} r="9" fill="#502115"/>{/each}<path d="M81 451H518" stroke="#c79d73" stroke-width="38"/>'''),
('Shell Drive','Nautilus crank','#e6dcb4','#e45843','''{#each Array(36) as _,i(i)}
<g transform="translate(297 239) rotate({i*23+angle}) translate({5*i})"><ellipse rx={8+i*1.75} ry={11+i*2} fill={i%2?color:"#e49958"} stroke="#f8e9b2" stroke-width="4"/></g>{/each}
<g transform="translate(297 239) rotate({-angle})">{@render wheel(46)}</g>'''),
('Swivel','Reflector','#18172a','#afe4ff','''<path d="M174 456H426M300 456V237" stroke="#526289" stroke-width="38"/>
<g transform="rotate({37*s} 300 193)"><ellipse cx="300" cy="193" rx="244" ry="119" fill="#abb7d8"/>
<ellipse cx="300" cy="193" rx="244" ry="119" fill="url(#glaze)"/><ellipse cx={300+106*c} cy="180" rx="102" ry="111" fill="#7287ba"/>
<ellipse cx={297+106*c} cy="180" rx="62" ry="71" fill="#1c1d47"/><ellipse cx={293+106*c} cy="163" rx="18" ry="24" fill={color}/></g>'''),
('Footlight','Follow spot','#25121c','#ffe595','''<path d="M0 454H600" stroke="#a33423" stroke-width="101"/><path d="M0 355Q180 219 600 384V523H0" fill="#77181a"/>
<path d="M300 39 {151+127*c} 433H{449+127*c}Z" fill="#ffbb464f"/>
<ellipse cx={300+127*c} cy="433" rx="149" ry="37" fill={color}/><path d="M280 43L{306+27*c} 117" stroke="#e98d37" stroke-width="68"/>'''),
('Atom Smash','Opposed rams','#fbdd1d','#1c1922','''<path d="M0 91H600M0 422H600" stroke="#2d2331" stroke-width="28" stroke-dasharray="4 39"/>
{#each [1,-1] as dir(dir)}<g transform="translate(300 260) scale({dir} 1) translate({151-81*c})">
<path d="M0 0H230" stroke="#fa5037" stroke-width="91"/><rect x="-55" y="-111" width="111" height="222" fill={color}/>
</g>{/each}<ellipse cx="300" cy="260" rx={49-36*c} ry={96+c*71} fill="#3750db"/>'''),
('Arch Press','Stroke limiter','#c0b8a2','#382b1f','''<path d="M117 483V166A182 122 0 0 1 481 166V483" stroke="#7e7056" stroke-width="54"/>
<rect x="245" y="71" width="110" height={191+70*s} fill={color}/>
<rect x="181" y={221+70*s} width="237" height="67" rx="5" fill="#a87541"/><rect x="136" y="448" width="330" height="52" fill={color}/>
<path d="M189 444H409" stroke="#b38044" stroke-width="46"/>'''),
('Plasma','Test chamber','#0d2136','#6de8f8','''<rect x="64" y="99" width="472" height="314" rx="111" stroke="#49648e" stroke-width="14"/>{#each Array(25) as _,i(i)}
<path d="M92 260Q{173+80*s} {245+210*Math.sin(i+r)} {339+66*c} {265+167*Math.cos(i+r)}T507 260" stroke={i%3?color:"#e26eff"} stroke-width="3" opacity=".66"/>
{/each}<path d="M0 260H91M509 260H600" stroke="#849bc3" stroke-width="62"/>'''),
('Loop City','Rail illusion','#301147','#f774ad','''<path d="M52 261C52 661 550 -105 550 261S52 -123 52 261" stroke="#5a348e" stroke-width="56"/>
{#each Array(10) as _,i(i)}<circle cx={300+246*Math.cos(r+i*.14)} cy={261+126*Math.sin(2*(r+i*.14))} r={18+i} fill={i===9?color:"#9aeae9"}/>{/each}'''),
('Rain Gate','Bamboo fountain','#dedbc9','#525934','''<circle cx="417" cy="158" r="116" fill="#c44321"/>
<path d="M88 0V168M303 445V285" stroke="#837343" stroke-width="52"/>
<path d="M88 158V{282-97*s}" stroke="#4d8c97" stroke-dasharray="19 18" stroke-width="13"/>
<g transform="rotate({24*s} 300 285)"><path d="M95 285H514" stroke={color} stroke-width="66"/><path d="M206 265H410" stroke="#86854c" stroke-width="9"/></g>
<circle cx="300" cy="285" r="16" fill="#f7ca75"/><path d="M55 456H524" stroke="#373c37" stroke-width="39"/>'''),
('Italian Job','Pasta machine','#9d4834','#fbe0a4','''<rect x="120" y="82" width="360" height="119" rx="46" fill="#dcb988"/>
{#each Array(11) as _,i(i)}<path d="M{150+i*30} 190Q{140+i*30+c*21} 305 {150+i*30} {396+74*Math.sin(i*.1+r)}" stroke={color} stroke-width="18"/>{/each}
<g transform="translate(458 143) rotate({angle})">{@render wheel(68)}</g>'''),
('Marathon','Lap counter','#1644bc','#fdce20','''<rect x="57" y="88" width="487" height="309" rx="40" stroke="white" stroke-width="8"/>
{#each [1,10,100] as d,i(i)}<rect x={76+153*i} y="123" width="139" height="244" rx="8" fill={i?color:"#ef4729"}/>
<text x={145+153*i} y="304" font-family="monospace" font-size="182" text-anchor="middle" font-weight="900" fill="#12151b">{Math.floor(Math.abs(angle)/d)%10}</text>{/each}'''),
('Honey Wheel','Apiary carousel','#385344','#efb337','''<g transform="translate(300 260) rotate({angle})">
{#each Array(6) as _,i(i)}<g transform="rotate({60*i}) translate(0 -146)"><path d="M0 -82 71 -41 71 41 0 82 -71 41 -71 -41Z" fill={i%2?color:"#b36b24"}/><circle r="38" fill="#fdd55b"/></g>{/each}{@render wheel(56)}</g>'''),
('Moiré','Stripe screen','#dce3f2','#273279','''<rect x="73" y="36" width="453" height="445" rx="216" fill="#666fc6"/>
{#each [-1,1] as d(d)}<path transform="rotate({d*(21+23*s)} 300 260)" d="M117 260H483" stroke={d>0?color:"#c7ecf5"} stroke-width="324" stroke-linecap="butt" stroke-dasharray="8 14"/>{/each}'''),
('Power Pair','Mesh gears','#1e1c20','#eff43d','''<g transform="translate(183 215) rotate({angle})">{@render wheel(126)}</g>
<g transform="translate(414 314) rotate({-angle+15})">{@render wheel(122)}</g>
<path d="M183 215 414 314" stroke="#ef5a36" stroke-width="29"/><circle cx="183" cy="215" r="8" fill="white"/><circle cx="414" cy="314" r="8" fill="white"/>'''),
('Reel Delta','Shutter speed','#361422','#d8913a','''<path d="M0 269H600" stroke="#f4cb92" stroke-width="364" stroke-dasharray="89 31" stroke-dashoffset={-angle} stroke-linecap="butt"/><g transform="translate(300 260) rotate({angle})">
{#each Array(9) as _,i(i)}<path transform="rotate({i*40})" d="M-35 -204 91 -199 52 3 -33 24Z" fill="#120c18"/>{/each}{@render wheel(88)}</g>'''),
('Brake Test','Disc friction','#534637','#d6973e','''<g transform="translate(300 260) rotate({angle})"><circle r="202" fill="#999488"/><circle r="169" stroke="#342d26" stroke-width="27" stroke-dasharray="2 33"/>{@render wheel(112)}</g><rect x={444+18*s} y="186" width="99" height="175" rx="27" fill="#b83e27"/>'''),
('Aerial','Luminous spools','#190d3a','#f993da','''{#each Array(32) as _,i(i)}<ellipse transform="rotate({angle*.2+i*5} 300 260)" cx="300" cy="260" rx={198+31*c} ry={22+i*3} stroke={i%2?color:"#825eeb"} stroke-width="4"/>{/each}'''),
('Protractor','Dock alignment','#112226','#61f7c7','''<path d="M60 317A240 240 0 0 1 540 317" stroke="#3a7778" stroke-width="55" stroke-dasharray="4 14"/>
<path transform="rotate({80*s} 300 317)" d="M280 337 300 81 320 337Z" fill={color}/><circle cx="300" cy="317" r="34" fill="#f99b3e"/><text x="300" y="436" font-size="58" fill="#fff4de" text-anchor="middle">{(80*s).toFixed(1)}°</text>'''),
('Folding Fan','Paper ribs','#ece0c5','#b44023','''{#each Array(22) as _,i(i)}
<path transform="rotate({(i-10.5)*(5+1.8*s)} 300 414)" d="M300 414 277 86H320Z" fill={i%3?color:"#9f2d1b"} stroke="#f7c39a" stroke-width="3"/>
{/each}<circle cx="300" cy="414" r="32" fill="#47322d"/>'''),
('Spindle','Wool twist','#d2ac77','#863d4a','''<path d="M300 28V493" stroke="#643f2d" stroke-width="38"/>
{#each Array(31) as _,i(i)}<ellipse cx="300" cy={107+i*10} transform="rotate({10*Math.cos(r+i*.23)} 300 {107+i*10})" rx={67+94*Math.sin(i*.103)} ry="40" fill={i%2?color:"#954957"} stroke="#f7d5ae" stroke-width="3"/>{/each}''')]
wheel='''{#snippet wheel(size:number)}
<g transform="scale({size/100})">
 <circle r="89" fill={color}/><circle r="93" stroke={color} stroke-width="31" stroke-linecap="butt" stroke-dasharray="24 24.7"/>
 <circle r="58" stroke="#211625" stroke-width="42" stroke-dasharray="20 25.55"/>
 <circle r="19" fill="#4a3630"/>
</g>
{/snippet}'''
for n,(name,sub,bg,color,art) in enumerate(mechanisms,1):
 script='''  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const color="'''+color+'''";
  let angle=$state('''+str(n*17+12)+''');
  let r=$derived(angle*Math.PI/180);
  let s=$derived(Math.sin(r));
  let c=$derived(Math.cos(r));
  let last=0,t=0,frame=0,id=-1;
  let speed=$state(0);
  let damping=$state('''+str(90+n%7)+''');
  function brake(){cancelAnimationFrame(frame);speed=0}
  onDestroy(brake);
  function down(e:PointerEvent){
    if(id!==-1)return;
    brake();
    (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
    id=e.pointerId;last=e.clientX;t=e.timeStamp;
  }
  function move(e:PointerEvent){
    if(id!==e.pointerId)return;
    const angleStep=(e.clientX-last)*'''+str(0.53+n*.036)+''';
    angle+=angleStep;
    speed=Math.min(23,Math.max(-23,.47*speed+angleStep*9/Math.max(e.timeStamp-t,6)));
    last=e.clientX;t=e.timeStamp;
  }
  function turn(rate:number){
    brake();
    if(prefersReducedMotion.current){angle+=rate*3;return}
    speed=rate;
    let start=performance.now();
    function tick(now:number){
      const dt=Math.max(0,Math.min(3,(now-start)*.06));
      const fall=(damping/100)**dt;
      angle+=speed*(1-fall)/(1-damping/100);
      speed*=fall;start=now;
      if(Math.abs(speed)>.12)frame=requestAnimationFrame(tick);
      else speed=0;
    }
    frame=requestAnimationFrame(tick);
  }
  function up(e:PointerEvent){if(id===e.pointerId){id=-1;turn(speed)}}'''
 for term,dec in [('s','  let s=$derived(Math.sin(r));'),('c','  let c=$derived(Math.cos(r));')]:
    if not re.search(r'\b'+term+r'\b',art):script=script.replace(dec,'')
 if not ('sin(r)' in script or 'cos(r)' in script or re.search(r'\br\b(?![ =])',art) or re.search(r'\br[+*.]',art)):script=script.replace('let r=$derived(angle*Math.PI/180);','')
 if 'wheel(' in art:art=wheel+art
 make('machines',n,name,sub,'Drag to turn a '+sub.lower()+' device. Include brake, coast adjustment and reversible keyboard wind-up.','Convert horizontal travel to crank rotation, low-pass release speed and integrate geometric decay as a time-scaled finite sum.',script,gradient+'<rect width="600" height="520" fill="'+bg+'"/>'+art,
 '''<output>{Math.round(angle)}° · {Math.round(speed*60)}°/s</output>
<label>Coast {damping}%<input type="range" min="78" max="98" bind:value={damping}/></label>
<nav><button onclick={()=>turn(-14)}>Reverse</button><button class="go" onclick={()=>turn(14)}>Wind</button><button onclick={brake}>Brake</button></nav>
<small>Drag the '''+sub.lower()+''' left or right</small>''',
 row+rangeCss+'''figure{cursor:ew-resize;touch-action:none;user-select:none;justify-self:center;width:min(100%,720px)}svg{max-height:none;border-radius:'''+['24px','50% 50% 0 0','9%','0 76px','12px'][n%5]+'''}output{font:600 clamp(17px,2vw,30px) monospace}''')
 if not sys.argv[1:] or str(n) in sys.argv[1:]:
    revise('machines',n,lambda s:s.replace('<svg viewBox=', '<svg onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up} viewBox=').replace('fill="{color}"','fill={color}'))

