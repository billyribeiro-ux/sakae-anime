<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const kit=[["Box", 2], ["Gear", 1], ["Tray", 2]];
  let counts=$state([1,2,1]);
  let load=$derived(counts.reduce((total,n,i)=>total+n*Number(kit[i][1]),0));
</script>

<main>
<article>
<header><small>Pathfinder　/　28</small><h1>Supply sled</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Supply sled">
<path d="M43 407H484Q555 407 525 328M104 448H497M197 406V448M389 406V448" stroke-width="18"/>
{#each counts as count,i (i)}
 {#each Array(count) as _,j (j)}
  <g transform="translate({200+i*100} {362-j*72})">
  <path d="M-45 -31H45V31H-45Z" fill={i===0?"var(--wash)":"var(--light)"} stroke-width="4"/><path d="M-45 -31L45 31M-45 31L45 -31" stroke-width="3"/>
  </g>
 {/each}
{/each}
</svg>
<figcaption>Snow cargo</figcaption>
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
    --paper:#d2d9d2; --ink:#131b1d; --key:#164351; --wash:#c84e32; --light:#f1eed1;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"h f" "c f";grid-template-columns:minmax(300px,1fr) 1.6fr}}
  main{background-image:repeating-linear-gradient(90deg,transparent 0 94px,var(--line) 94px 95px)}header,section{background:var(--paper);padding:16px}figure{background:var(--paper);outline:1px solid;outline-offset:2px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  nav{align-items:center}nav span{flex:2}nav button{padding:0}output{font-size:clamp(18px,2vw,24px)}button:disabled{opacity:.35}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
