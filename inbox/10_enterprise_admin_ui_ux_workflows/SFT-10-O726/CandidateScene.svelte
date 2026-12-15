<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let count=$state(3),gap=$state(12),step=$state(28);
  let w=$derived((470-gap*(count-1))/count);
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Quarry">
<rect y="80" width="540" height="354" fill="var(--ink)"/><path d="M209 80V21H331V80" stroke-width="7"/>
{#each Array(count) as _,i (i)}
 <g transform="translate({35+i*(w+gap)} {248+(i%2?step:-step)})">
  <rect x="4" y="-101" width={w} height="214" fill="#0002" stroke="none"/>
  <rect y="-106" width={w} height="212" fill="var(--paper)" stroke-width="6"/>
  <path d="M9 -70L{w-9} -90V26L{w/2} 84L9 28Z" fill={i%2?"var(--wash)":"var(--key)"} stroke-width="3"/>
 </g>
{/each}
<path d="M105 489V451H435V489M87 451H453" stroke-width="9"/>
</svg>
</figure>
<header>
<b>26</b>
<h1>Quarry</h1>
</header>
<section><h2>Stone studies</h2>

<nav><button disabled={count===2} onclick={()=>count--}>−</button><output>{count} works</output><button disabled={count===6} onclick={()=>count++}>+</button></nav>
<label>Gutter {gap} cm<input type="range" min="7" max="24" bind:value={gap}/></label>
<label>Stagger {step} cm<input type="range" min="0" max="57" bind:value={step}/></label>
</section>
</article>
</main>

<style>
  main {
    --paper:#210f36; --ink:#fceeff; --key:#fdaaee; --on:#2c103a; --wash:#6730b3; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,55px)}
  article{display:grid;align-items:center;width:min(100%,1210px);min-width:0;gap:clamp(18px,3vw,40px)}
  article>*{min-width:0}
  header{grid-area:h;display:flex;align-items:center;gap:16px}
  h1{font-size:clamp(32px,4.4vw,66px)}
  b{display:grid;place-items:center;flex-shrink:0;width:46px;height:46px;font:700 16px monospace;background:var(--key);color:var(--on)}
  section{grid-area:s;display:grid;gap:13px}
  h2{margin:0;font:650 clamp(12px,1.1vw,18px)/1.3 monospace;letter-spacing:.12em;text-transform:uppercase}
  figure{grid-area:f;margin:0;display:grid;place-items:center;overflow:hidden;animation:up 1.28s cubic-bezier(.21,.71,.15,1) both}
  @keyframes up{from{opacity:.16;transform:translateY(24px) scale(.93)}}
  button{font-weight:600;padding:.5em .55em;background:var(--paper);transition:.18s}
  button:active{transform:translateY(2px)}
  article{grid-template-areas:"f" "h" "s"}
  @media(min-width:850px){article{grid-template-areas:"f s" "f h";grid-template-columns:1.6fr minmax(302px,1fr) }}
  main{background:linear-gradient(120deg,var(--soft) 33%,transparent 33%),var(--paper)}figure{border:3px solid;box-shadow:7px 7px var(--ink);background:var(--paper)}section{background:var(--paper);padding:15px}button{box-shadow:0 3px var(--line)}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  nav{align-items:center;gap:20px}nav button{font-size:21px;background:var(--ink);color:var(--paper)}button:disabled{opacity:.3}
  g{transition:transform .3s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
