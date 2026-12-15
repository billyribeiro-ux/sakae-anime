<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {prefersReducedMotion} from 'svelte/motion';
  let power=$state(65);
  let paused=$derived(prefersReducedMotion.current);
  function start(){return Array.from({length:15},(_,i)=>({
    x:300,r:235+74*Math.sin(i*.78),a:.44*Math.cos(i*.37),v:0
  }))}
  let arms=$state(start());
  function kick(){arms.forEach((b,i)=>b.v=.00054*power*Math.cos(i*.33))}
  function tick(){
    for(const b of arms){
      b.v=(b.v-1.26*Math.sin(b.a)/b.r)*.996;
      b.a+=b.v;
      if(Math.abs(b.a)>.85){b.a=Math.sign(b.a)*.85;b.v*=-.78}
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
    <header><span>Phase fan</span><h1>Echo Fan</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Echo Fan" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g {@attach run}><path d="M76 65H524" stroke="currentColor" stroke-width="8"/>
{#each arms as b,j(j)}<g transform="translate({b.x} 65) rotate({b.a*57.2958})"><path d="M0 0V{b.r}" stroke="currentColor" stroke-width="2"/><circle r="8" fill="var(--key)"/>
<g transform="translate(0 {b.r})"><ellipse rx="20" ry="54" fill="none" stroke="var(--key)" stroke-width="4"/></g></g>{/each}</g>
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
  main{--paper:#1a121f;--ink:#fdeaff;--key:#fab5eb;--on:#301528;--wash:#4d344f;--alt:#8a9ef5;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
