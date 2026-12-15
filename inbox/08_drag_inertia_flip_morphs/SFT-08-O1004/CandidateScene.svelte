<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {prefersReducedMotion} from 'svelte/motion';
  let power=$state(65);
  let paused=$derived(prefersReducedMotion.current);
  import Matter from 'matter-js';
  const engine=Matter.Engine.create();
  const ledges=[[116,290,200,23,.48],[484,290,200,23,-.48],[300,435,60,98,0]];
  const solids=[[300,500,600,24,0],[8,255,24,510,0],[592,255,24,510,0],[300,-10,600,38,0],...ledges];
  const pieces=Array.from({length:32},(_,i)=>{
    const x=67+i%8*66,y=47+Math.floor(i/8)*63;
    const b=Matter.Bodies.circle(x,y,25);
    b.restitution=.62;
    return b;
  });
  Matter.Composite.add(engine.world,[...pieces,...solids.map(([x,y,w,h,a])=>Matter.Bodies.rectangle(x,y,w,h,{isStatic:true,angle:a}))]);
  const read=()=>pieces.map(b=>'translate('+b.position.x+' '+b.position.y+') rotate('+b.angle*57.2958+')');
  let poses=$state(read());
  function tick(){Matter.Engine.update(engine,1000/60);poses=read()}
  function kick(){pieces.forEach((b,i)=>Matter.Body.setVelocity(b,{x:power*Math.sin(i)*.091,y:(b.position.y<200?1:-1)*power*.17}))}
  function reset(){
    Matter.Engine.clear(engine);
    pieces.forEach((b,i)=>{
      Matter.Body.setPosition(b,{x:67+i%8*66,y:47+Math.floor(i/8)*63});
      Matter.Body.setAngle(b,0);
      Matter.Body.setVelocity(b,{x:0,y:0});Matter.Body.setAngularVelocity(b,0)
    });poses=read();
  }
  function run(){
    if(paused)return;
    let id=0,last=performance.now(),carry=0;
    function frame(t:number){
      carry+=Math.min(66,t-last);last=t;
      while(carry>=1000/60){tick();carry-=1000/60}
      id=requestAnimationFrame(frame);
    }
    id=requestAnimationFrame(frame);
    return ()=>cancelAnimationFrame(id);
  }
</script>

<main>
  <article>
    <header><span>Arch cascade</span><h1>Marble Gate</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Marble Gate" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g {@attach run}><rect x="16" y="13" width="568" height="482" rx="9" stroke="var(--line)" stroke-width="7"/>
{#each ledges as r,j(j)}<rect x={r[0]-r[2]/2} y={r[1]-r[3]/2} width={r[2]} height={r[3]} rx="7" transform="rotate({r[4]*57.2958} {r[0]} {r[1]})" fill="var(--ink)"/>{/each}
{#each poses as transform,i(i)}<g {transform}><circle r="25" fill={i%2?'#a35a56':'#e9ae69'}/><path d="M-16 -8Q-6 -32 12 -13M-13 17Q-7 -4 19 9" stroke="#fff8" stroke-width="6"/></g>{/each}</g>
      </svg>
    </figure>
    <aside>
<label>Impulse · {power}<input type="range" min="10" bind:value={power}/></label>
<button class="go" onclick={()=>{kick();tick()}}>Scatter ↗</button>
<nav><button onclick={()=>paused=!paused}>{paused?'Play':'Pause'}</button>
<button onclick={()=>{paused=true;tick()}}>Step</button>
<button onclick={reset}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#fcf5eb;--ink:#2d2331;--key:#593367;--on:#fbf2dd;--wash:#e1bf9f;--alt:#967650;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.5fr 1fr}header{align-self:end}aside{align-self:start}}
  header{padding-inline-start:1em;border-left:5px solid var(--key)}article{gap:18px}main{background:radial-gradient(ellipse at 0 100%,var(--tint),transparent 72%),var(--paper)}button{border-radius:30px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer} .go{font-size:1.23em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
