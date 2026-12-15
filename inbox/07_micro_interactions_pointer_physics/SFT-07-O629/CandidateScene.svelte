<script lang="ts">
  import '@fontsource-variable/archivo';
  const kit=[["Lens", 2], ["Body", 2], ["Tape", 1]];
  let counts=$state([1,2,1]);
  let load=$derived(counts.reduce((total,n,i)=>total+n*Number(kit[i][1]),0));
</script>

<main>
<article>
<header><small>Pathfinder　/　29</small><h1>Film crew</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Film crew">
<rect x="88" y="87" width="424" height="366" rx="16" fill="var(--ink)"/><path d="M81 166H519M81 362H519" stroke-width="29" stroke="var(--wash)"/>
{#each counts as count,i (i)}
 {#each Array(count) as _,j (j)}
  <g transform="translate({200+i*100} {362-j*72})">
  <circle r="33" fill="var(--light)" stroke-width="4"/><circle r={12+i*5} fill="var(--paper)"/>
  </g>
 {/each}
{/each}
</svg>
<figcaption>Camera trunk</figcaption>
</figure>
<section>

<output>{load} / 8 kg · {load>8?'Over':'Within'} limit</output>
{#each kit as k,i (i)}
<nav><span>{k[0]} × {counts[i]}</span><button aria-label={'Remove '+k[0]} disabled={!counts[i]} onclick={()=>counts[i]--}>−</button><button aria-label={'Add '+k[0]} disabled={counts[i]>=4} onclick={()=>counts[i]++}>+</button></nav>
{/each}
<button onclick={()=>counts=[0,0,0]}>Unpack</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#1a1919; --ink:#f6f4ec; --key:#eef654; --wash:#5e51e1; --light:#f35a33;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"h f" "c f";grid-template-columns:minmax(292px,1fr) 1.8fr}}
  main{background:repeating-linear-gradient(0deg,var(--paper) 0 30px,var(--line) 30px 31px)}figure{background:var(--soft);border:10px solid var(--paper);box-shadow:0 18px 30px #0003;transform:rotate(1deg)}section{background:var(--paper);padding:18px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  nav{align-items:center}nav span{flex:2}nav button{padding:0}output{font-size:clamp(18px,2vw,24px)}button:disabled{opacity:.35}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
