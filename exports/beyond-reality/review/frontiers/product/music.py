from studio import *
designs=[
 ('Night Bell','Brass bowls','translate({99+i*134} {100+62*i})','<path d="M-65 -29H65Q59 71 0 71T-65 -29"/><ellipse cy="-28" rx="65" ry="16" fill="#421319" stroke="#ddac52" stroke-width="7"/>'),
 ('Switch Six','Marimba','translate({91+i*137} 260)','<rect x="-61" y={-203+i*29} width="122" height={406-i*58} rx="16"/>{#each [-1,1] as q(q)}<circle cy={q*(161-29*i)} r="9" fill="#291910"/>{/each}'),
 ('Grotto','Stone drums','translate({181+i%2*235} {135+251*Math.floor(i/2)})','<ellipse cy="34" rx="108" ry="77"/><ellipse rx="104" ry="77" stroke="#604630" stroke-width="8" fill="#efd092"/><circle r="36"/>'),
 ('Voltage','Saw synth','translate(300 260) rotate({90*i}) translate(0 -126)','<path d="M-83 44 -28 -99 13 -22 76 -79 74 44Z" stroke="currentColor" stroke-width="4"/>'),
 ('Split Ray','Glass harp','translate({103+133*i} 300)','<path d="M0 -259V181" stroke="currentColor" stroke-width="3"/><path d="M-52 105V{-169+i*42}Q0 {-222+i*42} 52 {-169+i*42}V105Z" opacity=".76"/><path d="M-21 57V{-144+i*42}" stroke="white" stroke-width="6"/>'),
 ('Plenum','Pipe organ','translate({101+132*i} 428)','<path d="M-57 0H57V{-321+47*i}H-57Z"/><ellipse cy={-321+47*i} rx="57" ry="30" fill="#1b1213" stroke="#efb875" stroke-width="8"/><path d="M-33 -22V{-292+47*i}" stroke="#fff8" stroke-width="13"/>'),
 ('Tori','Wood chimes','translate({99+i*135} {100+43*i}) rotate({i%2?8:-8})','<path d="M0 -193V200" stroke="currentColor" stroke-width="3"/><path d="M-53 0Q0 -134 53 0Z"/><rect x="-24" y="61" width="48" height="164"/>'),
 ('Sea Reed','Wind garden','translate(300 445) rotate({-46+i*30})','<path d="M0 0Q-37 -135 0 -294" stroke="#71974e" stroke-width="13" fill="none"/><ellipse cy="-269" rx="46" ry="81"/>'),
 ('Tracks','Radar synth','translate(300 260) rotate({90*i})','<path d="M13 -13V-230A230 230 0 0 1 230 -13Z"/><path d="M40 -120A100 100 0 0 1 120 -40" stroke="var(--ink)" stroke-width="8" fill="none" stroke-dasharray="1 13"/>'),
 ('Moth','Quartz wings','translate(300 257) rotate({i*90+45})','<ellipse cy="-147" rx="82" ry="134"/><ellipse cy="-199" rx="49" ry="61" fill="#fff6"/><circle cy="-212" r="26" fill="#432853"/>'),
 ('Reel Tone','Tape loop','translate({108+i*126} {i%2?387:139})','<circle r="103"/><circle r="73" fill="#20161b"/>{#each [0,120,240] as a(a)}<ellipse cy="-41" transform="rotate({a})" rx="22" ry="31"/>{/each}'),
 ('Signal Flags','Semaphore','translate({80+i*125} 432)','<path d="M0 0V-381" stroke="currentColor" stroke-width="9"/><path d="M0 {-371+43*i}l124 72 -124 69Z"/>'),
 ('Petit Gong','Gong rack','translate({97+i*135} {110+i*81})','<circle r="72" stroke="#542c1a" stroke-width="6"/><circle r="52" stroke="#ffd987" stroke-width="5"/><circle r="23" fill="#583723"/>'),
 ('Heatwave','Synth pads','translate({151+i%2*289} {138+244*Math.floor(i/2)})','<rect x="-135" y="-112" width="270" height="224" rx="37"/><text text-anchor="middle" y="44" font-size="133" font-weight="900" fill="#fff">{i+1}</text>'),
 ('Binary','Dial bank','translate({155+i%2*280} {139+239*Math.floor(i/2)})','<circle r="105" stroke="currentColor" stroke-width="3"/>{#each Array(17) as _,j(j)}<path d="M0 -101v14" transform="rotate({j*20})" stroke="#fff" stroke-width="4"/>{/each}<path d="M0 0V-79" transform="rotate({i*88-35})" stroke="#24243d" stroke-width="14"/>'),
 ('Sway','Swing metronomes','translate({106+i*126} 77)','<path d="M0 0V{138+i*58}" stroke="currentColor" stroke-width="6"/><circle cy={138+i*58} r="63"/><circle r="14"/>'),
 ('Cedar','Plucked bamboo','translate(295 260) rotate({i*14-21})','<rect x="-20" y="-238" width="40" height="476" rx="16"/><path d="M-19 -160H19M-19 160H19" stroke="currentColor" stroke-width="9"/>'),
 ('Bubble Bay','Singing water','translate({102+128*i} {i%2?333:177})','<circle r={72+i*13} stroke="currentColor" stroke-width="2"/><ellipse cx="-27" cy="-26" rx="32" ry="19" fill="#fff8" transform="rotate(-29)"/>'),
 ('Carrier','Phase rings','translate(300 261)','<circle r={61+56*i} fill="none" stroke={i===active?lit:tones[i]} stroke-width="43" stroke-dasharray={i%2?"9 3":"43 5"}/>'),
 ('Aether','Plasma strings','translate(300 260) rotate({i*35})','<ellipse rx="244" ry="47" fill="none" stroke={i===active?lit:tones[i]} stroke-width="18"/><circle cx="222" r="24"/>'),
 ('Wurl','Pipes','translate({98+134*i} 261)','<rect x="-53" y="-222" width="106" height="444" rx="35"/>{#each Array(i+2) as _,j(j)}<circle cy={-164+j*69} r="24" fill="#140e1d"/>{/each}'),
 ('Bounce','Elastic cane','translate(43 {94+112*i})','<path d="M0 0Q99 {-107+i*46} 222 0T508 0" fill="none" stroke={i===active?lit:tones[i]} stroke-width="19"/><circle cx="222" r="39"/>'),
 ('Velum','Concertina','translate({99+i*132} {287-17*i})','<path d="M-62 -177 0 -213 62 -173V156L0 191 -62 159Z"/><path d="M0 -211 62 -173V156L0 191Z" fill="#34141c77"/>'),
 ('Boom','Floor bass','translate(300 263) rotate({90*i}) translate(0 -146)','<rect x="-81" y="-94" width="162" height="189" rx="12"/><circle r="74" fill="#131522"/><circle r="41"/><circle r="25" fill="#26272c"/>'),
 ('Snow Bell','Crystal choir','translate({97+133*i} {i%2?328:184})','<path d="M-86 0 0 -128 86 0 0 128Z"/><path d="M0 -128 86 0 0 128Z" fill="#fff7"/>')]
