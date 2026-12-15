<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {prefersReducedMotion} from 'svelte/motion';
  let power=$state(65);
  let paused=$derived(prefersReducedMotion.current);
  function start(){return Array.from({length:7},(_,i)=>({
    x:176+i*248/6,r:195+i*19,a:.25*Math.cos(i*.37),v:0
  }))}
  let arms=$state(start());
  function kick(){arms.forEach((b,i)=>b.v=.00054*power*Math.cos(i*.33))}
  function tick(){
    for(const b of arms){
      b.v=(b.v-1.26*Math.sin(b.a)/b.r)*.996;
      b.a+=b.v;
      if(Math.abs(b.a)>.35){b.a=Math.sign(b.a)*.35;b.v*=-.78}
    }
  }
  function reset(){arms=start()}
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
    <header><span>Seed mobiles</span><h1>Root Choir</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Root Choir" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g {@attach run}><path d="M76 65H524" stroke="currentColor" stroke-width="8"/>
{#each arms as b,j(j)}<g transform="translate({b.x} 65) rotate({b.a*57.2958})"><path d="M0 0V{b.r}" stroke="currentColor" stroke-width="2"/><circle r="8" fill="var(--key)"/>
<g transform="translate(0 {b.r})"><path d="M0 -31Q-78 30 0 83Q78 30 0 -31" fill={j%2?'#6b7f32':'#a45722'}/><path d="M0 -12V54" stroke="#fbefa3" stroke-width="5"/></g></g>{/each}</g>
      </svg>
    </figure>
    <aside>
<label>Push · {power}<input type="range" min="10" bind:value={power}/></label>
<button class="go" onclick={()=>{kick();tick()}}>Swing ↗</button>
<nav><button onclick={()=>paused=!paused}>{paused?'Play':'Pause'}</button>
<button onclick={()=>{paused=true;tick()}}>Step</button>
<button onclick={reset}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#e3e4c7;--ink:#233327;--key:#235542;--on:#f8f8e1;--wash:#d5923d;--alt:#7e995d;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.45fr 1fr}header{align-self:end}aside{align-self:start}}
  aside{border:1px solid var(--line);background:var(--tint);padding:1em;border-radius:20px}header{text-align:center}button{border-radius:15px}figure{background:radial-gradient(var(--line) .6px,transparent 1px) 0 0/23px 23px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer} .go{font-size:1.23em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
