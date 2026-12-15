from studio import *
objects=[
 ('Turnstone','Cuff design','Opening','''<g transform="translate(300 260) rotate(-32) scale(1 .78)"><circle r="179" stroke={ink} stroke-width="98" stroke-dasharray="{1118-q*3} 500"/><circle r="180" stroke="#fff6" stroke-width="9" stroke-dasharray="{1118-q*3} 500"/></g>'''),
 ('Terrazzo','Chip casting','Chips','''<rect x="69" y="32" width="462" height="447" rx="71" fill={ink}/>{#each Array(q) as _,i(i)}<path transform="translate({115+i*107%354} {86+i*79%327}) rotate({i*47})" d="M-15 -18 26 -7 11 18 -22 12Z" fill={i%2?'#fff8d9':'#1e1e2d99'}/>{/each}'''),
 ('Pinna','Brooch setting','Feathers','''<g transform="translate(300 260)">{#each Array(q) as _,i(i)}<ellipse transform="rotate({360*i/q})" cy="-128" rx={341/q} ry="106" fill={ink} stroke="#d39338" stroke-width="4"/>{/each}<circle r="65" fill="#f8d787"/></g>'''),
 ('Shroud','Stage fabric','Gather','''{#each Array(16) as _,i(i)}<path d="M{62+i*30} 58q30 {-q} 54 0l-15 {300+q*Math.sin(i*.95)}q-28 45 -63 0Z" fill={ink} stroke="#fff8" stroke-width="2"/>{/each}'''),
 ('Cloud Bed','Quilt studio','Padding','''{#each Array(25) as _,i(i)}<rect x={63+i%5*95} y={51+Math.floor(i/5)*85} width="98" height="89" rx={4+q*.38} fill={ink} stroke="#fff6" stroke-width="6"/><circle cx={110+i%5*95} cy={95+Math.floor(i/5)*85} r="6" fill="#25132266"/>{/each}'''),
 ('Canister','Tea packaging','Label size','''<rect x="149" y="92" width="302" height="338" rx="21" fill={ink}/><ellipse cx="300" cy="428" rx="149" ry="44" fill={ink}/><ellipse cx="300" cy="92" rx="151" ry="41" fill="#d1af6d"/><rect x="149" y="165" width="302" height={70+q} fill="#fff5ce"/><text x="300" y={221+q*.48} font-size="67" fill={ink} text-anchor="middle">TEA</text>'''),
 ('Drift Chair','Lounge chair','Recline','''<path d="M179 458 218 287H428L477 458" stroke="#73411a" stroke-width="25"/><rect x="139" y="228" width="351" height="98" rx="46" fill={ink}/><rect x="124" y="45" width="94" height="270" rx="44" transform="rotate({-q*.32} 170 264)" fill={ink}/><path d="M174 284H415" stroke="#fff6" stroke-width="12"/>'''),
 ('Orbit Press','Book jacket','Radius','''<rect x="124" y="16" width="352" height="488" rx="11" fill={ink}/><path d="M156 19V502" stroke="#17171b55" stroke-width="7"/><text x="191" y="107" font-size="70" fill="#fff">ORBIT</text>{#each Array(9) as _,i(i)}<ellipse cx="314" cy="318" rx="125" ry={q} transform="rotate({i*20} 314 318)" stroke="white" stroke-width="3"/>{/each}'''),
 ('Lightwell','Wall sconce','Height','''<rect x="158" y="39" width="284" height="435" rx="142" fill={ink}/><circle cx="300" cy={161+q*2} r="79" fill="#fff9c7"/><circle cx="300" cy={161+q*2} r="117" fill="#fff9c744"/>'''),
 ('Plinth','Podium display','Height','''<g transform="translate(0 {110-q})"><path d="M123 187 300 123 477 187V368L300 432 123 368Z" fill={ink}/><path d="M123 187 300 253 477 187 300 123Z" fill="#fff6"/><path d="M300 253 477 187V368L300 432Z" fill="#17102055"/><circle cx="300" cy="109" r="85" fill="#dc9958"/></g>'''),
 ('Daybreak','Window blinds','Slat tilt','''<rect x="79" y="30" width="442" height="461" fill="#f0b265"/><circle cx="346" cy="215" r="117" fill="#ffe9a4"/>{#each Array(12) as _,i(i)}<rect x="69" y={37+i*37} width="462" height={4+q*.3} fill={ink}/>{/each}'''),
 ('Gilt Edge','Dinner plates','Band','''<circle cx="300" cy="260" r="229" fill="#fff7ea" stroke={ink} stroke-width="16"/><circle cx="300" cy="260" r="159" stroke={ink} stroke-width={q} stroke-dasharray="6 11"/><text x="300" y="283" font-size="88" fill={ink} text-anchor="middle">G</text>'''),
 ('Sunroom','Woven mat','Stripe count','''<g transform="rotate(12 300 260)"><rect x="99" y="73" width="402" height="374" fill="#d89d55"/>{#each Array(q) as _,i(i)}<rect x={99+402*i/q} y="73" width={218/q} height="374" fill={ink}/>{/each}<path d="M111 90H490M111 431H490" stroke="#733623" stroke-width="72" stroke-dasharray="3 16"/></g>'''),
 ('Bow Room','String length','Loop size','''<path d="M300 215Q{-50+q} {-149+q} 126 217T300 215Q{658-q} {-140+q} 480 210T300 215L177 455M300 215 436 452" stroke={ink} stroke-width="38"/><circle cx="300" cy="215" r="43" fill="#ddab42"/>'''),
 ('Plume Desk','Ink brush','Brush width','''{#each Array(8) as _,i(i)}<path d="M58 {118+44*i}Q239 {15+i*34} 519 {165+39*i}" stroke={ink} stroke-width={q*.45-i*.37} opacity={1-i*.09}/>{/each}<path d="M136 477 493 35" stroke="#b78951" stroke-width="28"/><path d="M113 501 163 405 209 444Z" fill="#21212d"/>'''),
 ('Medallion','Stamped seal','Teeth','''<g transform="translate(300 260)"><circle r="216" fill={ink}/>{#each Array(q) as _,i(i)}<circle cy="-215" r={278/q+4} transform="rotate({360*i/q})" fill={ink}/>{/each}<circle r="168" stroke="#f7d994" stroke-width="6"/><path d="M-74 72 0 -95 74 72Z" stroke="#ffe2aa" stroke-width="23"/></g>'''),
 ('Loopback','Shoulder strap','Drop','''<path d="M100 319Q300 {q*3-247} 500 319" stroke="#613925" stroke-width="37"/><rect x="80" y="248" width="440" height="216" rx="67" fill={ink}/><path d="M121 290H482" stroke="#fed372" stroke-dasharray="4 7" stroke-width="8"/><rect x="262" y="333" width="75" height="75" rx="9" fill="#cc8a35"/>'''),
 ('Moon Jar','Porcelain','Belly','''<path d="M232 84H368Q342 161 {438+q} 214Q{501+q} 365 372 448H228Q{99-q} 365 {162-q} 214Q258 161 232 84Z" fill={ink}/><ellipse cx="300" cy="83" rx="67" ry="21" fill="#341b1c"/><path d="M196 207Q140 246 164 331" stroke="#fff5" stroke-width="19"/>'''),
 ('Louver','Acoustic baffle','Rotation','''{#each Array(14) as _,i(i)}<rect transform="translate({72+i*35} 260) skewY({q*.58-30})" x="-13" y="-188" width="26" height="376" fill={ink} stroke="currentColor" stroke-width="2"/>{/each}'''),
 ('Flux','Wave table','Crest','''<path d="M139 270V434M462 270V434" stroke="#673617" stroke-width="32"/><path d="M67 261Q199 {249-q} 319 262T533 254" stroke={ink} stroke-width="65"/><path d="M67 239Q199 {227-q} 319 240T533 232" stroke="#fff6" stroke-width="12"/>'''),
 ('Prism Rail','Pendant array','Spacing','''{#each Array(5) as _,i(i)}<g transform="translate({300+(i-2)*(44+q*.72)} {228+103*Math.sin(i*2)})"><path d="M0 -359V0" stroke="currentColor" stroke-width="4"/><path d="M0 -91 53 0 0 96 -53 0Z" fill={ink}/><path d="M0 -91 53 0 0 96Z" fill="#fff6"/></g>{/each}'''),
 ('Patch Notes','Woven badge','Radius','''<rect x="101" y="62" width="398" height="398" rx={q} fill={ink}/><rect x="117" y="78" width="366" height="366" rx={q} stroke="#fff6d5" stroke-width="6" stroke-dasharray="11 9"/><text x="300" y="326" fill="#fbeec4" font-size="196" font-family="Georgia" text-anchor="middle">P</text>'''),
 ('Stone Stair','Floating step','Rise','''{#each Array(8) as _,i(i)}<rect x={62+i*45} y={437-i*(25+q*.31)} width="173" height="32" rx="5" fill={ink}/><path d="M{66+i*45} {442-i*(25+q*.31)}h161" stroke="#fffa" stroke-width="7"/>{/each}'''),
 ('Horn','Signal bell','Flare','''<path d="M84 198H222Q385 196 498 {149-q}V{357+q}Q351 302 224 302H84Z" fill={ink}/><ellipse cx="496" cy="253" rx="65" ry={104+q} fill="#3b1c1b" stroke="#eab460" stroke-width="12"/><path d="M149 289V423" stroke="#77451b" stroke-width="38"/>'''),
 ('Halo Table','Vanity mirror','Bulb count','''<path d="M190 467H410M300 379V467" stroke="#ba8d53" stroke-width="27"/><circle cx="300" cy="209" r="165" fill="#aac0cf" stroke={ink} stroke-width="39"/>{#each Array(q) as _,i(i)}<circle transform="rotate({i*360/q} 300 209)" cx="300" cy="44" r={7+60/q} fill="#fff7c3"/>{/each}''')]
