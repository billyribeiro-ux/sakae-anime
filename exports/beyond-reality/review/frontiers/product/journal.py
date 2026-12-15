from studio import *
scenes=[
('Quiet Rail','Ochre Line','dcae6b 574337 92492b f4deae','Quarry Portal Viaduct','<path d="M0 231 127 106 231 183 319 93 600 219V520H0" fill={land}/><path d="M0 412Q169 195 319 415Q437 199 600 422M0 251H600" stroke={rim} stroke-width="53"/><path d="M0 228H600" stroke={detail} stroke-width="15" stroke-dasharray="13 12"/>'),
('Snow Spire','Violet ascent','351865 945be5 fa9bda 8de9ff','Cabin Ridge Summit','<circle cx="201" cy="233" r="166" fill={rim}/><path d="M0 500 115 212 232 372 391 44 600 457V520H0" fill={land}/><path d="M391 44 347 296 305 289M115 212 73 382 163 304" fill={detail}/>'),
('Sea Marker','Deep ferry','0f2b4a 236a8b f88236 92fcfa','Fjord Narrows Harbor','<circle cx="256" cy="188" r="121" fill={rim}/><path d="M0 247Q258 169 600 251V520H0" fill={land}/>{#each Array(6) as _,j(j)}<path d="M12 {297+j*38}Q180 {231+j*33} 604 {308+j*42}" stroke={detail} stroke-width="9" stroke-dasharray="31 53"/>{/each}'),
('Plum Trail','Temple walk','e8dfc7 293628 a63e29 e7b66f','Gate Shrine Garden','<circle cx="361" cy="179" r="136" fill={rim}/><path d="M148 428V139M438 428V139M89 224H487M62 116Q298 156 542 116" stroke={land} stroke-width="37"/><path d="M0 483Q420 338 600 391V520H0" fill={detail}/>'),
('Fast Ferry','Channel run','f9d837 1631bb e83b24 19191c','Quay Buoy Pier','<path d="M0 386H600V520H0" fill={land}/><path d="M15 261H554L473 375H118Z" fill={rim}/><path d="M211 242H56V127H286V90H420V242Z" fill={detail}/><path d="M99 182H408" stroke={sky} stroke-width="36" stroke-dasharray="15 28"/>'),
('Dune Watch','Brass coast','ebbb74 805a3f b35c38 f8e5a7','Basin Dunes Oasis','<circle cx="388" cy="169" r="132" fill={detail}/><path d="M0 260Q202 106 600 373V520H0" fill={rim}/><path d="M0 418Q427 333 600 215V520H0" fill={land}/>'),
('Palm Parade','Island path','cddd94 225441 ef834e 77ae6c','Grove Springs Bay','<circle cx="393" cy="277" r="158" fill={rim}/><path d="M0 444Q222 334 600 293V520H0" fill={detail}/><path d="M113 419Q194 260 151 126" stroke={land} stroke-width="32"/>{#each Array(7) as _,i(i)}<path transform="rotate({i*42} 151 126)" d="M151 126Q12 102 13 231Q58 158 151 126" fill={land}/>{/each}'),
('Ice Falls','Blue grotto','111b3c 45548b 889fe6 bdecff','Berg Fjord Sound','<path d="M0 0H600V520H501L433 196 197 86 124 103 0 520" fill={land}/><path d="M0 0H534L386 193 341 60 214 308 133 82 38 338" fill={rim}/><path d="M0 380H600V520H0" fill={detail}/>'),
('Night Port','Cinema row','321223 99282c f9773d ffd388','Lot Stage Neon','<circle cx="313" cy="252" r="167" fill={rim}/>{#each Array(9) as _,i(i)}<rect x={68*i} y={120+(i*63)%183} width="67" height="510" fill={i%2?land:sky}/><path d="M{39+68*i} 344v130" stroke={detail} stroke-width="29" stroke-dasharray="9 23"/>{/each}'),
('Upbeat','Carnival loop','ff5c25 191724 4424df fcde1d','Cafe Drum Stage','<circle cx="305" cy="260" r="207" fill={rim} stroke={detail} stroke-width="31" stroke-dasharray="12 29"/>{#each Array(10) as _,i(i)}<path d="M{88+48*i} 260v{152*Math.sin(i*.9)}" stroke={land} stroke-width="25"/>{/each}'),
('Clay Park','Sculpture walk','d1be9a 483836 a9824c f4e5c9','Court Vault Plinth','<path d="M0 292H600V520H0" fill={rim}/><rect x="131" y="326" width="355" height="123" fill={land}/><circle cx="309" cy="190" r="136" fill={detail}/><path d="M308 54A136 136 0 0 1 308 326" fill={land}/>'),
('Glass Pier','Sky station','21133d 723ee0 f474cb 7aefe0','Tower Float Gate','{#each Array(8) as _,j(j)}<ellipse transform="rotate({j*22} 300 251)" cx="300" cy="251" ry="88" rx="247" stroke={j%2?rim:land} stroke-width="15"/>{/each}<circle cx="300" cy="251" r="51" fill={detail}/>'),
('High Pass','Test flight','0c2436 32627f f09741 c1eff1','Field Cloud Peak','<path d="M0 363 228 143 336 341 480 196 600 411V520H0" fill={land}/><path d="M0 65 489 131 498 162Z" fill={detail}/><path d="M350 126 484 71 423 121 576 146 422 156 463 233Z" fill={rim}/>'),
('Tea Terrace','Hill retreat','c7d3bf 374439 c05232 909e55','Foot Hill Lodge','<circle cx="206" cy="178" r="139" fill={rim}/>{#each Array(8) as _,i(i)}<path d="M0 {122+i*50}Q347 {361+i*32} 600 {124+i*47}V520H0" fill={i%2?land:detail}/>{/each}'),
('Sign Hill','Design walk','f2e5bd 1238ba d72d18 fdc638','Design Type Press','<rect x="235" y="19" width="123" height="516" fill={land}/><path d="M52 83H481L551 158 481 231H52" fill={rim}/><path d="M521 253H121L55 321 121 394H521" fill={detail}/>'),
('Star Route','Dome tour','0d2333 1a5379 7ad9de f69335','Transit Lens Dome','{#each Array(60) as _,j(j)}<circle cx={j*113%600} cy={j*j*21%520} r={2+j%5} fill={rim}/>{/each}<path d="M74 434A224 224 0 0 1 521 434" fill={land}/><path d="M181 347 354 141" stroke={detail} stroke-width="88"/>'),
('Redwood','Forest loop','eadb99 214736 c97431 47885c','Ferns Ridge Mill','{#each Array(7) as _,j(j)}<path d="M{46+j*85} {39+j*59%156}l92 314h-184Z" fill={j%2?land:detail}/><path d="M{46+j*85} 351V490" stroke={rim} stroke-width="23"/>{/each}'),
('Nova Rail','Prism line','311963 e451bb 735ced 8bffef','Bolt Arc Gate','<path d="M0 0H600V520H0" fill={land}/>{#each Array(11) as _,j(j)}<path d="M{j*60} 0 300 270 {j*60} 520" stroke={j%2?rim:detail} stroke-width="13"/>{/each}'),
('De Stijl','Gallery trail','f7ca19 16171d dd3525 1835c1','Red Yellow Blue','<path d="M0 161H599V523H0" fill={rim}/><rect x="329" y="200" width="271" height="320" fill={detail}/><path d="M291 0V520M0 174H600" stroke={land} stroke-width="43"/>'),
('Hill Town','Bell route','e4c596 8b4931 c67444 fcedcf','Square Roof Peak','{#each Array(5) as _,j(j)}<path d="M{j*115} 502V{208+j*47%170}l61 -103 62 103V520" fill={j%2?rim:land}/><rect x={j*115+28} y="329" width="54" height="93" fill={detail}/>{/each}'),
('Harbor Eye','Charter board','143f58 1d7185 73d6c5 f5af61','Dawn Noon Dusk','<rect x="0" y="284" width="600" height="229" fill={land}/><path d="M69 338H539L476 434H161" fill={detail}/><path d="M157 298H307V59ZM329 293H481L329 137" fill={rim}/>'),
('Riverside','Cabin bookings','a9c280 294d39 b35a30 f8e2a2','Loft Pine Hill','<path d="M0 158 128 31 211 172 411 33 600 193V520H0" fill={land}/><path d="M139 450 139 215 298 104 457 215V450Z" fill={rim}/><rect x="229" y="224" width="133" height="119" fill={detail}/><path d="M295 223V342" stroke={rim} stroke-width="13"/>'),
('Cloud Seven','Balloon bookings','9f8df5 48347a fe79c6 fef4de','Blue Pink Gold','<path d="M230 331Q14 93 300 41Q588 93 370 331Z" fill={rim}/><path d="M281 331Q192 86 300 41Q413 87 319 331Z" fill={detail}/><rect x="253" y="385" width="91" height="61" fill={land}/><path d="M230 331 258 385M370 331 341 385" stroke={land} stroke-width="9"/>'),
('Tram Nine','Urban passes','f2c91e 192338 1e40ad f45522','West East South','<path d="M0 464H600M0 54H600" stroke={land} stroke-width="12"/><rect x="48" y="148" width="504" height="257" rx="47" fill={rim}/><path d="M81 243H531" stroke={sky} stroke-width="95" stroke-dasharray="61 36"/>{#each [152,439] as x(x)}<circle cx={x} cy="419" r="43" fill={land}/>{/each}'),
('North Inn','Courtyard suites','e9d2ad 753b29 c79151 fef4dc','Mesa Villa Court','{#each [0,1,2] as j(j)}<path transform="translate({j*190})" d="M34 490V180A78 94 0 0 1 190 180V490" fill={land}/><path transform="translate({j*190})" d="M69 490V211A44 64 0 0 1 157 211V490" fill={rim}/>{/each}<circle cx="287" cy="244" r="44" fill={detail}/>')]
for n,(name,sub,colors,places,art) in enumerate(scenes,1):
 mode=(n-1)//5
 pre='''  const [sky,land,rim,detail]='''+json.dumps(['#'+c for c in colors.split()])+''';
  const names='''+json.dumps(places.split())+''';
  let pick=$state('''+str(n%3)+''');'''
 svg='<rect width="600" height="520" fill={sky}/>'+art
 if mode==0:
    pts=[[111,311],[280,181],[472,277]]
    pts[n%3][1]=81+n*34
    make('journeys',n,name,sub,'Slide along a scenic route to find and mark three stops.','Keep each route in logical coordinates, project finger movement over three stations and settle onto a valid waypoint.',pre+'''
  const stops='''+json.dumps(pts)+''';
  let seen=$state([false,false,false]);
  let drag=-1,start=0,previous=0;
  function sample(e:PointerEvent){
    if(drag!==e.pointerId)return;
    const width=(e.currentTarget as SVGSVGElement).getBoundingClientRect().width;
    pick=Math.min(2,Math.max(0,Math.round(previous+3*(e.clientX-start)/width)));
  }''',svg+'''
 <polyline points={stops.map(p=>p.join(',')).join(' ')} stroke="#fef3d4" stroke-width="7" stroke-dasharray="12 12"/>
 {#each stops as p,j(j)}
 <circle cx={p[0]} cy={p[1]} r="24" fill={seen[j]?'#f76832':'#fcf7d7'} stroke="#1b1920" stroke-width="6"/>
 {/each}
 <circle cx={stops[pick][0]} cy={stops[pick][1]} r="42" stroke="#171522" stroke-width="10"/>
 <circle cx={stops[pick][0]} cy={stops[pick][1]} r="42" stroke="#fff9d8" stroke-width="4"/>''',
 '''<span>Slide along the route</span><output>{names[pick]} · {seen.filter(Boolean).length}/3</output>
<nav><button onclick={()=>pick=(pick+2)%3}>Previous</button><button onclick={()=>pick=(pick+1)%3}>Next</button></nav>
<button class="go" aria-pressed={seen[pick]} onclick={()=>seen[pick]=!seen[pick]}>{seen[pick]?'Remove stamp':'Collect stamp'}</button>''',
 row+'output{font:italic 34px Georgia,serif}svg{touch-action:none;cursor:ew-resize}circle{transition:cx .4s ease,cy .4s ease}')
    if not sys.argv[1:] or str(n) in sys.argv[1:]:
      revise('journeys',n,lambda s:s.replace('<svg viewBox=', '<svg onpointerdown={e=>{drag=e.pointerId;start=e.clientX;previous=pick;e.currentTarget.setPointerCapture(drag)}} onpointermove={sample} onpointerup={()=>drag=-1} onpointercancel={()=>drag=-1} viewBox='))
 elif mode<4:
    note=['','Daybook','Viewpoint','Evening pass'][mode]
    script=pre+'''
  import {flushSync} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  let marked=$state([false,false,false]);
  function go(i:number){
    if(prefersReducedMotion.current||!document.startViewTransition){pick=i;return}
    document.startViewTransition(()=>flushSync(()=>{pick=i}));
  }'''
    caption='<div><strong>{names[pick]}</strong><span>'+note+' 0{pick+1}</span></div>'
    art='<svg viewBox="0 0 600 520" fill="none" aria-label="'+sub+'" role="img"><g transform="translate({-pick*'+str(50+n%8*7)+'} {-pick*66}) scale({1+pick*.21})">'+svg+'</g><rect width="600" height="520" fill={["#fff4a8","#b24b2c","#182167"][pick]} opacity={pick*.11}/>{#if marked[pick]}<circle cx="486" cy="404" r="73" fill="#feedd9" stroke="#9f3116" stroke-width="8" stroke-dasharray="3 5"/><path d="M449 403 478 428 526 368" stroke="#9f3116" stroke-width="22"/>{/if}</svg>'
    if mode==2:art='<section>'+art+caption+'</section>'
    elif mode==3:art=caption+art
    else:art=art+caption
    style=['','section{position:relative}div{position:absolute;bottom:16px;left:16px;background:var(--paper);padding:16px}', 'div{padding-block:16px;border-top:7px double}'][mode-1]
    make('journeys',n,name,sub,'Page through three framings of '+sub.lower()+' with named view snapshots. Collect and remove visit marks.','Zoom the composition by 21 percent per viewpoint. Interpolate via browser snapshot transitions when supported.',script,art,
 '''<span>Collected · {marked.filter(Boolean).length} / 3</span>
<nav>{#each names as label,i(i)}<button aria-pressed={pick===i} onclick={()=>go(i)}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>marked[pick]=!marked[pick]}>{marked[pick]?'Remove stamp':'Stamp view'}</button>''',
 (row if n%3 else 'nav{display:grid;gap:7px}')+'figure{view-transition-name:journal;'+['padding:16px;border:1px dashed','border-radius:50% 50% 12px 12px','background:var(--tint);padding:8px','border-inline:12px dotted var(--paper)','border:8px solid var(--ink)'][n%5]+'}svg{width:100%;max-height:52dvh;display:block}strong{font:italic clamp(26px,4vw,59px) Georgia,serif}div{display:flex;align-items:center;justify-content:space-between;gap:7px;flex-wrap:wrap}'+style,html=True)
 else:
    make('journeys',n,name,sub,'Reserve and release places in three local '+sub.lower()+' slots. Enforce capacity and expose the current count.','Keep three independent allocations bounded by capacity. Encode occupied places with a row of punches on the pass.',pre+'''
  const cap='''+json.dumps([n-15,8,10])+''';
  let booked=$state([1,3,5]);''',svg+'''
<rect x="47" y="407" width="506" height="84" rx="27" fill="#fbf2d6"/>{#each Array(cap[pick]) as _,i(i)}<circle cx={81+i*438/(cap[pick]-1)} cy="449" r="16" fill={i<booked[pick]?"#211827":"none"} stroke="#211827" stroke-width="4"/>{/each}''',
'''<output>{booked[pick]} / {cap[pick]} reserved</output>
<nav>{#each names as label,i(i)}<button aria-pressed={pick===i} onclick={()=>pick=i}>{label}</button>{/each}</nav>
<button class="go" disabled={booked[pick]===cap[pick]} onclick={()=>booked[pick]++}>Reserve one</button>
<button disabled={!booked[pick]} onclick={()=>booked[pick]--}>Release one</button>''',row+'output{font:500 26px Georgia,serif}svg{border-radius:'+['48px','3px','35% 35% 16px 16px','13px','0 55px'][n%5]+'}')

