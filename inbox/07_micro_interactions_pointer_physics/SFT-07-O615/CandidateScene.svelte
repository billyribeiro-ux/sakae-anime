<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const sites=[["South", 152, 329, "Grass and wild oats"], ["Gate", 502, 188, "The hardwood edge"], ["Road", 264, 213, "Across the reserve"]] as const;
  let selected=$state(0);
  let focus=$derived(sites[selected]);
  let radius=$state(55),coverage=$state(true);
</script>

<main>
<article>
<header><small>Pathfinder　/　15</small><h1>Watchtower</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Watchtower">
{#each Array(28) as _,i (i)}
<path transform="translate({46+i*131%501} {42+i*79%394})" d="M-35 -29H35V29H-35Z" fill="var(--wash)" stroke-width="3"/>
{/each}
{#each sites as p,i (i)}
 <text x={p[1]} y={p[2]} fill="currentColor">{i+1}</text>
{/each}
<g transform="translate({focus[1]} {focus[2]})">
{#if coverage}
<circle r={radius} fill="var(--paper)" fill-opacity=".55" stroke-width="4" stroke-dasharray="6 8"/>
{/if}
<path d="M-26 41L0 -38L26 41M-19 22H19M-11 -4H11" stroke-width="9"/>
</g>
</svg>
<figcaption>Reserve lookout</figcaption>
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
    --paper:#252320; --ink:#eadfcd; --key:#e7b870; --on:#28221b; --wash:#46433b; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Rethink Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"f h" "f c";grid-template-columns:1.7fr minmax(300px,1fr)}}
  article{padding:clamp(16px,2.8vw,42px);border:1px solid var(--line);box-shadow:0 18px 36px #0002}figure{background:radial-gradient(circle,var(--soft) 61%,transparent 61.2%)}h1{color:var(--key)}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  output{font:500 clamp(20px,2.3vw,31px) Georgia}section>button{border-radius:4px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
