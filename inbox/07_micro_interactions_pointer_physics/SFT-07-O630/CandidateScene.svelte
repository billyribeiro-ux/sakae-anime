<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const kit=[["Pear", 1], ["Loaf", 2], ["Tin", 1]];
  let counts=$state([1,2,1]);
  let load=$derived(counts.reduce((total,n,i)=>total+n*Number(kit[i][1]),0));
</script>

<main>
<article>
<header><small>Pathfinder　/　30</small><h1>Mess tent</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Mess tent">
<path d="M48 103H552L478 432H122Z" fill="var(--wash)" stroke-width="6"/>{#each Array(7) as _,i (i)}
<path d="M{82+i*72} 130L{140+i*53} 409" stroke-width="4"/>
{/each}
{#each counts as count,i (i)}
 {#each Array(count) as _,j (j)}
  <g transform="translate({200+i*100} {362-j*72})">
  <ellipse rx={25+i*6} ry="32" fill={i===1?"var(--light)":"var(--key)"} stroke-width="4"/>
  </g>
 {/each}
{/each}
</svg>
<figcaption>Picnic hamper</figcaption>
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
    --paper:#061a21; --ink:#f8eed2; --key:#f48a52; --wash:#233e4b; --light:#7ee7c7;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"f h" "f c";grid-template-columns:1.5fr minmax(300px,1fr)}}
  main{background:var(--soft)}figure{background:var(--paper);padding:8px;box-shadow:4px 6px 0 var(--line)}h1{font-style:italic}button{border-radius:4px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  nav{align-items:center}nav span{flex:2}nav button{padding:0}output{font-size:clamp(18px,2vw,24px)}button:disabled{opacity:.35}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
