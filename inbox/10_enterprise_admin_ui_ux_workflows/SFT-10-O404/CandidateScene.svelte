<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {line as makeLine, curveBasis} from 'd3-shape';
  import {scaleLinear} from 'd3-scale';
  const sources = ["Orchard", "Nursery", "Glasshouse", "Meadow"];
  const samples = [[17, 61, 91, 95, 22, 50, 89, 67, 89, 67, 87, 82, 38, 59, 106], [89, 61, 64, 68, 33, 96, 86, 95, 60, 108, 49, 106, 54, 55, 88], [83, 33, 91, 72, 85, 44, 99, 81, 74, 103, 98, 99, 64, 68, 75], [62, 41, 69, 75, 21, 80, 81, 28, 77, 36, 111, 77, 92, 104, 45]];
  let current = $state(0);
  let recent = $state(false);
  const data = $derived(samples[current].slice(recent ? -8 : 0));
  const mean = $derived((data.reduce((sum,n)=>sum+n,0)/data.length).toFixed(1));
  const y = scaleLinear([0,125],[240,0]);
  const line = $derived(makeLine<number>().x((_,j)=>700*j/(data.length-1)).y(n=>y(n)).curve(curveBasis));
</script>

<main>
  <header><b>◩ Pollenbank</b><small>Crop science</small></header>
  <section>
    <h1>Water use</h1>
    <button class="action" onclick={()=>recent=!recent}>{recent?'Show 15 days':'Last 8 days'}</button>
  </section>
  <article>
  <nav aria-label="Source">
    {#each sources as name, j (name)}
      <button aria-pressed={current===j} onclick={()=>current=j}>
        <span>{name}</span><b>{samples[j].at(-1)} kL</b>
      </button>
    {/each}
    <p aria-live="polite">{sources[current]} · Peak {Math.max(...data)} kL</p>
  </nav>
  <div class="plot">
    <small>Mean irrigation</small>
    <h2>{mean} <i>kL</i></h2>
    <svg viewBox="-20 -10 740 270" role="img" aria-label="Samples in kL across the selected dates">
      {#each [0,60,120,180,240] as y0 (y0)}
        <path d={'M0 '+y0+'H700'} stroke="var(--line)"/>
      {/each}
      {#key data}
        <g stroke="var(--key)"><path d={(line(data) ?? "")+" L700,240 L0,240Z"} fill="var(--wash)" stroke-width="5" pathLength="1"/></g>
      {/key}
    </svg>
    <footer><small>{recent?'Dec 08':'Dec 01'}</small><small>Dec 15</small></footer>
  </div>
  </article>
</main>

<style>
  main {
    --paper:#e3e4c7; --ink:#233327; --key:#235542; --on:#f8f8e1; --wash:#d5923d; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main {padding:clamp(18px,4vw,68px);display:grid;align-content:center;gap:clamp(20px,4vh,42px)}
  header {display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:1.2rem}
  header b {font:700 1.1rem system-ui;letter-spacing:-.045em}
  small {font:600 .72rem/1.3 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  button[aria-pressed=true],.action {color:var(--on);background:var(--key);border-color:transparent}
  h2,p {margin:0}
  @keyframes trace {from {stroke-dashoffset:1}}

  @media (min-width:768px){main {padding-inline:6vw}}

  section,footer,nav button {display:flex;align-items:center;justify-content:space-between;gap:.45rem;flex-wrap:wrap}
  article {display:grid;gap:clamp(14px,3vw,4rem);align-items:center}
  .plot {padding:clamp(16px,2.4vw,44px);background:var(--soft)}
  svg {display:block;width:100%;margin-block:1rem}
  g path {stroke-dasharray:1;animation:trace 1.65s ease-out both}
  h2 {font:600 clamp(3.2rem,6vw,6rem)/1.2 'Fraunces Variable',sans-serif;letter-spacing:-.065em}
  i {font:500 .42em system-ui}
  nav {display:grid;gap:.5rem}
  nav button {min-height:56px}
  nav p {margin-top:.8rem}
  @media (min-width:768px){article {grid-template-columns:1fr 1.7fr}}
  nav button {border:0;border-bottom:1px solid var(--line)}.plot {border-radius:26px 26px 0 0}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#f6dc9b;color:#13312c;--key:#13312c}
header{background:#13312c;color:#f9efbe;padding:.8rem}
article{display:flex;flex-flow:column-reverse}
article>*{width:100%}
.plot {background:#f7e9be;border-radius:10rem 10rem 0 0;text-align:center;padding-top:2rem}
nav{display:flex;flex-wrap:wrap}nav button{flex:1;justify-content:center}
nav p{flex-basis:100%}
h1{font-size:clamp(2.8rem,8vw,8rem)}
@media(min-width:768px){main{grid-template-columns:1fr 2fr;gap:3rem}header{grid-column:1/-1}section{align-content:center;gap:2rem}}
</style>
