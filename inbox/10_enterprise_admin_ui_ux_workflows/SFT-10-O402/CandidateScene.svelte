<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {line as makeLine, curveStepAfter} from 'd3-shape';
  import {scaleLinear} from 'd3-scale';
  const sources = ["Twill", "Crepe", "Canvas", "Poplin"];
  const samples = [[23, 39, 35, 56, 30, 45, 62, 37, 73, 90, 101, 83, 85, 102, 91], [52, 68, 84, 23, 52, 27, 53, 91, 29, 103, 91, 62, 42, 86, 69], [23, 78, 70, 42, 49, 48, 76, 47, 67, 72, 33, 47, 88, 77, 81], [58, 93, 41, 48, 79, 44, 45, 54, 67, 100, 52, 90, 62, 76, 56]];
  let current = $state(0);
  let recent = $state(false);
  const data = $derived(samples[current].slice(recent ? -8 : 0));
  const mean = $derived((data.reduce((sum,n)=>sum+n,0)/data.length).toFixed(1));
  const y = scaleLinear([0,125],[240,0]);
  const line = $derived(makeLine<number>().x((_,j)=>700*j/(data.length-1)).y(n=>y(n)).curve(curveStepAfter));
</script>

<main>
  <header><b>◩ Minoa Mill</b><small>Textiles</small></header>
  <section>
    <h1>Daily output</h1>
    <button class="action" onclick={()=>recent=!recent}>{recent?'Show 15 days':'Last 8 days'}</button>
  </section>
  <article>
  <nav aria-label="Source">
    {#each sources as name, j (name)}
      <button aria-pressed={current===j} onclick={()=>current=j}>
        <span>{name}</span><b>{samples[j].at(-1)} m</b>
      </button>
    {/each}
    <p aria-live="polite">{sources[current]} · Peak {Math.max(...data)} m</p>
  </nav>
  <div class="plot">
    <small>Mean finished cloth</small>
    <h2>{mean} <i>m</i></h2>
    <svg viewBox="-20 -10 740 270" role="img" aria-label="Samples in m across the selected dates">
      {#each [0,60,120,180,240] as y0 (y0)}
        <path d={'M0 '+y0+'H700'} stroke="var(--line)"/>
      {/each}
      {#key data}
        <g stroke="var(--key)"><path d={(line(data) ?? "")+" L700,240 L0,240Z"} fill="var(--key)" stroke-width="2" pathLength="1"/></g>
      {/key}
    </svg>
    <footer><small>{recent?'Dec 08':'Dec 01'}</small><small>Dec 15</small></footer>
  </div>
  </article>
</main>

<style>
  main {
    --paper:#eee7d9; --ink:#242f2f; --key:#185a5a; --on:#fff6d6; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  h2 {font:600 clamp(3.2rem,6vw,6rem)/1.2 'Newsreader Variable',sans-serif;letter-spacing:-.065em}
  i {font:500 .42em system-ui}
  nav {display:grid;gap:.5rem}
  nav button {min-height:56px}
  nav p {margin-top:.8rem}
  @media (min-width:768px){article {grid-template-columns:1fr 1.7fr}}
  nav button {border-radius:40px}.plot {border-radius:1.6rem}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main {background:linear-gradient(90deg,#2b393a 17px,var(--paper) 17px);padding-left:clamp(30px,7vw,100px)}
header {border-bottom:3px double currentColor}
section {display:grid;justify-content:stretch;gap:1em}
h1{font-size:clamp(3.2rem,8vw,9.3rem);font-style:italic;text-align:center}
article{gap:1rem}
.plot{background:#244546;color:#f3efe4;--key:#e1c187;border-radius:0}
nav{grid-template-columns:1fr 1fr}nav p{grid-column:1/-1}
nav button{display:grid;justify-content:start;border-radius:0;text-align:left;border:0;border-top:1px solid currentColor;padding:.5em}
@media(min-width:768px){article {grid-template-columns:1fr 1fr}nav button{min-height:125px;font-size:1.23em}}
</style>
