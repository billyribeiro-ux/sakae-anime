<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {line as makeLine, curveMonotoneX} from 'd3-shape';
  import {scaleLinear} from 'd3-scale';
  const sources = ["Turbine 01", "Turbine 02", "Turbine 03", "Turbine 04"];
  const samples = [[29, 70, 87, 56, 81, 84, 72, 54, 85, 72, 105, 82, 62, 63, 47], [75, 84, 73, 94, 31, 91, 67, 92, 65, 83, 66, 103, 54, 50, 73], [47, 70, 91, 22, 68, 23, 70, 60, 28, 59, 34, 55, 53, 86, 71], [15, 40, 73, 66, 94, 44, 80, 56, 59, 106, 34, 96, 107, 68, 83]];
  let current = $state(0);
  let recent = $state(false);
  const data = $derived(samples[current].slice(recent ? -8 : 0));
  const mean = $derived((data.reduce((sum,n)=>sum+n,0)/data.length).toFixed(1));
  const y = scaleLinear([0,125],[240,0]);
  const line = $derived(makeLine<number>().x((_,j)=>700*j/(data.length-1)).y(n=>y(n)).curve(curveMonotoneX));
</script>

<main>
  <header><b>◩ Firth Grid</b><small>Wind farm</small></header>
  <section>
    <h1>Power flow</h1>
    <button class="action" onclick={()=>recent=!recent}>{recent?'Show 15 days':'Last 8 days'}</button>
  </section>
  <article>
  <div class="plot">
    <small>Mean generation</small>
    <h2>{mean} <i>MW</i></h2>
    <svg viewBox="-20 -10 740 270" role="img" aria-label="Samples in MW across the selected dates">
      {#each [0,60,120,180,240] as y0 (y0)}
        <path d={'M0 '+y0+'H700'} stroke="var(--line)"/>
      {/each}
      {#key data}
        <g stroke="var(--key)"><path d={line(data) ?? ""} fill="none" stroke-width="4" pathLength="1"/></g>
      {/key}
    </svg>
    <footer><small>{recent?'Dec 08':'Dec 01'}</small><small>Dec 15</small></footer>
  </div>
  <nav aria-label="Source">
    {#each sources as name, j (name)}
      <button aria-pressed={current===j} onclick={()=>current=j}>
        <span>{name}</span><b>{samples[j].at(-1)} MW</b>
      </button>
    {/each}
    <p aria-live="polite">{sources[current]} · Peak {Math.max(...data)} MW</p>
  </nav>
  </article>
</main>

<style>
  main {
    --paper:#091a19; --ink:#eff8e6; --key:#66e3ad; --on:#112924; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  h2 {font:600 clamp(3.2rem,6vw,6rem)/1.2 'Jetbrains Mono Variable',sans-serif;letter-spacing:-.065em}
  i {font:500 .42em system-ui}
  nav {display:grid;gap:.5rem}
  nav button {min-height:56px}
  nav p {margin-top:.8rem}
  @media (min-width:768px){article {grid-template-columns:1.7fr 1fr}}
  .plot {background:var(--paper);border:1px solid var(--key)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:linear-gradient(160deg,#143b47,#09202d 52%);padding-top:15px}
section{position:relative;min-height:22dvh;isolation:isolate;display:grid;justify-items:start}
section::before{content:"";position:absolute;inset:0 0 0 auto;aspect-ratio:1;border-radius:50%;background:repeating-conic-gradient(from 35deg,var(--key) 0 10deg,transparent 11deg 120deg),radial-gradient(circle,#5defc8 0 4%,transparent 5%);z-index:-1}
h1{max-width:5.5em;font-size:clamp(3rem,8vw,9rem)}nav {grid-template-columns:1fr 1fr}nav p{grid-column:1/-1}
nav button{display:grid;text-align:left;padding:.7rem;background:#173645}nav button[aria-pressed=true]{background:var(--key)}
</style>