for n,(name,sub,quantity,art) in enumerate(objects,1):
 options=random.Random(n*87).sample([['Oxblood','#86253b'],['Cobalt','#3348a3'],['Forest','#0b7257'],['Clay','#b55f3b'],['Coral','#ed5d4e'],['Plum','#904372'],['Sage','#829553'],['Gold','#c19345']],3)
 forever=n%2==0
 lo=13 if n in [3,13,16,25] else 10
 hi=36 if n in [3,13,16,25] else 89
 make('studios',n,name,sub,'Configure a '+sub.lower()+' edition. Change '+quantity.lower()+' and palette, then inspect '+('a local estimate.' if forever else 'the saved design.'),'Preview the chosen finish synchronously. Trigger a cancellable Web Animations API material change and leave the selected dimensions intact.',
 '''  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const shades='''+json.dumps(options)+''';
  let q=$state('''+str((hi+lo)//2)+''');
  let choice=$state(0);
  let ink=$derived(shades[choice][1]);
  let saved=$state(false);
  let anim:Animation|undefined;
  function apply(i:number,key:HTMLButtonElement){
    choice=i;
    anim?.cancel();
    if(!prefersReducedMotion.current)anim=key.closest('article')?.querySelector('figure svg')?.animate(
      [{transform:'scale(.78) rotate('''+str(n%5*5-9)+'''deg)',opacity:.4},{transform:'scale(1)',opacity:1}],
      {duration:620,easing:'cubic-bezier(.18,.95,.21,1.13)'});
  }
  onDestroy(()=>anim?.cancel());''', art,
 '''<span>{saved?'Local selection':'Finish'} · {shades[choice][0]}</span>
{#if !saved}<nav>{#each shades as shade,i(i)}<button aria-pressed={choice===i} onclick={e=>apply(i,e.currentTarget)}><i style:background={shade[1]}></i>{shade[0]}</button>{/each}</nav>
<label>'''+quantity+''' · {q}<input type="range" min="'''+str(lo)+'''" max="'''+str(hi)+'''" bind:value={q}/></label>
{:else}<output>'''+quantity+''' · {q}'''+(' / €{'+str(n*40)+'+q+choice*30}' if forever else '')+'''</output>{/if}
<button class="go" onclick={()=>saved=!saved}>{saved?'Edit piece':' '''+('Review quote' if forever else 'Save design')+''' '}</button>''',
 row+rangeCss+'''i{display:block;width:26px;height:26px;box-shadow:inset 0 -5px #0003;margin:0 auto 9px;border-radius:50%}nav button{padding:.5em .3em;font-size:14px}output{font:italic 26px Georgia,serif}''')

