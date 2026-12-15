<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {prefersReducedMotion} from 'svelte/motion';
  let power=$state(65);
  let paused=$derived(prefersReducedMotion.current);
  function make(){return Array.from({length:20},(_,i)=>({x:107+96*(i%5),y:86+116*Math.floor(i/5),vx:5*Math.sin(i),vy:4*Math.cos(i),r:25+i%5*4}))}
  let pile=$state(make());
  let t=0;
  function reset(){t=0;pile=make()}
  function kick(){pile.forEach((b,i)=>{b.vx=power*.12*Math.sin(i);b.vy=power*.12*Math.cos(i)})}
  function tick(){
    t++;
    pile.forEach((b,i)=>{
      let x=b.vx*.996,y=b.vy*.996;
      y+=.14;
      b.x+=x;b.y+=y;
      b.vx=x;b.vy=y;
      for(const a of pile.slice(0,i)){
        const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.1,o=a.r+b.r-d;
        if(o<=0)continue;
        const u=dx/d,v=dy/d;
        const impulse=Math.min(0,(b.vx-a.vx)*u+(b.vy-a.vy)*v)*.96;
        b.x+=u*o/2;a.x-=u*o/2;b.y+=v*o/2;a.y-=v*o/2;
        b.vx-=impulse*u;b.vy-=impulse*v;a.vx+=impulse*u;a.vy+=impulse*v;
      }
      const m=14+b.r;
      if(b.x<m||b.x>600-m){b.vx*=-.9;b.x=Math.max(m,Math.min(600-m,b.x))}
      if(b.y<m||b.y>520-m){b.vy*=-.9;b.y=Math.max(m,Math.min(520-m,b.y))}
    })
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
    <header><span>Repelling pigments</span><h1>Inkwell</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Inkwell" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g {@attach run}><rect x="12" y="12" width="576" height="496" rx="19" stroke="currentColor" stroke-width="3"/>
{#each pile as {x,y,r},i(i)}<g transform="translate({x} {y})"><circle {r} fill={i%2?'#e46357':'#6c3d87'}/><path d="M{-r*.6} 0Q{-r*.57} {-r*.54} 0 {-r*.64}" stroke="#fff8" stroke-width="5"/></g>{/each}</g>
      </svg>
    </figure>
    <aside>
<label>Energy · {power}<input type="range" min="10" bind:value={power}/></label>
<button class="go" onclick={()=>{kick();tick()}}>Scatter ↗</button>
<nav><button onclick={()=>paused=!paused}>{paused?'Play':'Pause'}</button>
<button onclick={()=>{paused=true;tick()}}>Step</button>
<button onclick={reset}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#211624;--ink:#f8e4da;--key:#fdbc63;--on:#2c111a;--wash:#623d75;--alt:#f46e62;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:repeating-linear-gradient(120deg,var(--paper) 0 24px,var(--tint) 24px 25px)}article{background:var(--paper);border:1px solid;padding:clamp(9px,2vw,25px)}button{box-shadow:2px 2px var(--ink)}h1{text-transform:uppercase}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer} .go{font-size:1.23em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
