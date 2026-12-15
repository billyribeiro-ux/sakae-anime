<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const sites=[["Peak", 124, 107, "Wind over stone"], ["Dip", 252, 374, "A distant chime"], ["Fork", 456, 233, "Two echo paths"]] as const;
  let selected=$state(0);
  let focus=$derived(sites[selected]);
  let radius=$state(55),coverage=$state(true);
</script>

<main>
<article>
<header><small>Pathfinder　/　14</small><h1>Hill bell</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Hill bell">
<rect width="600" height="500" fill="#ffc779" stroke="none"/>
<path d="M0 0H255L150 306L0 226Z" fill="#ec6545"/>
<path d="M0 500L205 296L500 354L530 500Z" fill="#109b83"/>
<path d="M600 500L184 61L450 0H600Z" fill="#f3a098"/>
<path d="M124 107L252 374L456 233Z" stroke="#252633" stroke-width="8" stroke-dasharray="12 10"/>
<path d="M0 344L95 315M351 432L389 487M422 127L579 67" stroke="#252633" stroke-width="14"/>
{#each sites as p,i (i)}
 <text x={p[1]} y={p[2]} fill="currentColor">{i+1}</text>
{/each}
<g transform="translate({focus[1]} {focus[2]})">
{#if coverage}
<circle r={radius} fill="var(--paper)" fill-opacity=".55" stroke-width="4" stroke-dasharray="6 8"/>
{/if}
<path d="M-41 24L-23 -23Q0 -56 23 -23L41 24Z" fill="var(--key)"/><circle cy="28" r="8" fill="currentColor"/>
</g>
</svg>
<figcaption>Sound walk</figcaption>
</figure>
<section>

<nav>{#each sites as p,i (i)}
<button aria-pressed={selected===i} onclick={()=>selected=i}>{p[0]}</button>
{/each}</nav>
<output>{focus[3]}</output>
<label>Radius · {radius} m<input type="range" min="42" max="120" bind:value={radius} disabled={!coverage}/></label>
<button aria-pressed={coverage} onclick={()=>coverage=!coverage}>Show circle</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#091a19; --ink:#eff8e6; --key:#66e3ad; --on:#112924; --wash:#2a4c44; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  main{background:var(--soft)}figure{background:var(--paper);padding:8px;box-shadow:4px 6px 0 var(--line)}h1{font-style:italic}button{border-radius:4px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  output{font:500 clamp(20px,2.3vw,31px) Georgia}section>button{border-radius:4px}
  figure svg{color:#17191c;--key:#ffee75;--paper:#fffef2}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
