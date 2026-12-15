<script lang="ts">
  import '@fontsource-variable/fraunces';
  const sites=[[105, 200], [275, 100], [395, 208], [481, 389], [182, 366]];
  let index=$state(1),log=$state<number[]>([]);
  function turn(k:number){index=(index+k+sites.length)%sites.length}
  function record(){if(!log.includes(index))log.push(index)}
</script>

<main>
<article>
<header><small>Pathfinder　/　21</small><h1>Shell log</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Shell log">
{#each Array(7) as _,i (i)}
<path d="M0 {70+i*65}q75 -53 150 0t150 0t150 0t150 0" stroke-width="21" stroke="var(--wash)"/>
{/each}
<path d={'M'+sites.join('L')} stroke="currentColor" stroke-width="4" stroke-dasharray="6 9"/>
{#each sites as p,i (i)}
 <g transform="translate({p[0]} {p[1]})">
 {#if i===index}<circle r="62" stroke="var(--key)" stroke-width="5"/>{/if}
 {#if log.includes(i)}
 <circle r="42" fill="var(--key)"/><path d="M-19 0L-4 17L22 -19" stroke="var(--on)" stroke-width="8"/>
 {:else}<path d="M-28 29L-53 -24Q0 -61 53 -24L28 29Z" fill="var(--light)" stroke-width="3"/><path d="M0 28L-32 -31M0 28L32 -31M0 28V-44" stroke-width="4"/>{/if}
 </g>
{/each}
</svg>
<figcaption>Sea shell</figcaption>
</figure>
<section>

<output>{log.length===sites.length?'Journal complete':log.length+' / '+sites.length+' logged'}</output>
<nav><button onclick={()=>turn(-1)}>←</button><span>Site {index+1}</span><button onclick={()=>turn(1)}>→</button></nav>
<button disabled={log.includes(index)} onclick={record}>{log.includes(index)?'Logged':'Log sighting'}</button>
<button disabled={!log.length} onclick={()=>log.pop()}>Undo latest</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#f2e3ed; --ink:#4a2244; --key:#7f2a5e; --on:#fef2df; --wash:#c68e8c; --light:#af9cb9;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  article{display:grid;grid-template-areas:"f" "h" "c";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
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
  @media(min-width:870px){article{grid-template-areas:"h f" "c f";grid-template-columns:minmax(295px,1fr) 1.85fr}}
  main{background:linear-gradient(0deg,var(--soft) 34%,var(--paper) 34%)}figure{border:3px solid;border-radius:15% 15% 12px 12px;background:var(--paper)}section{padding:16px;border:1px solid var(--line);background:var(--paper)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  nav{align-items:center;gap:20px}nav button{font-size:22px}section>button:first-of-type{background:var(--ink);color:var(--paper)}button:disabled{opacity:.45}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
