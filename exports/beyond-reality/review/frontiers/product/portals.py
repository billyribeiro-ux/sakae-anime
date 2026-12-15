from studio import *
arts=[
('After Noon','Infinite poster','#e33e2e','#1329a2','#f8e7ba','<circle cx="228" cy="256" r="179" fill={color}/><rect x="326" y="126" width="185" height="254" fill={light}/><path d="M129 397 328 63 505 397Z" fill={base}/>'),
('Marsh Glass','Lily pond','#173e35','#91b74c','#f4b077','{#each Array(10) as _,j(j)}<circle cx={j*177%591} cy={j*127%459} r="101" fill={j%2?color:light}/><path transform="translate({j*177%591} {j*127%459})" d="M0 0 82 -63 93 -38Z" fill={base}/>{/each}'),
('Phase Shift','Optic lens','#131b3a','#586fb1','#a7e5ed','{#each Array(16) as _,j(j)}<ellipse transform="rotate({j*12} 308 260)" cx="309" cy="260" rx="273" ry="89" stroke={j%3?color:light} stroke-width="9"/>{/each}'),
('Wormhole','Folded grid','#3424ba','#e0fb4e','#fb6630','{#each Array(10) as _,j(j)}<rect transform="rotate({j*11} 300 260)" x={16+j*26} y={7+j*24} width={568-j*52} height={499-j*48} stroke={j%2?color:light} stroke-width="24"/>{/each}'),
('Intermission','Silhouette','#231723','#ad2b25','#f9b85b','<circle cx="310" cy="246" r="193" fill={light}/><path d="M0 420 255 173 331 248 400 186 600 363V520H0" fill={color}/><path d="M12 0Q154 166 39 378L99 520H0V0M560 0Q469 90 582 348L514 520H600V0" fill={base}/>'),
('Solar Hall','Arcades','#c99551','#433c36','#f5db9e','{#each Array(4) as _,j(j)}<path transform="translate(300 507) scale({1-j*.21})" d="M-248 0V-251A248 213 0 0 1 248 -251V0Z" fill={j%2?base:color}/>{/each}<circle cx="300" cy="413" r="51" fill={light}/>'),
('Feather Room','Flying cranes','#e3d3bb','#ac3323','#333739','<circle cx="242" cy="168" r="123" fill={color}/><path d="M36 130 261 265 527 41 341 395 165 377Z" fill={light}/><path d="M58 462 337 155 255 438" fill={color}/><path d="M239 307 486 201 541 291 473 254" fill={light}/>'),
('Bloom Code','Spectrum','#20133d','#ef78ca','#46ebdc','{#each Array(15) as _,j(j)}<ellipse transform="rotate({j*24} 300 260)" cx="300" cy="144" rx="51" ry="134" fill={j%2?color:light} fill-opacity=".6"/>{/each}<circle cx="300" cy="260" r="86" fill={base}/>'),
('Ridge Walk','Canyon cut','#f6b86e','#285049','#c3542a','<path d="M0 260 174 46 301 175 466 76 600 263V520H0" fill={light}/><path d="M0 280 247 376 600 119V520H0" fill={color}/><path d="M193 520 430 338 306 520" fill={base}/>'),
('Navstar','Radar stacks','#0e1c34','#55f4b3','#316286','{#each Array(7) as _,j(j)}<circle cx="300" cy="260" r={30+j*35} stroke={j%2?color:light} stroke-width="13" stroke-dasharray="26 13"/>{/each}<path d="M300 260 139 10H221Z" fill={color}/>'),
('Outlet','Sound baffles','#171820','#f9ef33','#ff4124','{#each Array(12) as _,j(j)}<path d="M{20+j*51} {96+71*Math.sin(j)}V{393+63*Math.cos(j)}" stroke={j%2?light:color} stroke-width="38"/>{/each}'),
('Edition 42','Paper folds','#1443ca','#f04c25','#f7f6da','<path d="M0 41 600 96V424L0 377Z" fill={color}/><text x="27" y="333" font-size="224" font-weight="900" fill={light}>42</text><path d="M401 56V408L565 346V135Z" fill={base}/>'),
('Sienna Pass','Gallery wall','#f4e3c9','#854734','#c58129','<path d="M55 88H523V411H55Z" fill={color}/><path d="M138 139H445V359H138Z" fill={base}/><ellipse cx="285" cy="263" rx="89" ry="131" fill={light}/><path d="M281 136V391" stroke={color} stroke-width="7"/>'),
('Clapper','Film gate','#30212d','#c3442a','#fcce80','<path d="M0 136H600V377H0" fill={color}/><path d="M0 65H600M0 444H600" stroke={light} stroke-width="60" stroke-dasharray="53 21"/><path d="M226 157 421 257 226 352Z" fill={light}/>'),
('Glacis','Mirror maze','#162848','#6481be','#aef5ff','{#each Array(9) as _,j(j)}<path transform="rotate({j*40} 300 260)" d="M300 260 222 33 398 47Z" fill={j%2?color:light}/>{/each}'),
('Redline','High velocity','#1a2b3b','#84fcfb','#fd774d','{#each Array(13) as _,j(j)}<path d="M0 {j*41}H{90+j*36}l73 -74H617" stroke={j%3?color:light} stroke-width="16"/>{/each}'),
('Burnt Sky','Star below','#201431','#fc75cb','#493bcc','<circle cx="305" cy="260" r="198" fill={color}/><path d="M0 244H600V520H0" fill={light}/>{#each Array(11) as _,j(j)}<path d="M{155+j*11} {260+23*j}h{300-22*j}" stroke={color} stroke-width={15-j}/>{/each}'),
('Bay Wind','Hanging silk','#234c48','#518f49','#ffce79','{#each Array(9) as _,j(j)}<path d="M{j*62} -50Q{157+j*62} 157 {j*62} 249T{j*62} 566" stroke={j%2?color:light} stroke-width="56"/>{/each}'),
('Willow Bend','Pond shore','#f2e3ce','#334036','#bf4625','<circle cx="414" cy="262" r="130" fill={light}/><path d="M0 319Q248 282 610 391V520H0" fill={color}/>{#each Array(8) as _,j(j)}<path d="M0 26Q{49*j} -15 {37*j} {179+121*Math.sin(j)}" stroke={color} stroke-width="18"/>{/each}'),
('Cubiculum','Vaulted light','#544337','#dfa65c','#e1d5b4','<path d="M0 0 172 141V374L0 520M600 0 428 141V374L600 520" fill={color}/><path d="M172 374 428 374 600 520H0" fill={light}/><path d="M253 373V214H345V373Z" fill={light}/>'),
('Refraction','Ring lens','#121327','#bfd8ee','#685ed2','{#each Array(9) as _,j(j)}<ellipse cx={133+j*41} cy="253" rx={83+j*4} ry={122+j*11} stroke={j%3?color:light} stroke-width="17"/>{/each}'),
('Night Owl','Balcony seats','#361a18','#d33522','#f3cb76','<circle cx="294" cy="263" r="194" fill={color}/>{#each [192,409] as x(x)}<circle cx={x} cy="206" r="100" fill={light}/><circle cx={x} cy="206" r="60" fill={base}/><circle cx={x+18} cy="180" r="22" fill={light}/>{/each}<path d="M263 295H327L293 354Z" fill={light}/>'),
('Ribbon Flip','Crossroads','#fd5932','#3511cc','#f3f134','<path d="M0 118Q260 0 316 236T600 375" stroke={color} stroke-width="142"/><path d="M0 395Q244 520 283 258T600 124" stroke={light} stroke-width="99"/>'),
('Rose Chapel','Colored glass','#e8c8a5','#864f38','#ac853b','{#each Array(12) as _,j(j)}<ellipse transform="rotate({j*30} 300 260)" cx="300" cy="119" rx="54" ry="99" fill={j%2?color:light} stroke={base} stroke-width="9"/>{/each}<circle cx="300" cy="260" r="71" fill={color}/>'),
('Signal 9','Alignment','#1935a8','#f3422c','#ffde26','<path d="M0 0 600 0 270 496Z" fill={color}/><text x="72" y="441" font-size="508" font-weight="900" fill={light}>9</text>')]
for n,(name,sub,bg,clr,lit,art) in enumerate(arts,1):
 pre='''  import {prefersReducedMotion} from 'svelte/motion';
  const palette='''+json.dumps([bg,clr,lit])+''';'''
 scene='''{#snippet panel(i:number)}
 {const base=$derived(palette[i])}
 {const color=$derived(palette[(i+1)%3])}
 {const light=$derived(palette[(i+2)%3])}
 <rect width="600" height="520" fill={base}/>'''+art+'''
{/snippet}'''
 if n<6:
    make('portals',n,name,sub,'Drag the lens across '+sub.lower()+' and reverse the color filter.','Constrain a circular clip to a pointer in logical coordinates and carry the released lens with an exponentially projected glide.',pre+'''
  let x=$state('''+str(256+n*25)+'''),y=$state(265),size=$state(138),mode=$state(1);
  let dx=0,dy=0,active=-1;
  function sample(e:PointerEvent){
    if(active!==e.pointerId)return;
    const b=(e.currentTarget as SVGSVGElement).getBoundingClientRect();
    const u=Math.min(600,Math.max(0,(e.clientX-b.left)*600/b.width));
    const v=Math.min(520,Math.max(0,(e.clientY-b.top)*520/b.height));
    dx=.52*dx+.48*(u-x);dy=.52*dy+.48*(v-y);
    x=u;y=v;
  }
  function release(e:PointerEvent){
    if(active!==e.pointerId)return;
    active=-1;
    if(!prefersReducedMotion.current){
      x=Math.min(572,Math.max(28,x+dx*2));y=Math.min(492,Math.max(28,y+dy*2));
    }
  }''',scene+'''
<defs><clipPath id="window"><circle cx={x} cy={y} r={size}/></clipPath></defs>
{@render panel(0)}<g clip-path="url(#window)">{@render panel(mode)}</g>
<circle cx={x} cy={y} r={size} stroke="#fff" stroke-width="7"/>''',
'''<label>Loupe · {size}<input type="range" min="60" max="290" bind:value={size}/></label>
<button class="go" onclick={()=>mode=3-mode}>Reverse filter</button>
<nav><button onclick={()=>{x=120;y=190}}>Left</button><button onclick={()=>{x=455;y=330}}>Right</button></nav>
<small>Drag the lens to explore</small>''',row+rangeCss+'svg{touch-action:none;max-height:none;cursor:move}figure{width:min(100%,690px);justify-self:center}circle{transition:cx .23s ease-out,cy .23s ease-out}')
    if not sys.argv[1:] or str(n) in sys.argv[1:]:
       revise('portals',n,lambda s:s.replace('<svg viewBox=', '''<svg onpointerdown={e=>{active=e.pointerId;e.currentTarget.setPointerCapture(active);sample(e);dx=dy=0}} onpointermove={sample} onpointerup={release} onpointercancel={release} viewBox='''))
 elif n<16:
    mode=n%5
    make('portals',n,name,sub,'Expand a color plate and compare the three '+sub.lower()+' compositions. Use GSAP Flip and restore the initial stack.','Measure before reflow, synchronously change plate geometry, and draw from the old bounds with Flip. Skip the measuring pass for reduced motion.',pre+'''
  import {flushSync,onDestroy} from 'svelte';
  import {gsap} from 'gsap';
  import {Flip} from 'gsap/Flip';
  let active=$state(0);
  let host:HTMLDivElement;
  let tween:gsap.core.Timeline|undefined;
  function aim(i:number){
    if(prefersReducedMotion.current){active=i;return}
    gsap.registerPlugin(Flip);
    tween?.progress(1).kill();
    const state=Flip.getState(host.querySelectorAll('button'));
    flushSync(()=>{active=i});
    tween=Flip.from(state,{duration:.79,scale:true,ease:'power3.inOut'});
  }
  onDestroy(()=>{
    tween?.kill();
    if(!gsap.globalTimeline.getChildren().length)gsap.ticker.sleep();
  });''',
 scene+'''<div bind:this={host}>{#each palette as tone,i(i)}
<button aria-pressed={active===i} aria-label={'Plate '+(i+1)} onclick={()=>aim(i)} style:background={tone}>
<svg viewBox="0 0 600 520" fill="none" aria-hidden="true">{@render panel(i)}</svg>
</button>{/each}</div>''',
 '''<output>Plate 0{active+1} / 03</output><nav><button class="go" onclick={()=>aim((active+1)%3)}>Advance</button><button onclick={()=>aim(0)}>Rewind</button></nav>''',
 row+'''div{display:grid;gap:8px;align-items:center;justify-content:center;padding:8px}div button{padding:0;overflow:hidden;border:0;min-width:0;width:100%;display:grid;align-items:center}svg{display:block;width:100%}div button[aria-pressed=true]{order:-1;outline:3px solid var(--key);outline-offset:2px}output{font:500 clamp(22px,3vw,42px) Georgia,serif}'''+[
 'div{grid-template-columns:2fr 1fr}div button[aria-pressed=true]{grid-row:span 2;border-radius:50%}',
 'div{grid-template-columns:repeat(2,1fr)}div button[aria-pressed=true]{grid-column:span 2}svg{max-height:36dvh}div button{border-radius:70px 70px 10px 10px}',
 'div{grid-template-columns:1.9fr 1fr 1fr}div button{height:clamp(200px,42vw,531px);border-radius:145px}',
 'div{grid-template-columns:1fr 2fr}div button[aria-pressed=true]{grid-column:2;grid-row:span 2}div button{transform:rotate(-6deg)}',
 'div{grid-template-columns:1fr}div button:not([aria-pressed=true]){height:75px}div button[aria-pressed=true] svg{max-height:43dvh}div button:not([aria-pressed=true]) svg{transform:translateY(-30%)}'][mode],html=True)
 else:
    shape=['<circle cx="300" cy="260" r={size}/>','<rect x={300-size} width={size*2} height="520"/>','<path d="M300 {260-size} {300+size} 260 300 {260+size} {300-size} 260Z"/>','{#each [0,1,2,3] as k(k)}<rect y={k*130} width="600" height={size*.49}/>{/each}','<rect y={260-size} width="600" height={size*2}/>'][n%5]
    make('portals',n,name,sub,'Switch the masked '+sub.lower()+' print inside out using a native View Transition, with a separate aperture adjustment.','Build a geometric mask in logical coordinates, reverse the negative layer and interpolate the named snapshot with the browser transition API.',pre+'''
  import {flushSync} from 'svelte';
  let size=$state('''+str(102+n*3)+''');
  let tone=$state(0);
  function flip(){
    if(prefersReducedMotion.current||!document.startViewTransition){tone=(tone+1)%3;return}
    document.startViewTransition(()=>flushSync(()=>{tone=(tone+1)%3}));
  }''',scene+'''
<defs><clipPath id="window">'''+shape+'''</clipPath></defs>
{@render panel(tone)}<g clip-path="url(#window)">{@render panel((tone+1)%3)}</g>''',
'''<span>Filter / 0{tone+1}</span>
<label>'''+['Radius','Windows','Diamond','Strips','Slit'][n%5]+''' · {size}<input type="range" min="24" max="262" bind:value={size}/></label>
<button class="go" onclick={flip}>Invert plate</button><button onclick={()=>size=72}>Narrow aperture</button>''',rangeCss+'figure{view-transition-name:prism}svg{border-radius:'+['18%','50% 50% 0 0','6px','28px','0 36%'][n%5]+'}')

