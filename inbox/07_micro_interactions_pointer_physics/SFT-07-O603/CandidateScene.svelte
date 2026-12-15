<script lang="ts">
  import '@fontsource-variable/inter';
  import {Tween,prefersReducedMotion} from 'svelte/motion';
  const names=['Bay', 'Pine', 'Beacon', 'Dune', 'Port'];
  const route=[[83, 100], [222, 263], [361, 126], [500, 289], [201, 152]];
  const cursor=new Tween(1,{duration:690});
  function hop(i:number){void cursor.set((i+route.length)%route.length,{duration:prefersReducedMotion.current?0:690})}
  function axis(k:number){
   const t=cursor.current,base=Math.floor(t);
   return route[base][k]*(1-t+base)+route[Math.ceil(t)][k]*(t-base);
  }
</script>

<main>
<article>
<header><small>Pathfinder　/　03</small><h1>Island hop</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Island hop">
{#each Array(7) as _,i (i)}
<ellipse cx={i*139%438+83} cy={i*163%300+100} rx={48+i*5} ry="50" fill="var(--wash)" stroke-width="3" transform="rotate({i*53} {i*139%438+83} {i*163%300+100})"/>
{/each}
<polyline points={route.join(' ')} stroke="var(--paper)" stroke-width="15"/>
<polyline points={route.join(' ')} stroke="var(--ink)" stroke-dasharray="11 8" stroke-width="5"/>
{#each route as p,i (i)}
 <circle cx={p[0]} cy={p[1]} r="12" fill="var(--paper)" stroke-width="5"/>
{/each}
<g transform="translate({axis(0)} {axis(1)})">
 <path d="M0 0Q-74 -91 0 -91Q74 -91 0 0Z" fill="var(--key)" stroke="var(--paper)" stroke-width="5"/>
 <circle cy="-57" r="13" fill="var(--on)" stroke="none"/>
</g>
</svg>
<figcaption>Ferry loop</figcaption>
</figure>
<section>

<small>Stop {cursor.target+1} / {route.length}</small>
<output>{names[cursor.target]}</output>
<nav><button onclick={()=>hop(cursor.target-1)}>← Back</button><button onclick={()=>hop(cursor.target+1)}>Next →</button></nav>
<label>Jump to stop<input type="range" min="0" max={route.length-1} value={cursor.target} oninput={e=>hop(+e.currentTarget.value)}/></label>
</section>
</article>
</main>

<style>
  main {
    --paper:#f6f3ea; --ink:#171a21; --key:#c6361c; --on:#fff6e6; --wash:#f9cc4c; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Inter Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "c" "f";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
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
  @media(min-width:870px){article{grid-template-areas:"h c" "f f";grid-template-columns:1fr 1fr}}
  svg{max-height:51dvh}figure{border-block:1px solid}section{border:1px solid var(--line);padding:16px;background:var(--soft);border-radius:20px}article{gap:12px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  output{font:500 clamp(27px,3.3vw,47px) Georgia}nav button:last-child{background:var(--key);color:var(--on)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
