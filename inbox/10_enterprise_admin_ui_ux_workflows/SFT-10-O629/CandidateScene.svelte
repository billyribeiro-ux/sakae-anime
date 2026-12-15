<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {line,curveBasis,curveLinear} from 'd3-shape';
  let smooth=$state(true),hour=$state(19),season=$state(0);
  let values=$derived(Array.from({length:24},(_,i)=>{
   const t=(i/24)*Math.PI*2;
   return Math.round(32+season*6+21*Math.sin(t*4)+11*Math.cos(t*6));
  }));
  const scale=(v:number)=>424-3.5*v;
  let path=$derived(line<number>().x((_,i)=>24+i*24).y(scale).curve(smooth?curveBasis:curveLinear)(values));
</script>

<main>
<article>
<header><small>Specimen　/　29</small><h1>Gust book</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Gust book">
{#each Array(24) as _,i (i)}
<path d="M{24+i*24} 424V{scale(values[i])}" stroke="var(--wash)" stroke-width="14"/>
{/each}
<path d={path} stroke="var(--key)" stroke-width="7"/>
<path d="M{24+hour*24} 41V456" stroke-width="3" stroke-dasharray="7 7"/>
<circle cx={24+hour*24} cy={scale(values[hour])} r="14" stroke-width="5" fill="var(--paper)"/>
<text x="48" y="478" fill="currentColor">00 h</text>
<text x="552" y="478" fill="currentColor">23 h</text>
</svg>
<figcaption>Gust speed</figcaption>
</figure>
<section>

<small>Illustrative log · {String(hour).padStart(2,'0')}:00</small>
<output>{values[hour]} km/h</output>
<label>Hour<input type="range" min="0" max="23" bind:value={hour}/></label>
<nav>{#each ['April','June','August'] as name,i (name)}
<button aria-pressed={i===season} onclick={()=>season=i}>{name}</button>
{/each}</nav>
<button aria-pressed={smooth} onclick={()=>smooth=!smooth}>Smooth line</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#f2e3ed; --ink:#4a2244; --key:#7f2a5e; --on:#fef2df; --wash:#c68e8c; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  article{border:1px solid;padding:clamp(14px,3vw,42px);outline:1px solid var(--line);outline-offset:6px}small{color:var(--key)}figure{border-radius:52% 52% 0 0;background:radial-gradient(ellipse at center,var(--soft),transparent 70%)}button{border-radius:50px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  output{font:500 clamp(38px,5vw,68px)/1 Georgia}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
