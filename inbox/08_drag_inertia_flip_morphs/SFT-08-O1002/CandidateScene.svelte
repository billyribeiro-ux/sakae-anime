<script lang="ts">
  import '@fontsource-variable/inter';
  import {prefersReducedMotion} from 'svelte/motion';
  let power=$state(65);
  let paused=$derived(prefersReducedMotion.current);
  import Matter from 'matter-js';
  const engine=Matter.Engine.create();
  const ledges=[[302,422,207,124,0]];
  const solids=[[300,500,600,24,0],[8,255,24,510,0],[592,255,24,510,0],[300,-10,600,38,0],...ledges];
  const pieces=Array.from({length:25},(_,i)=>{
    const x=67+i%8*66,y=47+Math.floor(i/8)*63;
    const b=Matter.Bodies.rectangle(x,y,57,52);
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
    <header><span>Building blocks</span><h1>Toy City</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Toy City" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g {@attach run}><rect x="16" y="13" width="568" height="482" rx="9" stroke="var(--line)" stroke-width="7"/>
{#each ledges as r,j(j)}<rect x={r[0]-r[2]/2} y={r[1]-r[3]/2} width={r[2]} height={r[3]} rx="7" transform="rotate({r[4]*57.2958} {r[0]} {r[1]})" fill="var(--ink)"/>{/each}
<path d="M219 449H388" stroke="var(--paper)" stroke-width="29" stroke-dasharray="10 39"/>{#each poses as transform,i(i)}<g {transform}><rect x="-28" y="-26" width="56" height="52" fill={['var(--key)','var(--alt)','var(--wash)'][i%3]} rx="5"/><text y="12" font-size="33" fill="white" text-anchor="middle">{String.fromCharCode(65+i)}</text></g>{/each}</g>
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
  main{--paper:#f6f3ea;--ink:#171a21;--key:#c6361c;--on:#fff6e6;--wash:#f9cc4c;--alt:#224fa6;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.5fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;flex-direction:row-reverse;border-block:2px solid;padding-block:.55em}aside{align-self:center}button{border-radius:2em}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer} .go{font-size:1.23em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
