<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import Matter from 'matter-js';
  import {prefersReducedMotion} from 'svelte/motion';
  const engine=Matter.Engine.create();
  engine.gravity.y=0.88;
  const amount=19;
  const pins:Matter.Constraint[]=[];
  const pieces=Array.from({length:amount},(_,i)=>{
    
    const [x,y]=[48+i%9*62,47+Math.floor(i/9)*64];
    const body=Matter.Bodies.circle(x,y,24,{restitution:.51,frictionAir:.012});
    
    return body;
  });
  
  const walls=[[300,-23,690,46],[300,543,690,46],[-23,260,46,550],[623,260,46,550]].map(([x,y,w,h])=>Matter.Bodies.rectangle(x,y,w,h,{isStatic:true}));
  const barriers=[[136, 435, 227, 167, 0], [479, 481, 191, 112, 0]];
  walls.push(...barriers.map(([x,y,w,h,angle])=>Matter.Bodies.rectangle(x,y,w,h,{angle,isStatic:true})));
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
    <header><span>Sparks</span><h1>Hot Coal</h1></header>
    <figure>
      <svg onpointerdown={e=>{
        const rect=e.currentTarget.getBoundingClientRect();
        scatter((e.clientX-rect.left)*600/rect.width,(e.clientY-rect.top)*520/rect.height);
      }} viewBox="0 0 600 520" role="img" aria-label="Hot Coal" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><g {@attach run}><rect width="600" height="520" fill="#211318"/>{#each Array(9) as _,i(i)}<path d="M{45+i*65} 510l19 -135 21 135" fill="#902d1c"/>{/each}{#each barriers as b,i(i)}<rect x={-b[2]/2} y={-b[3]/2} width={b[2]} height={b[3]} transform="translate({b[0]} {b[1]}) rotate({b[4]*180/Math.PI})" fill="#db4320"/>{/each}
{#each points as p,i(i)}
 <g transform="translate({p.x} {p.y}) rotate({p.r})"><circle r="24" fill={i%2?"#ffa124":"#db4320"}/><circle r="24" fill="url(#glaze)"/><circle r="12" fill="#fd5121"/><ellipse rx="5" ry="9" fill="#fffcca"/></g>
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
  main{--paper:#211624;--ink:#f8e4da;--key:#fdbc63;--on:#2c111a;--wash:#623d75;--alt:#f46e62;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}header{text-align:center}figure{background:radial-gradient(ellipse closest-side,var(--tint) 79%,transparent 80%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{touch-action:manipulation;cursor:crosshair;width:min(100%,750px);justify-self:center}svg{max-height:none;border-radius:4%}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
