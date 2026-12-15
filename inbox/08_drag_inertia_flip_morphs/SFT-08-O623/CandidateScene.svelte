<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {Tween,prefersReducedMotion} from 'svelte/motion';
  import {cubicInOut} from 'svelte/easing';
  const phase=new Tween(0.8400000000000001,{duration:860,easing:cubicInOut});
  let t=$derived(phase.current);
  function go(v:number,manual=false){
   void phase.set(v,manual||prefersReducedMotion.current?{duration:0}:{});
  }
</script>

<main>
<article>
<header><small>Sanctuary　/　23</small><h1>Fern curl</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Fern curl">
<path d="M0 465Q300 410 600 465" stroke-width="25" stroke="var(--wash)"/><path d="M300 463V{340-t*167}q100 -126 160 0q-32 84 -100 17" stroke-width="26" stroke="var(--key)"/>{#each Array(11) as _,i (i)}
<ellipse transform="translate(300 {439-i*(9+t*16)}) rotate({i%2?56:-56})" cy={-29-t*47} rx={8+t*19} ry={34+t*53} fill="var(--wash)" stroke-width="4"/>
{/each}
</svg>
<figcaption>An unfurling fiddlehead</figcaption>
</figure>
<section>

<label>Growth　{Math.round(t*100)}%<input type="range" min="0" max="100" value={t*100} oninput={e=>go(+e.currentTarget.value/100,true)}/></label>
<nav>{#each ['Early','Middle','Late'] as label,i (label)}
<button aria-pressed={phase.target===i/2} onclick={()=>go(i/2)}>{label}</button>
{/each}</nav>
</section>
</article>
</main>

<style>
  main {
    --paper:#061a21; --ink:#f8eed2; --key:#f48a52; --on:#190e0e; --wash:#233e4b; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "f" "c";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
  article>*{min-width:0}
  header{grid-area:h}
  small{font:650 clamp(11px,1.1vw,16px)/1.4 monospace;letter-spacing:.11em;text-transform:uppercase}
  h1{font-size:clamp(38px,5vw,76px);margin-top:.18em}
  figure{grid-area:f;margin:0}
  figcaption{font:italic clamp(16px,1.6vw,26px)/1.3 Georgia;text-align:center;padding:10px}
  svg{display:block;width:100%;max-height:70dvh;animation:rise 1.35s cubic-bezier(.16,.7,.22,1) both}
  @keyframes rise{from{transform:translateY(21px) scale(.91);opacity:.1}}
  section{grid-area:c;display:grid;gap:14px}
  button{font-weight:600;transition:.2s;min-height:48px;padding:.5em .7em}
  button:active{transform:scale(.98)}
  @media(min-width:870px){article{grid-template-areas:"h f" "c f";grid-template-columns:minmax(300px,1fr) 1.7fr}}
  article{border:1px solid;padding:clamp(14px,3vw,42px);outline:1px solid var(--line);outline-offset:6px}small{color:var(--key)}figure{border-radius:52% 52% 0 0;background:radial-gradient(ellipse at center,var(--soft),transparent 70%)}button{border-radius:50px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  nav button{min-height:62px}label{font:500 clamp(22px,2vw,34px) Georgia}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
