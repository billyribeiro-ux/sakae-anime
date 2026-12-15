<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const sites=[[112, 390], [258, 306], [403, 174], [508, 78]];
  let index=$state(1),log=$state<number[]>([]);
  function turn(k:number){index=(index+k+sites.length)%sites.length}
  function record(){if(!log.includes(index))log.push(index)}
</script>

<main>
<article>
<header><small>Pathfinder　/　22</small><h1>Acorn log</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Acorn log">
<path d="M0 452Q321 421 530 25M116 390L64 87M266 321L539 263" stroke="var(--wash)" stroke-width="41"/>
<path d={'M'+sites.join('L')} stroke="currentColor" stroke-width="4" stroke-dasharray="6 9"/>
{#each sites as p,i (i)}
 <g transform="translate({p[0]} {p[1]})">
 {#if i===index}<circle r="62" stroke="var(--key)" stroke-width="5"/>{/if}
 {#if log.includes(i)}
 <circle r="42" fill="var(--key)"/><path d="M-19 0L-4 17L22 -19" stroke="var(--on)" stroke-width="8"/>
 {:else}<ellipse rx="29" ry="41" fill="var(--light)" stroke-width="3"/><path d="M-38 -4Q0 -73 38 -4Z" fill="var(--key)" stroke-width="4"/>{/if}
 </g>
{/each}
</svg>
<figcaption>Woodland seed</figcaption>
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
    --paper:#1a121f; --ink:#fdeaff; --key:#fab5eb; --on:#301528; --wash:#4d344f; --light:#8a9ef5;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"h f" "c f";grid-template-columns:minmax(320px,1fr) 1.7fr}}
  small{display:block;border-bottom:1px solid;padding:8px 0}section{border-top:1px solid;padding-top:12px}figure{padding:6px;background:radial-gradient(ellipse at bottom,var(--soft),transparent)}button{border-radius:36px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  nav{align-items:center;gap:20px}nav button{font-size:22px}section>button:first-of-type{background:var(--ink);color:var(--paper)}button:disabled{opacity:.45}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
