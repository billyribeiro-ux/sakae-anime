from studio import *
# surface, ball, striker, terrain
arenas=[
('Granita','Ice curling','#b4d6e3','#e24e21','<circle r="22" fill="#776b68"/><rect x="-14" y="-4" width="28" height="8" rx="3" fill="#ffe752"/>','<path d="M0 115H600M0 390H600" stroke="#8fa2af" stroke-width="7"/><circle cx="298" cy="260" r="162" stroke="#8ebacd" stroke-width="45"/>'),
('Left Rail','Pool','#126357','#fdf9ee','<circle cx="2" cy="-8" r="5" fill="#d13724"/>','{#each [12,588] as a(a)}{#each [12,260,508] as b(b)}<circle cx={a} cy={b} r="23" fill="#0a2621"/>{/each}{/each}<path d="M92 142V378M237 260H350" stroke="#f9ffda" opacity=".4" stroke-width="3"/>'),
('Citrus Club','Lawn bowls','#6c9834','#281d28','<circle r="16" stroke="#fcd753" stroke-width="5"/>','{#each Array(6) as _,i(i)}<path d="M{50+i*100} 0V520" stroke="#327044" stroke-width="51"/>{/each}<rect x="36" y="34" width="526" height="452" stroke="white" stroke-width="3"/>'),
('Chukka','Polo','#d8bc87','#fff7ea','<path d="M-27 0H27" stroke="#8b1913" stroke-width="12"/>','<path d="M320 0V520M0 303H620" stroke="#77371b" stroke-width="3"/><circle cx="320" cy="303" r="111" stroke="#77371b" stroke-width="3"/><path d="M62 43H164L71 123ZM527 365 572 481H440Z" fill="#c19754"/>'),
('Coin Toss','Carrom','#e5cb9c','#bf1c21','<circle r="19" stroke="#410a2a" stroke-width="4"/><circle r="7" fill="#ffc29b"/>','<rect x="72" y="63" width="456" height="394" stroke="#952728" stroke-width="6"/>{#each Array(8) as _,i(i)}<path transform="rotate({i*45} 300 260)" d="M300 115 325 267H281Z" fill={i%2?"#ba4636":"#553527"}/>{/each}'),
('Wild Serve','Clay tennis','#ae4322','#ddf34c','<path d="M-23 -19Q6 0 -23 19M23 -19Q-6 0 23 19" stroke="white" stroke-width="4"/>','<path d="M47 25V490H553V25ZM47 95H553M47 420H553M152 95V420M448 95V420M152 260H448" stroke="white" stroke-width="5"/><path d="M300 35V482" stroke="#713125" stroke-dasharray="4 5" stroke-width="18"/>'),
('Goal Line','Field kick','#248355','#eee7d1','<path d="M0 -15 15 -3 9 13H-9L-15 -3Z" fill="#172330" stroke="#172330" stroke-width="3"/>','<path d="M18 227H582M18 22V501H582V22ZM178 22V99H422V22M178 501V419H422V501" stroke="#e2f3dc" stroke-width="5"/><circle cx="300" cy="227" r="83" stroke="#e2f3dc" stroke-width="5"/>'),
('Rooftop','Street hoops','#375185','#f88328','<path d="M0 -28V28M-28 0H28M-22 -19Q0 0 -22 19M22 -19Q0 0 22 19" stroke="#240e16" stroke-width="3"/>','<path d="M0 76H146A174 174 0 0 1 146 424H0ZM600 0 366 520H600Z" fill="#ed5841" stroke="#fff" stroke-width="4"/><path d="M0 173H198V321H0M198 173A74 74 0 0 1 198 321" stroke="white" stroke-width="4"/>'),
('Rally Five','Table tennis','#156287','#ffb544','<ellipse rx="12" ry="6" cy="-13" fill="#fff7cf"/>','<path d="M14 246H586M15 16H585V504H15Z" stroke="#fff" stroke-width="7"/><path d="M294 0V520" stroke="#101a35" stroke-width="22"/><path d="M287 0V520M301 0V520" stroke="#fff" stroke-width="5" stroke-dasharray="2 5"/>'),
('Flag Eight','Mini golf','#73c59e','#fff','{#each Array(5) as _,i(i)}<circle cx={i*7-13} cy="4" r="3" fill="#bbd2cc"/>{/each}','<path d="M14 129Q399 12 497 123T220 446Q-134 473 14 129" fill="#329b65"/><path d="M405 520Q623 79 313 0H600V520" fill="#e3bc73"/>'),
('Sundown','Beach volley','#f0c971','#fffbcc','{#each [0,120,240] as a(a)}<path transform="rotate({a})" d="M0 0Q-25 -12 -11 -25" stroke="#08829f" stroke-width="14"/>{/each}','<path d="M0 0Q178 115 306 39T600 87V0" fill="#1ea6af" stroke="#fff" stroke-width="7"/><path d="M36 445 71 102 547 131 525 492ZM56 257 539 297" stroke="#bd7832" stroke-width="7"/>'),
('Stadium','Track roll','#853939','#85f8ca','<path d="M-19 0H19M-12 -11H12M-12 11H12" stroke="#131b26" stroke-width="4"/>','{#each Array(7) as _,i(i)}<rect x={10+i*28} y={13+i*28} width={580-i*56} height={494-i*56} rx={241-i*27} fill={i===6?"#223b42":"none"} stroke="#fff" stroke-width="3"/>{/each}'),
('First Frost','Ice hockey','#e1e9e8','#141728','<circle r="19" stroke="#8b8899" stroke-width="3"/>','{#each [110,490] as a(a)}{#each [135,385] as b(b)}<circle cx={a} cy={b} r="79" stroke="#da454e" stroke-width="4"/>{/each}{/each}<path d="M0 260H600" stroke="#3955af" stroke-width="13"/><circle cx="300" cy="260" r="108" stroke="#3955af" stroke-width="4"/>'),
('Rosewood','Bowling','#c99363','#6f2b77','<path d="M-8 -7H8M0 9h1" stroke="#1d1332" stroke-width="9" stroke-dasharray="1 15"/>','{#each Array(10) as _,i(i)}<path d="M{30+i*60} 0V520" stroke="#efbf85" stroke-width="42"/><path d="M{35+i*60} 278l10 29h-20Z" fill="#763315"/>{/each}'),
('North Dock','Deck shuffle','#34444a','#f9923c','<circle r="13" stroke="#ffe753" stroke-width="14"/>','<path d="M58 462 310 26 543 462ZM224 188H395M147 312H472M302 188V462" stroke="white" stroke-width="5"/><path d="M0 507H600" stroke="#ff7933" stroke-width="29" stroke-dasharray="61 18"/>'),
('Pollen','Garden disc','#193a35','#eff855','<circle r="19" fill="#d98127"/><circle r="11" fill="#c6761a"/>','{#each Array(12) as _,i(i)}<ellipse transform="rotate({i*30} 315 238)" cx="315" cy="36" rx="41" ry="148" fill="#397a62"/>{/each}'),
('Perigee','Moonball','#142340','#f5deac','<circle cx="0" cy="-9" r="8" fill="#a68560"/><circle cx="13" cy="7" r="4" fill="#806c5c"/>','{#each Array(12) as _,i(i)}<ellipse transform="rotate({i*8} 300 260)" cx="300" cy="260" rx="106" ry="320" stroke="#506fb6" stroke-width="2"/>{/each}<circle cx="300" cy="260" r="75" fill="#e06339"/>'),
('Aperture','Disc vault','#ffd12a','#1949c6','<path d="M-22 0H22" stroke="#efebcf" stroke-width="15"/>','{#each Array(8) as _,i(i)}<path d="M{100*i-300} 0l433 520" stroke="#161718" stroke-width={5*i+5}/>{/each}'),
('Coral Cup','Reef bowls','#52969a','#fa794d','<path d="M-19 -14Q0 17 24 -7" stroke="#fff2ae" stroke-width="4"/>','{#each Array(9) as _,i(i)}<path d="M0 {i*63}q124 -95 203 -5t191 0t220 0" stroke="#205670" stroke-width="28"/>{/each}'),
('Koi Court','Paper kick','#d8cec2','#e64221','<path d="M-19 0Q1 -25 18 -8T8 21Q24 -3 -19 0" fill="#fff8e8"/>','<circle cx="254" cy="211" r="162" fill="#b63f25"/>{#each Array(10) as _,i(i)}<path d="M45 {286+i*15}Q303 191 568 {309+i*22}" stroke="#fffcec" stroke-width="6"/>{/each}'),
('Omni Rally','Neonball','#250b54','#7affff','<path d="M-14 6 5 -13V4H15L-2 18V5Z" fill="#4219b1"/>','{#each Array(9) as _,i(i)}<rect transform="rotate({i*6} 300 260)" x={i*29} y={i*27} width={600-i*58} height={520-i*54} stroke={i%2?"#503ec5":"#f33f94"} stroke-width="10"/>{/each}'),
('West Gate','Counter spin','#191625','#ffea84','<path d="M-24 4H24" stroke="#be4433" stroke-width="13"/>','{#each Array(12) as _,i(i)}<path transform="rotate({i*30} 221 219)" d="M221 219 27 -165 172 -361Z" fill="#8e3534"/>{/each}'),
('Contour','Slope drift','#b8c9dd','#e27723','<path d="M-12 -12 16 0 -12 12Z" fill="white"/>','{#each Array(9) as _,i(i)}<path d="M-52 {64*i}Q199 {64*i-148} 276 {64*i}T699 {64*i+25}" stroke="#5479b2" stroke-width={i%2?19:4}/>{/each}'),
('Lime Light','Bank shot','#4b5618','#f9efc0','<circle r="12" fill="#c75721"/>','<path d="M0 0H600V520H0Z" stroke="#b68952" stroke-width="63"/><path d="M0 520 600 0M0 0 600 520" stroke="#aec564" stroke-width="8" stroke-dasharray="1 17"/>'),
('Slipstream','Velodrome','#213847','#f94033','<circle r="20" fill="#161622" stroke="white" stroke-width="3"/><circle r="11" fill="white"/>','{#each Array(6) as _,i(i)}<ellipse transform="rotate(-32 300 260)" cx="300" cy="260" rx={401-i*29} ry={244-i*28} stroke={i===3?"#ff8558":"#bfc2c6"} stroke-width={i%2?18:6}/>{/each}')]
for n,(name,sub,bg,col,ball,field) in enumerate(arenas,1):
 x=94+(n*139)%410;y=87+(n*73)%322
 a=108 if x>300 else 482;b=100 if y>260 else 402
 target=['<circle r="65" stroke="white" stroke-width="10"/><circle r="43" fill="#e95553"/><circle r="18" fill="white"/>','<circle r="60" fill="#1b1428" stroke="#ffd888" stroke-width="9"/><path d="M-24 0H24M0 -24V24" stroke="#fff" stroke-width="5"/>','<rect x="-60" y="-60" width="120" height="120" stroke="#fff" stroke-width="11" stroke-dasharray="19 13"/><circle r="54" fill="#151522"/>','<circle r="60" fill="#ffffff92" stroke="#341832" stroke-width="7"/><path d="M-25 2 -4 24 30 -18" stroke="#241438" stroke-width="11"/>','<circle r="57" fill="#fee86b" stroke="#3a3228" stroke-width="8"/><text text-anchor="middle" y="17" font-size="49" font-weight="800" fill="#141318">★</text>'][n%5]
 crit=n%3
 make('sports',n,name,sub,'Flick a draggable ball towards a marker. Support keyboard shots and reset. Report '+['closest approach','final separation','bank shots'][crit]+'.','Integrate velocity in fixed 60 Hz units with restitution and exponential rolling losses. Resolve bounded collisions and settle synchronously on reduced motion.',
 '''  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const tx='''+str(x)+''',ty='''+str(y)+''';
  let x=$state('''+str(a)+'''),y=$state('''+str(b)+'''),turn=$state(0);
  let vx=0,vy=0,drag=-1,frame=0,last=0;
  let near=$state(800),banks=$state(0),shot=$state(false);
  let distance=$derived(Math.hypot(x-tx,y-ty));
  function stop(){cancelAnimationFrame(frame);vx=vy=0}
  onDestroy(stop);
  function down(e:PointerEvent){
    if(drag!==-1)return;
    stop();drag=e.pointerId;
    (e.currentTarget as HTMLElement).setPointerCapture(drag);
    shot=false;last=e.timeStamp;
  }
  function move(e:PointerEvent){
    if(drag!==e.pointerId)return;
    const gain=600/(e.currentTarget as HTMLElement).clientWidth;
    const dt=Math.max(8,e.timeStamp-last);last=e.timeStamp;
    const dx=e.movementX*gain,dy=e.movementY*gain;
    vx=.55*vx+7*dx/dt;vy=.55*vy+7*dy/dt;
    x=Math.min(569,Math.max(31,x+dx));y=Math.min(489,Math.max(31,y+dy));
    turn+=dx;
  }
  function step(){
    x+=vx;y+=vy;turn+=vx+vy;
    if(x>569||x<31){vx*=-.''' +str(70+n%19)+''';x=Math.min(569,Math.max(31,x));banks++}
    if(y>489||y<31){vy*=-.82;y=Math.min(489,Math.max(31,y));banks++}
    vx*=.'''+str(940+n%31)+''';vy*=.'''+str(940+n%31)+''';
    near=Math.min(near,Math.hypot(x-tx,y-ty));
    return Math.hypot(vx,vy)>.12;
  }
  function launch(dx:number,dy:number){
    stop();shot=true;banks=0;near=distance;
    vx=Math.min(39,Math.max(-39,dx));vy=Math.min(39,Math.max(-39,dy));
    if(prefersReducedMotion.current){while(step()){ /* settle */ }return}
    let before=performance.now();
    function run(now:number){
      before=Math.max(before,now-80);
      while(now-before>=1000/60){before+=1000/60;if(!step())return}
      frame=requestAnimationFrame(run);
    }
    frame=requestAnimationFrame(run);
  }
  function release(e:PointerEvent){if(e.pointerId===drag){drag=-1;launch(vx,vy)}}''',
 gradient+'<rect width="600" height="520" fill="'+bg+'"/>'+field+'''<g transform="translate({tx} {ty})">'''+target+'''</g>
 <circle cx={x+3} cy={y+10} r="30" fill="#0005"/>
 <g transform="translate({x} {y}) rotate({turn})">
 <circle r="29" fill="'''+col+'''" stroke="#221614" stroke-width="2"/>'''+ball+'''<circle r="29" fill="url(#glaze)"/></g>''',
 '''<output>'''+['Best gap · {Math.round(near)}','From centre · {Math.round(distance)}','Rail hits · {banks}'][crit]+'''</output>
<div>'''+['Graze the marker','Stop on the marker','Bank onto the marker'][crit]+''' · {shot?('''+['near<60','distance<60','distance<60&&banks>0'][crit]+'''?'Hit!':'Try again'):'Drag and release'}</div>
<nav>{#each ['←','↑','↓','→'] as label,i(i)}<button aria-label={['Left','Up','Down','Right'][i]} onclick={()=>launch([ -12,0,0,12 ][i],[0,-12,12,0][i])}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>{stop();shot=false;banks=0;near=800;turn=0;x='''+str(a)+''';y='''+str(b)+'''}}>Reset round</button>''',
 row+'''nav button{font-size:21px}figure{cursor:grab;touch-action:none;user-select:none;border:'''+str(4+n%10)+'''px solid var(--ink);border-radius:'''+['34px','24%','6px','50px 0','21% 8%'][n%5]+''';padding:0}figure svg{max-height:none}figure:active{cursor:grabbing}output{font-size:clamp(22px,2vw,36px)}''')
 if not sys.argv[1:] or str(n) in sys.argv[1:]:
   revise('sports',n,lambda s:s.replace('<figure>','<figure onpointerdown={down} onpointermove={move} onpointerup={release} onpointercancel={release}>').replace('Best gap · {Math.round(near)}','Best gap · {shot?Math.round(near):"—"}'))