for n,(name,sub,location,part) in enumerate(designs,1):
 a=n%2==0
 mode=(n-1)//5
 control,init,lo,hi,unit,formula=[
 ('Register',0,-12,12,' st','2**(setting/12)'),('Decay',55,20,90,' cs','1'),('Tuning',440,360,500,' Hz','setting/440'),('Attack',9,1,25,' cs','1'),('Detune',0,-50,50,' cents','2**(setting/1200)')][mode]
 colors=random.Random(n*13).sample(['#dba645','#ed604e','#1a9586','#606aca','#a6548b','#ec8552','#73b184','#4084b6'],4)
 skin='''<g transform="'''+location+'''"><g class="voice" fill={i===active?lit:tones[i]}>'''+part+'''</g></g>'''
 make('instruments',n,name,sub,'Create a four-key '+sub.lower()+' instrument with audible synthesized notes, '+control.lower()+' and gesture-driven '+('Anime.js' if a else 'Motion')+' animation.','Tie the attack and exponential release of a Web Audio oscillator to a single mallet action. Replace any previous animation and close the context on destroy.',
 '''  import {animate} from '''+("'animejs';" if a else "'motion';")+'''
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const tones='''+json.dumps(colors)+''';
  const lit='''+repr('#fff0ad' if n%3 else '#fa2a6b')+''';
  let active=$state(-1);
  let setting=$state('''+str(init)+''');
  let audio:AudioContext|undefined;
  let cancel:(()=>void)|undefined;
  function play(i:number,key:HTMLButtonElement){
    active=i;
    const ctx=audio??=new AudioContext();
    void ctx.resume();
    const tone=ctx.createOscillator(), gain=ctx.createGain(), t=ctx.currentTime;
    tone.type='''+repr(['sine','triangle','sine','triangle','sine'][mode])+''';
    tone.frequency.value='''+str(round(120+n*8.6))+'''*2**([0,''' + str(2+n%4)+''',7,12][i]/12)*'''+formula+''';
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.085,t+'''+('setting/100' if mode==3 else '.014')+''');
    gain.gain.exponentialRampToValueAtTime(.0001,t+'''+('setting/100' if mode==1 else '.63')+''');
    tone.connect(gain).connect(ctx.destination);
    tone.start(t);tone.stop(t+.98);
    cancel?.();
    const node=key.closest('article')?.querySelectorAll<SVGGElement>('.voice')[i];
    if(!node||prefersReducedMotion.current)return;
    '''+('''const beat=animate(node,{scale:[.66,1],duration:570,ease:'outBack'});
    cancel=()=>beat.revert();''' if a else '''const beat=animate(node,{scale:[.69,1.08,1]},{duration:.49});
    cancel=()=>beat.cancel();''')+'''
  }
  onDestroy(()=>{cancel?.();void audio?.close()});''',
 '''{#each tones as _,i(i)}'''+skin+'''{/each}''',
 '''<span>{active===-1?'Play a note':'Tone 0'+(active+1)}</span>
<div>{#each tones as color,i(i)}
<button style:--stripe={color} aria-pressed={active===i} onclick={e=>play(i,e.currentTarget)}>0{i+1}</button>
{/each}</div>
<label>'''+control+'''　{setting}'''+unit+'''<input type="range" min="'''+str(lo)+'''" max="'''+str(hi)+'''" bind:value={setting}/></label>''',
 rangeCss+'''div{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}div button{border-bottom:9px solid var(--stripe);font:600 clamp(15px,2vw,26px) monospace;min-height:83px}.voice{transform-box:fill-box;transform-origin:center}''')

