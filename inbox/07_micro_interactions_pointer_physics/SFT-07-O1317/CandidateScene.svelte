<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import Matter from 'matter-js';
  import {prefersReducedMotion} from 'svelte/motion';
  const engine=Matter.Engine.create();
  engine.gravity.y=0.88;
  const amount=9;
  const pins:Matter.Constraint[]=[];
  const pieces=Array.from({length:amount},(_,i)=>{
    
    const [x,y]=[71+i*(457/(amount-1)),178+89*Math.sin(Math.PI*i/(amount-1))];
    const body=Matter.Bodies.rectangle(x,y,46,46,{restitution:.64,frictionAir:.012});
    if(!i||i===amount-1)pins.push(Matter.Constraint.create({bodyB:body,pointA:{x,y:66},length:97,stiffness:.9}));
    return body;
  });
  for(let i=1;i<amount;i++)pins.push(Matter.Constraint.create({bodyA:pieces[i-1],bodyB:pieces[i],length:70,stiffness:.77}));
  const walls=[[300,-23,690,46],[300,543,690,46],[-23,260,46,550],[623,260,46,550]].map(([x,y,w,h])=>Matter.Bodies.rectangle(x,y,w,h,{isStatic:true}));
  
  Matter.Composite.add(engine.world,[...walls,...pieces,...pins]);
  let pause=$derived(prefersReducedMotion.current);
  let strength=$state(11);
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
    <header><span>Charm chain</span><h1>Midnight Arc</h1></header>
    <figure>
      <svg onpointerdown={e=>{
        const rect=e.currentTarget.getBoundingClientRect();
        scatter((e.clientX-rect.left)*600/rect.width,(e.clientY-rect.top)*520/rect.height);
      }} viewBox="0 0 600 520" role="img" aria-label="Midnight Arc" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><g {@attach run}><rect width="600" height="520" fill="#1c1131"/><circle cx="220" cy="278" r="172" fill="#7048d1"/><circle cx="313" cy="227" r="145" fill="#1c1131"/><polyline points={'71,66 '+points.map(p=>p.x+','+p.y).join(' ')+' 528,66'} stroke="#4cd8ff" stroke-width="15"/>
{#each points as p,i(i)}
 <g transform="translate({p.x} {p.y}) rotate({p.r})"><rect x="-23" y="-23" width="46" height="46" rx="4" fill={i%2?"#fc9ede":"#4cd8ff"}/><rect x="-23" y="-23" width="46" height="46" rx="4" fill="url(#glaze)"/><path d="M0 -18 16 0 0 18 -16 0Z" fill="#4c2882"/></g>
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
  main{--paper:#210f36;--ink:#fceeff;--key:#fdaaee;--on:#2c103a;--wash:#6730b3;--alt:#73ffdf;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.38fr}header{align-self:end}aside{align-self:start}}
  header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}main{background:radial-gradient(ellipse at bottom left,var(--tint),transparent 70%),var(--paper)}figure{border-block:1px solid var(--line);padding-block:6px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{touch-action:manipulation;cursor:crosshair;width:min(100%,750px);justify-self:center}svg{max-height:none;border-radius:38px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
