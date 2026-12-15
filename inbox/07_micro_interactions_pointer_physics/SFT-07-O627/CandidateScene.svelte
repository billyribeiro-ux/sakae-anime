<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const kit=[["Roll", 2], ["Bag", 1], ["Case", 3]];
  let counts=$state([1,2,1]);
  let load=$derived(counts.reduce((total,n,i)=>total+n*Number(kit[i][1]),0));
</script>

<main>
<article>
<header><small>Pathfinder　/　27</small><h1>Day paddle</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Day paddle">
<path d="M303 14Q-126 330 300 490Q726 330 303 14Z" fill="var(--wash)" stroke-width="6"/>
{#each counts as count,i (i)}
 {#each Array(count) as _,j (j)}
  <g transform="translate({200+i*100} {362-j*72})">
  <ellipse rx="38" ry="29" fill={i===1?"var(--light)":"var(--key)"} stroke-width="4"/><path d="M-8 -27V27M8 -27V27" stroke-width="5"/>
  </g>
 {/each}
{/each}
</svg>
<figcaption>Kayak gear</figcaption>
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
    --paper:#ede6fc; --ink:#2a1449; --key:#531fad; --wash:#bd80ef; --light:#fd7137;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"h h" "c f";grid-template-columns:minmax(300px,1fr) 1.8fr}}
  header{text-align:center}article{gap:20px}header{padding:12px;border-block:3px double}figcaption{color:var(--key)}button{border-radius:35px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  nav{align-items:center}nav span{flex:2}nav button{padding:0}output{font-size:clamp(18px,2vw,24px)}button:disabled{opacity:.35}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
