from studio import *
items=[
('Suminaga','Ink rings','e4decb 30423b a33524 7e8e65','{#each Array(5) as _,j(j)}<ellipse rx={15+j*8} ry={11+8*j} stroke={tone} stroke-width={j%2?3:6}/>{/each}','<path d="M0 413Q214 247 660 437V514H0" fill="#cbb485"/>'),
('Cameo','Shell impressions','f6e1c4 7b493b a06e29 c45b43','{#each Array(9) as _,j(j)}<path transform="rotate({j*15-60} 0 37)" d="M0 37V-36" stroke={tone} stroke-width="12"/>{/each}<path d="M0 41V-25" stroke="#ffe3b6" stroke-width="4"/>','<ellipse cx="292" cy="261" rx="266" ry="212" fill="#f9ebd8"/>'),
('Core Glow','Light painting','1b101c fe6a36 ffb652 a83d46','<circle r="49" fill={tone} opacity=".27"/><circle r="28" fill={tone}/><circle r="12" fill="#fff6d7"/>','{#each Array(24) as _,j(j)}<circle cx={46+j*117%497} cy={71+j*67%328} r="7" fill="#dd506d" opacity=".53"/>{/each}'),
('Foil Stamp','Metallic proof','273149 7098ce e3faff 9f8be6','<path d="M-47 0 0 -47 47 0 0 47Z" fill={tone}/><path d="M-47 0 0 -47V47" fill="#fff9"/><path d="M0 47 47 0H0" fill="#24266d88"/>','<rect x="41" y="41" width="518" height="438" rx="71" stroke="#465578" stroke-width="23"/>'),
('Type Jump','Overprint','ffdb28 f6271d 131212 342ed6','<text text-anchor="middle" font-size="102" font-weight="900" font-family="system-ui" fill={tone} y="39">{["X","Y","Z"][i%3]}</text>','<path d="M30 63H570M30 452H570" stroke="#272334" stroke-width="9" stroke-dasharray="5 21"/>'),
('Frets','Brass fretwork','3f3834 92704b f3ce72 da8858','<path d="M-51 43V-46H38V21H-19V-21H12V-6" stroke={tone} stroke-width="12"/>','<path d="M300 0V520M0 260H600" stroke="#64523e" stroke-width="5"/>'),
('Solar Quilt','Sunprint','0d2a38 f9a654 6fecdc 4c97e4','{#each Array(9) as _,j(j)}<path transform="rotate({j*40})" d="M0 46V24" stroke={tone} stroke-width="11"/>{/each}<circle r="12" fill={tone}/>','<circle cx="300" cy="260" r="221" stroke="#557b97" stroke-width="3" stroke-dasharray="12 6"/>'),
('Fern Cut','Garden linocut','f4ebce 397538 0b4a41 cd672e','<path d="M-4 45V-47M-4 7Q-55 11 -37 -29Q-7 -25 -4 7M-4 -7Q-4 -50 33 -46Q46 -3 -4 -7" fill={tone} stroke={tone} stroke-width="6"/>','<path d="M16 36H583V482H16Z" stroke="#253e2e" stroke-width="8"/>'),
('Midnight Tile','Enamel','2a1039 8946e9 f055a5 5cf3e2','<rect x="-34" y="-34" width="68" height="68" fill={tone} rx="19"/><circle r="19" fill="#281339"/><circle r="9" fill={tone}/>','<circle cx="300" cy="260" r="229" fill="#341f6a"/>'),
('Petal Press','Blossom study','d9d4be 9e3826 ed653f 474536','<path d="M0 -49C-80 27 -9 47 0 47C10 44 79 38 0 -49Z" fill={tone}/><path d="M0 -25V33" stroke="#ffc882" stroke-width="4"/>','<circle cx="300" cy="261" r="108" fill="#f3ebd5"/>'),
('Type Blocks','Compositor','f9f4e4 f1462c 1033be 162328','<rect x="-40" y="-40" width="80" height="80" fill={tone}/><text text-anchor="middle" y="28" fill="white" font-size="78" font-weight="900">{"BLOCK"[i%5]}</text>','<path d="M0 259H600" stroke="#e6dcc6" stroke-width="507" stroke-dasharray="1 96"/>'),
('Slipware','Clay tiles','b0785c 5a2d27 f8ecd2 2c5555','<rect x="-45" y="-45" width="90" height="90" rx="12" fill={tone}/><path d="M-44 42Q-46 -44 43 -44M-41 -40 43 44" stroke="#efbf89" stroke-width="9"/>','<path d="M50 26H550V492H50Z" stroke="#54291e" stroke-width="5"/>'),
('Facet Lab','Ice tray','141e34 6cace5 bfe4ed 8879de','<path d="M-41 41V-21L41 -41V36Z" fill={tone}/><path d="M-41 41 41 -41V36Z" fill="#17163488"/><path d="M-41 22 41 -41 -41 -21Z" fill="#fff8"/>','<path d="M0 0H600V520Z" fill="#3e4369"/>'),
('Supper Club','Porcelain pattern','21111a edb74e 9d3624 fcdec5','<circle r="39" fill={tone}/><path d="M-23 12Q-3 44 22 12M-14 -11h1M14 -11h1" stroke="#281117" stroke-width="8"/>','<rect x="40" y="42" width="519" height="420" fill="#481e2d" rx="52"/>'),
('Bau Loom','Card weaving','2e22bf fef551 f84d25 17181a','<path d="M-41 -41H41V41H-41Z" fill={tone}/><path d="M-38 39 37 -38" stroke="#fffae1" stroke-width="18"/>','<path d="M0 69H600M0 444H600" stroke="#0e0b6c" stroke-width="135"/>'),
('Copper Line','Wire forming','35302d e08045 e5bd72 997761','<circle r="26" fill="#281d18" stroke={tone} stroke-width="12"/><path d="M-13 12 14 -13" stroke={tone} stroke-width="7"/>','<path d="M23 490H577V26H23Z" stroke="#a7885b" stroke-width="4" stroke-dasharray="1 13"/>'),
('Thread Light','Fiber optics','201338 fd66bc 846af8 70f5f6','<circle r="39" fill={tone} opacity=".22"/><circle r="15" fill={tone}/><circle r="7" fill="white"/>','{#each Array(8) as _,j(j)}<ellipse cx="307" cy="280" rx={72+j*30} ry={61+j*23} stroke="#4a2872" stroke-width="3"/>{/each}'),
('Ice Lace','Snow embroidery','102c40 6f9dd1 7ef6ff e9faff','{#each Array(6) as _,j(j)}<path transform="rotate({j*60})" d="M0 0V-45M-13 -34 0 -19 14 -34" stroke={tone} stroke-width="5"/>{/each}','<path d="M0 0 600 520M0 520 600 0" stroke="#194960" stroke-width="95"/>'),
('Trellis Cut','Vine drawing','f2ebbc b4b347 18544a db5c38','<ellipse cx="-23" cy="-14" rx="25" ry="15" transform="rotate(27)" fill={tone}/><ellipse cx="25" cy="-8" rx="25" ry="15" transform="rotate(-27)" fill={tone}/><circle r="8" fill="#ab4328"/>','<path d="M0 116H600M0 395H600" stroke="#d9d08e" stroke-width="100"/>'),
('Color Build','Puzzle maker','fde02c 174ab6 161623 ff4a27','<path d="M-31 -31H31V31H-31Z" fill={tone}/><circle r="11" fill="#ffda2a"/>','<rect x="84" y="91" width="432" height="339" fill="#fcf9e4"/>'),
('Cloud Wash','Watercolor','f2eddf 916956 50858a 722c25','<ellipse rx="69" ry="43" fill={tone} opacity=".34"/><circle cx="35" cy="26" r="18" fill={tone} opacity=".35"/>','<path d="M-51 358Q224 -32 611 303" stroke="#cfbdaa" stroke-width="99" opacity=".42"/>'),
('Flame Brush','Glass lamp','1a182d b3d4f3 7e68c4 5a9db8','<path d="M-64 0Q0 -83 63 14Q-5 46 -64 0" fill={tone}/><path d="M-31 -9Q0 -31 28 -16" stroke="#fff7" stroke-width="9"/>','<circle cx="298" cy="254" r="211" stroke="#8881ac" stroke-width="6"/>'),
('Tea Garden','Ink wash','ecdac1 754132 262b23 4a774c','<path d="M-54 0Q11 -58 57 0Q10 19 -54 0" fill={tone}/><path d="M-74 3 21 -3" stroke={tone} stroke-width="5"/>','<rect x="235" width="139" height="520" fill="#ded0b9"/>'),
('Soft Focus','Stage bokeh','25121b ea5025 e79137 f7d9b2','<circle r="51" fill={tone} opacity=".44"/><circle r="49" stroke={tone} stroke-width="5"/>','<path d="M0 56 600 264 0 407" fill="#5c2627"/>'),
('Blast Cap','Staccato','f24428 161728 ffed38 4312b6','{#each Array(10) as _,j(j)}<path transform="rotate({36*j})" d="M0 -58 18 15 -21 9Z" fill={tone}/>{/each}<circle r="18" fill="#fffbe2"/>','<path d="M0 0H600L0 511Z" fill="#f86d34"/>')]
for n,(name,sub,palette,art,bg) in enumerate(items,1):
 mode=(n-1)//5
 count=[7,5,15,8,11][mode]
 rng=random.Random(n*183)
 colors=['#'+i for i in palette.split()]
 seed=[]
 for j in range(count):
    a=j*.71
    x,y=[(106+65*j,261+126*math.cos(a+1)),(274+117*math.cos(j*.43),98+31*j),(110+95*(j%5),154+106*(j//5)),(68+j*66,245+158*math.cos(j*n*.7)),(74+j*44,232+121*math.sin(j*1.4))][mode]
    seed.append(dict(x=round(x),y=round(y),turn=0 if mode==2 else rng.randrange(-75,75),tone=rng.randrange(0,3),scale=1 if mode==2 else round(rng.uniform(.68,1.27),2)))
 script='''  const palette='''+json.dumps(colors[1:])+''';
  const seed='''+json.dumps(seed,separators=(',',':'))+''';
  let stamps=$state([...seed]);
  let toneIndex=$state(1);
  let size=$state(82);
  let pressed=-1;
  let start=0;
  let previous=$state([seed.length]);
  function undo(){
    const boundary=previous.at(-1);
    if(boundary===undefined)return;
    stamps=stamps.slice(0,boundary);
    previous=previous.slice(0,-1)
  }
  function dab(x:number,y:number){
    const last=stamps.at(-1);
    const dx=x-(last?.x??0),dy=y-(last?.y??0);
    stamps.push({x,y,turn:'''+['Math.atan2(dy,dx)*180/Math.PI','Math.atan2(y-260,x-300)*180/Math.PI','Math.round(Math.atan2(dy,dx)*2/Math.PI)*90','Math.atan2(dy,dx)*180/Math.PI','Math.atan2(dy,dx)*180/Math.PI'][mode]+''',tone:toneIndex,scale:size/82});
  }
  function mark(e:PointerEvent){
    if(e.pointerId!==pressed||stamps.length>=96)return;
    const b=(e.currentTarget as SVGSVGElement).getBoundingClientRect();
    let x=(e.clientX-b.x)*600/b.width,y=(e.clientY-b.y)*520/b.height;
    if(x<0||x>600||y<0||y>520)return;
    '''+('x=110+95*Math.round((x-110)/95);y=154+106*Math.round((y-154)/106);' if mode==2 else '')+'''
    const last=stamps.at(-1);
    if(stamps.length>start&&last&&Math.hypot(x-last.x,y-last.y)<'''+str([52,71,35,63,21][mode])+''')return;
    dab(x,y);
  }
  function begin(e:PointerEvent){
    if(pressed!==-1)return;
    e.preventDefault();
    (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
    pressed=e.pointerId;
    start=stamps.length;
    mark(e);
  }
  function finish(e:PointerEvent){
    if(e.pointerId!==pressed)return;
    pressed=-1;
    if(stamps.length>start)previous.push(start);
  }'''
 if mode==1: script=script.replace('    const last=stamps.at(-1);\n    const dx=x-(last?.x??0),dy=y-(last?.y??0);','')
 if mode in (1,2): art=art.replace('{i%3}','{i%3}')
 up='''<g transform="translate({dot.x} {dot.y}) rotate({dot.turn}) scale({dot.scale})">'''+art+'''</g>'''
 if mode==1:up='{#each [0,60,120,180,240,300] as angle(angle)}<g transform="rotate({angle} 300 260)">'+up+'</g>{/each}'
 if mode==3:up='''{#if i>0}<path d="M{stamps[i-1].x} {stamps[i-1].y}L{dot.x} {dot.y}" stroke={tone} stroke-width="9"/>{/if}'''+up
 label=['Press and drag to print','Drag for sixfold symmetry','Drag to snap onto the grid','Draw to connect the points','Paint a trail'][mode]
 make('craft',n,name,sub,label+' with an interactive '+sub.lower()+' brush. Change brush scale and pigment, undo one gesture or restore.','Map input to a 600 by 520 drawing. Sample at a minimum spatial interval and stamp at the local stroke angle. Limit to 96 anchor points.',script,
 '<rect width="600" height="520" fill="'+colors[0]+'"/>'+bg+'''
{#each stamps as dot,i(i)}
 {const tone=$derived(palette[dot.tone])}
 '''+up+'''
{/each}''',
 '''<span>'''+label+'''</span>
<div>{#each palette as shade,j(j)}
<button aria-pressed={toneIndex===j} aria-label={'Pigment '+(j+1)} onclick={()=>toneIndex=j}><i style:background={shade}></i></button>
{/each}</div>
<label>Size {Math.round(size*100/82)}%<input type="range" min="27" max="136" bind:value={size}/></label>
<button class="go" disabled={stamps.length>=96} onclick={()=>{previous.push(stamps.length);dab(300,260)}}>Stamp centre · {stamps.length}/96</button>
<nav><button disabled={!previous.length} onclick={undo}>Undo</button><button onclick={()=>{stamps=[];previous=[]}}>Clear</button><button onclick={()=>{stamps=[...seed];previous=[]}}>Restore</button></nav>''',
 row+rangeCss+'figure{width:min(100%,742px);justify-self:center}svg{touch-action:none;cursor:crosshair;max-height:none;user-select:none}i{display:block;width:27px;height:27px;border-radius:50%;border:1px solid var(--line)}div{display:flex;gap:9px}div button{display:grid;place-items:center;min-width:63px}nav button{padding:.4em;font-size:.94em}')
 if not sys.argv[1:] or str(n) in sys.argv[1:]:
    revise('craft',n,lambda s:s.replace('<svg viewBox=', '<svg onpointerdown={begin} onpointermove={mark} onpointerup={finish} onpointercancel={finish} viewBox='))

