from studio import *
cases=[
('Kintsugi','Ceramic tumbler','#c5cbc5','#b34a28','#343a37','<path d="M-19 -17 -4 -3 -7 3 12 18" stroke="#e7b646" stroke-width="6"/>',[[100,318,223,17,.31],[458,370,319,22,-.41]],'<path d="M93 0 255 103 238 263 324 480" stroke="#dbad45" stroke-width="23"/>'),
('Coin Lift','Token lift','#edd6aa','#a77733','#725237','<circle r="16" stroke="#fedf8c" stroke-width="4"/><rect x="-7" y="-7" width="14" height="14" fill="#f2ce83"/>',[[289,453,193,135,0]],'<circle cx="300" cy="259" r="191" fill="#743926"/><path d="M300 352V116M212 204 300 116 394 204" stroke="#ce8159" stroke-width="36"/>'),
('Ingot','Steel drops','#202947','#588aa4','#7183d0','<path d="M-22 10 10 -20M-16 18 21 -19" stroke="#ddf7fa" stroke-width="5"/>',[[171,345,362,21,.2],[515,349,235,15,-.73]],'<path d="M0 0 600 520M200 0 600 331M0 200 407 520" stroke="#434e7c" stroke-width="82"/>'),
('Hot Coal','Sparks','#211318','#ffa124','#db4320','<circle r="12" fill="#fd5121"/><ellipse rx="5" ry="9" fill="#fffcca"/>',[[136,435,227,167,0],[479,481,191,112,0]],'{#each Array(9) as _,i(i)}<path d="M{45+i*65} 510l19 -135 21 135" fill="#902d1c"/>{/each}'),
('Queue Jam','Arcade chute','#3921c7','#ff7949','#e8f451','<path d="M-13 11 7 -13M-7 -13H9V8" stroke="#161123" stroke-width="6"/>',[[289,326,330,31,.34],[351,440,291,30,-.23]],'<text x="300" y="371" font-size="349" font-weight="900" fill="#543af5" text-anchor="middle">05</text>'),
('Bell Tower','Clappers','#43392b','#e4af48','#dd7137','<path d="M-17 11Q-5 6 -9 -12H9Q6 4 17 11Z" fill="#47301c"/>',5,'<path d="M12 490V229A288 193 0 0 1 588 229V490" stroke="#b59258" stroke-width="37"/>'),
('Glow Tape','Laser plums','#120a37','#f35bda','#82fbfe','<circle r="15" fill="#3f1d8a"/><circle r="8" fill="white"/>',7,'{#each Array(11) as _,i(i)}<path d="M0 {137+i*34}H600" stroke="#432c92" stroke-width={18-i}/>{/each}'),
('Apogee','Orbit weights','#06212b','#7de5fa','#ee6f2f','<path d="M-16 0H16M0 -16V16" stroke="#213642" stroke-width="4"/>',6,'{#each Array(4) as _,i(i)}<circle cx="300" cy="108" r={99+i*100} stroke="#326672" stroke-width="3" stroke-dasharray="5 13"/>{/each}'),
('Creeper','Garden swings','#d4e0a8','#327256','#bf661a','<path d="M0 20V-18M0 9 15 -6M0 -2 -11 -14" stroke="#e7f5bf" stroke-width="4"/>',4,'{#each Array(11) as _,i(i)}<ellipse transform="rotate({i*24} 600 515)" cx="615" cy="330" rx="70" ry="135" fill="#89b167"/>{/each}'),
('Typeset','Swinging vowels','#ffc831','#f04b22','#21252f','<text y="10" text-anchor="middle" fill="white" font-size="24">{"AEIOU"[i]}</text>',5,'<path d="M0 3H600M0 515H600" stroke="#242531" stroke-width="140" stroke-dasharray="18 20"/>'),
('Abacus','Washi stone','#979b8c','#bc4223','#243431','<circle r="10" fill="#fbedd1"/>',[[140,315,64],[319,263,54],[482,331,81]],'<path d="M0 287Q329 85 600 268V600H0" fill="#efe8d6"/>'),
('Bubbler','Mercury beads','#282b4b','#7bacdf','#8471d0','<path d="M-13 -4Q-7 -19 8 -11" stroke="white" stroke-width="5"/>',[[203,293,92],[396,408,64],[484,240,39]],'<circle cx="272" cy="291" r="183" stroke="#aaa7f4" stroke-width="62"/>'),
('Suspense','Reel bearings','#34191c','#ffb34e','#c84526','<circle r="13" stroke="#2a191d" stroke-width="9" stroke-dasharray="4 10"/>',[[108,284,59],[269,384,58],[467,330,82]],'<path d="M-67 11 620 516H101Z" fill="#893d29"/>'),
('Pearl Mill','Shell beads','#f2dcc8','#fff4de','#dca375','<circle cx="6" cy="-8" r="8" fill="#fff8"/>',[[300,288,123],[87,417,49],[483,435,48]],'{#each Array(12) as _,i(i)}<path transform="rotate({i*15} 300 396)" d="M300 396 -114 297V245Z" fill="#cd8455"/>{/each}'),
('Binary','Zeroes and ones','#191929','#bcfe43','#996ef5','<text y="12" text-anchor="middle" font-size="36" fill="#191315">{i%2}</text>',[[127,380,90],[300,269,45],[473,380,90],[300,431,36]],'<path d="M0 259H600" stroke="#593495" stroke-width="492" stroke-dasharray="35 17"/>'),
('Overpass','Hanging girders','#97a198','#47403a','#8e572e','<path d="M-15 8H15M-15 -8H15M0 -7V7" stroke="#e5b671" stroke-width="6"/>',8,'<path d="M127 490V259H461V500" stroke="#575e58" stroke-width="106"/>'),
('Midnight Arc','Charm chain','#1c1131','#fc9ede','#4cd8ff','<path d="M0 -18 16 0 0 18 -16 0Z" fill="#4c2882"/>',9,'<circle cx="220" cy="278" r="172" fill="#7048d1"/><circle cx="313" cy="227" r="145" fill="#1c1131"/>'),
('Orchard','Olive garland','#e8e2c0','#15372e','#7d9535','<ellipse cx="-4" cy="-6" rx="6" ry="10" fill="#c5d683"/>',10,'<path d="M107 464Q132 212 493 149Q376 431 107 464" fill="#9ea957"/><path d="M90 471 461 179" stroke="#6e803c" stroke-width="11"/>'),
('Airlock','Pressure seal','#151e2b','#74b5e1','#e2894c','<circle r="14" stroke="#283739" stroke-width="6" stroke-dasharray="6 9"/>',7,'<rect x="87" y="136" width="427" height="307" stroke="#345067" stroke-width="52" rx="92"/><path d="M293 160V438" stroke="#476579" stroke-width="7"/>'),
('On Parade','Signal flags','#f7ce2d','#ef432f','#14368a','<path d="M-12 -12 16 0 -12 13Z" fill="white"/>',8,'<path d="M0 520 600 221V520" fill="#fff5da"/>'),
('River Sun','Tidal spring','#e5dac6','#bd452c','#233c4a','<path d="M-14 3Q-5 -9 4 2T17 -1" stroke="#eedfcc" stroke-width="4"/>',8,'<circle cx="299" cy="262" r="187" fill="#a1351d"/><path d="M0 404H600M0 345H600M0 461H600" stroke="#fcf4e8" stroke-width="25"/>'),
('Satellite','Gimbal springs','#1a1c36','#c9d5ef','#7093fa','<rect x="-11" y="-11" width="22" height="22" fill="#45588c" stroke="white" stroke-width="3"/>',9,'{#each Array(6) as _,i(i)}<ellipse transform="rotate({i*30} 300 260)" cx="300" cy="260" rx="112" ry="233" stroke="#6376a2" stroke-width="4"/>{/each}'),
('Rococo','Tassel wheel','#823c4a','#ffe68e','#ffa561','<circle r="13" stroke="#6a3627" stroke-width="7"/>',12,'{#each Array(9) as _,i(i)}<ellipse transform="rotate({i*40} 300 260)" cx="300" cy="136" rx="66" ry="116" fill="#ad5a47"/>{/each}'),
('Spark Cone','Firework rig','#23121a','#ffb847','#ff6445','<path d="M-5 19 4 0H-9L6 -18" stroke="#701811" stroke-width="6"/>',14,'{#each Array(20) as _,i(i)}<path transform="rotate({i*18} 300 260)" d="M300 260 279 -265H319Z" fill="#51252b"/>{/each}'),
('Fastener','Tension bolts','#eb5c27','#292422','#e0f621','<path d="M-9 12 11 -12" stroke="#fff" stroke-width="8"/>',6,'<rect x="113" y="63" width="371" height="394" rx="49" fill="#27212a"/><rect x="176" y="135" width="246" height="242" fill="#eb5c27"/>')]
for n,(name,sub,bg,fill1,fill2,icon,config,art) in enumerate(cases,1):
 mode=(n-1)//5
 ball=n%4!=1
 count=config if isinstance(config,int) else 15+n%7
 p=['[48+i%9*62,47+Math.floor(i/9)*64]','[ax,100+111+i*26]','[50+i%9*62,38+Math.floor(i/9)*58]','[71+i*(457/(amount-1)),178+89*Math.sin(Math.PI*i/(amount-1))]','[300+184*Math.cos(a),260+184*Math.sin(a)]'][mode]
 constraints=['','pins.push(Matter.Constraint.create({pointA:{x:ax,y:89},bodyB:body,stiffness:.87,length:128+i*25}));','','if(!i||i===amount-1)pins.push(Matter.Constraint.create({bodyB:body,pointA:{x,y:66},length:97,stiffness:.9}));','pins.push(Matter.Constraint.create({pointA:{x:300,y:260},bodyB:body,stiffness:.035,length:190, damping:.06}));'][mode]
 blocks=config if mode in [0,2] else []
 script='''  import Matter from 'matter-js';
  import {prefersReducedMotion} from 'svelte/motion';
  const engine=Matter.Engine.create();
  engine.gravity.y='''+str(0.12 if mode==4 else 0.88)+''';
  const amount='''+str(count)+''';
  const pins:Matter.Constraint[]=[];
  const pieces=Array.from({length:amount},(_,i)=>{
    '''+['','const ax=70+i*(460/(amount-1));','','','const a=i*Math.PI*2/amount;'][mode]+'''
    const [x,y]='''+p+''';
    const body=Matter.Bodies.'''+('circle(x,y,24' if ball else 'rectangle(x,y,46,46')+''',{restitution:.'''+str(47+n)+''',frictionAir:.012});
    '''+constraints+'''
    return body;
  });
  '''+('''for(let i=1;i<amount;i++)pins.push(Matter.Constraint.create({bodyA:pieces[i-1],bodyB:pieces[i],length:''' +str(round(558/(count-1)))+''',stiffness:.77}));''' if mode==3 else '')+'''
  const walls=[[300,-23,690,46],[300,543,690,46],[-23,260,46,550],[623,260,46,550]].map(([x,y,w,h])=>Matter.Bodies.rectangle(x,y,w,h,{isStatic:true}));
  '''+('''const barriers='''+json.dumps(blocks)+''';
  walls.push(...barriers.map(('''+('[x,y,w,h,angle])=>Matter.Bodies.rectangle(x,y,w,h,{angle,isStatic:true})' if mode==0 else '[x,y,r])=>Matter.Bodies.circle(x,y,r,{isStatic:true})')+'''));''' if blocks else '')+'''
  Matter.Composite.add(engine.world,[...walls,...pieces,...pins]);
  let pause=$derived(prefersReducedMotion.current);
  let strength=$state('''+str(6+n%6)+''');
  function poses(){return pieces.map(b=>({...b.position,r:b.angle*180/Math.PI}))}
  let points=$state(poses());
  function tick(){
    Matter.Engine.update(engine,1000/60);
    points=poses();
  }
  function scatter(x=300,y=260){
    pieces.forEach((body,i)=>{
      const angle=Math.atan2(body.position.y-y,body.position.x-x)+.14*Math.sin(i);
      Matter.Body.setVelocity(body,{x:strength*Math.cos(angle),y:strength*Math.sin(angle)});
      Matter.Body.setAngularVelocity(body,.13*Math.cos(i));
    });
    tick();
  }
  function run(){
    if(pause)return;
    let id=0,last=performance.now();
    function frame(now:number){
      last=Math.max(last,now-67);
      while(now-last>=1000/60){last+=1000/60;tick()}
      id=requestAnimationFrame(frame);
    }
    id=requestAnimationFrame(frame);return ()=>cancelAnimationFrame(id);
  }'''
 links=['''{#each barriers as b,i(i)}<rect x={-b[2]/2} y={-b[3]/2} width={b[2]} height={b[3]} transform="translate({b[0]} {b[1]}) rotate({b[4]*180/Math.PI})" fill="'''+fill2+'''"/>{/each}''','''<path d="M41 89H559" stroke="'''+fill1+'''" stroke-width="14"/>{#each points as p,i(i)}<path d="M{70+i*(460/(amount-1))} 89L{p.x} {p.y}" stroke="'''+fill2+'''" stroke-width="4"/>{/each}''','''{#each barriers as b,i(i)}<circle cx={b[0]} cy={b[1]} r={b[2]} fill="'''+fill2+'''" stroke="#0006" stroke-width="6"/><circle cx={b[0]} cy={b[1]} r={b[2]*.54} fill="'''+bg+'''"/>{/each}''','''<polyline points={'71,66 '+points.map(p=>p.x+','+p.y).join(' ')+' 528,66'} stroke="'''+fill2+'''" stroke-width="15"/>''','''{#each points as p,i(i)}<path d="M300 260L{p.x} {p.y}" stroke="'''+fill1+'''" stroke-width="7"/>{/each}<circle cx="300" cy="260" r="38" fill="'''+fill2+'''"/>'''][mode]
 body=gl(('circle r="24"' if ball else 'rect x="-23" y="-23" width="46" height="46" rx="4"')+' fill={i%2?"'+fill1+'":"'+fill2+'"}')
 make('labs',n,name,sub,'Play a '+sub.lower()+' Matter.js simulation, tap to scatter locally and step while paused.','Model '+['ramp contacts','pinned oscillators','circular bumpers','a compliant hanging chain','elastic spokes'][mode]+' with constrained rigid bodies. Scatter along the pointer normal and advance in 60 Hz increments.',script,
 gradient+'''<g {@attach run}><rect width="600" height="520" fill="'''+bg+'''"/>'''+art+links+'''
{#each points as p,i(i)}
 <g transform="translate({p.x} {p.y}) rotate({p.r})">'''+body+icon+'''</g>
{/each}</g>''',
 '''<label>Impulse · {strength}<input type="range" min="3" max="18" bind:value={strength}/></label>
<button class="go" onclick={()=>scatter()}>Scatter from centre</button>
<nav><button onclick={()=>pause=!pause}>{pause?'Play':'Pause'}</button>
<button onclick={()=>{pause=true;tick()}}>Step</button></nav>
<small>Tap the field for a local impulse</small>''',row+rangeCss+'figure{touch-action:manipulation;cursor:crosshair;width:min(100%,750px);justify-self:center}svg{max-height:none;border-radius:'+['3px','24% 24% 3px 3px','38px','4% 18%','50%'][n%5]+'}')
 if not sys.argv[1:] or str(n) in sys.argv[1:]:
   revise('labs',n,lambda s:s.replace('<svg viewBox=',"""<svg onpointerdown={e=>{
        const rect=e.currentTarget.getBoundingClientRect();
        scatter((e.clientX-rect.left)*600/rect.width,(e.clientY-rect.top)*520/rect.height);
      }} viewBox=""").replace('border-radius:50%','border-radius:4%'))

