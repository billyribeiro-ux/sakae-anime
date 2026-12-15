<script lang="ts">
  import '@fontsource-variable/inter';
  import {line as makeLine, curveLinear} from 'd3-shape';
  import {scaleLinear} from 'd3-scale';
  const sources = ["East line", "Central", "West line", "Port loop"];
  const samples = [[83, 15, 76, 84, 58, 91, 77, 55, 40, 77, 111, 42, 79, 70, 113], [38, 16, 89, 44, 26, 96, 95, 43, 77, 33, 51, 83, 67, 61, 52], [90, 39, 87, 45, 76, 45, 73, 42, 36, 57, 99, 57, 60, 60, 57], [82, 77, 62, 18, 24, 96, 71, 26, 100, 30, 99, 104, 48, 116, 103]];
  let current = $state(0);
  let recent = $state(false);
  const data = $derived(samples[current].slice(recent ? -8 : 0));
  const mean = $derived((data.reduce((sum,n)=>sum+n,0)/data.length).toFixed(1));
  const y = scaleLinear([0,125],[240,0]);
  const line = $derived(makeLine<number>().x((_,j)=>700*j/(data.length-1)).y(n=>y(n)).curve(curveLinear));
</script>

<main>
  <header><b>◩ Hedron Rail</b><small>Dispatch</small></header>
  <section>
    <h1>Freight load</h1>
    <button class="action" onclick={()=>recent=!recent}>{recent?'Show 15 days':'Last 8 days'}</button>
  </section>
  <article>
  <div class="plot">
    <small>Mean throughput</small>
    <h2>{mean} <i>t</i></h2>
    <svg viewBox="-20 -10 740 270" role="img" aria-label="Samples in t across the selected dates">
      {#each [0,60,120,180,240] as y0 (y0)}
        <path d={'M0 '+y0+'H700'} stroke="var(--line)"/>
      {/each}
      {#key data}
        <g stroke="var(--key)">{#each data as n,j (j)}<rect x={j*47} y={y(n)} width="37" height={240-y(n)} fill="var(--key)"/>{/each}
        <path d={line(data) ?? ""} fill="none" stroke-width="3" pathLength="1"/></g>
      {/key}
    </svg>
    <footer><small>{recent?'Dec 08':'Dec 01'}</small><small>Dec 15</small></footer>
  </div>
  <nav aria-label="Source">
    {#each sources as name, j (name)}
      <button aria-pressed={current===j} onclick={()=>current=j}>
        <span>{name}</span><b>{samples[j].at(-1)} t</b>
      </button>
    {/each}
    <p aria-live="polite">{sources[current]} · Peak {Math.max(...data)} t</p>
  </nav>
  </article>
</main>

<style>
  main {
    --paper:#f6f3ea; --ink:#171a21; --key:#c6361c; --on:#fff6e6; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Inter Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  h2 {font:600 clamp(3.2rem,6vw,6rem)/1.2 'Inter Variable',sans-serif;letter-spacing:-.065em}
  i {font:500 .42em system-ui}
  nav {display:grid;gap:.5rem}
  nav button {min-height:56px}
  nav p {margin-top:.8rem}
  @media (min-width:768px){article {grid-template-columns:1.7fr 1fr}}
  h1 {text-transform:uppercase}.plot {border-left:6px solid var(--key)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{--paper:#f9d12f;--soft:#f9d12f;--key:#182431;--on:#fff3cc}
h1{font-size:clamp(3.8rem,7.2vw,7.7rem);font-weight:960;max-width:7em;letter-spacing:-.075em}
.plot{border:3px solid var(--ink)}
nav{grid-template-columns:1fr 1fr}
nav p{grid-column:1/-1}
nav button{background:var(--paper);border:2px solid var(--ink);display:grid;justify-content:start;text-align:left;padding:.65em}
@media(min-width:900px){nav button{min-height:100px}}

</style>
