<script lang="ts">
  import '@fontsource-variable/inter';
  import Matter from 'matter-js';
  import {prefersReducedMotion} from 'svelte/motion';
  const engine=Matter.Engine.create();
  engine.gravity.y=0.88;
  const amount=5;
  const pins:Matter.Constraint[]=[];
  const pieces=Array.from({length:amount},(_,i)=>{
    const ax=70+i*(460/(amount-1));
    const [x,y]=[ax,100+111+i*26];
    const body=Matter.Bodies.circle(x,y,24,{restitution:.57,frictionAir:.012});
    pins.push(Matter.Constraint.create({pointA:{x:ax,y:89},bodyB:body,stiffness:.87,length:128+i*25}));
    return body;
  });
  
  const walls=[[300,-23,690,46],[300,543,690,46],[-23,260,46,550],[623,260,46,550]].map(([x,y,w,h])=>Matter.Bodies.rectangle(x,y,w,h,{isStatic:true}));
  
  Matter.Composite.add(engine.world,[...walls,...pieces,...pins]);
  let pause=$derived(prefersReducedMotion.current);
  let strength=$state(10);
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
  }
</script>

<main>
  <article>
    <header><span>Swinging vowels</span><h1>Typeset</h1></header>
    <figure>
      <svg onpointerdown={e=>{
        const rect=e.currentTarget.getBoundingClientRect();
        scatter((e.clientX-rect.left)*600/rect.width,(e.clientY-rect.top)*520/rect.height);
      }} viewBox="0 0 600 520" role="img" aria-label="Typeset" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><g {@attach run}><rect width="600" height="520" fill="#ffc831"/><path d="M0 3H600M0 515H600" stroke="#242531" stroke-width="140" stroke-dasharray="18 20"/><path d="M41 89H559" stroke="#f04b22" stroke-width="14"/>{#each points as p,i(i)}<path d="M{70+i*(460/(amount-1))} 89L{p.x} {p.y}" stroke="#21252f" stroke-width="4"/>{/each}
{#each points as p,i(i)}
 <g transform="translate({p.x} {p.y}) rotate({p.r})"><circle r="24" fill={i%2?"#f04b22":"#21252f"}/><circle r="24" fill="url(#glaze)"/><text y="10" text-anchor="middle" fill="white" font-size="24">{"AEIOU"[i]}</text></g>
{/each}</g>
      </svg>
    </figure>
    <aside>
<label>Impulse · {strength}<input type="range" min="3" max="18" bind:value={strength}/></label>
<button class="go" onclick={()=>scatter()}>Scatter from centre</button>
<nav><button onclick={()=>pause=!pause}>{pause?'Play':'Pause'}</button>
<button onclick={()=>{pause=true;tick()}}>Step</button></nav>
<small>Tap the field for a local impulse</small>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f9cf32;--ink:#152126;--key:#172323;--on:#f9df52;--wash:#fa852a;--alt:#1160c4;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.47fr 1fr}header{align-self:end}aside{align-self:start}}
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}main{background:linear-gradient(-35deg,var(--paper) 63%,var(--tint) 63%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{touch-action:manipulation;cursor:crosshair;width:min(100%,750px);justify-self:center}svg{max-height:none;border-radius:3px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
