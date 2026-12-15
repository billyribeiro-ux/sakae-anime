<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let open=$state(true),copies=$state(2),swap=$state(false);
</script>

<main>
<article>
<header>
<b>29</b>
<h1>Hocus</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Hocus">
<g class={{open,swap}}>
{#each Array(copies) as _,i (i)}
 <g transform="translate({270+(i-(copies-1)/2)*101} 227) scale({copies===1?1.38:.82})">
<ellipse cx="-31" cy="-87" rx="21" ry="67" fill="var(--paint)"/><ellipse cx="31" cy="-87" rx="21" ry="67" fill="var(--paint)"/><circle r="69" fill="var(--paint)"/><path d="M-23 -8V9M23 -8V9" stroke-width="9" stroke="var(--detail)"/>
 </g>
{/each}
</g>
<path d="M119 304H421L391 474H149Z" fill="currentColor"/><ellipse cx="270" cy="304" rx="193" ry="21" fill="currentColor"/><path d="M136 378H404" stroke-width="34" stroke="var(--light)"/>
</svg>
</figure>
<section><h2>Rabbit hat</h2>

<button aria-pressed={open} onclick={()=>open=!open}>{open?'Vanish':'Reveal'} ✧</button>
<nav>{#each [1,2,3] as k (k)}<button aria-pressed={copies===k} onclick={()=>copies=k}>× {k}</button>{/each}</nav>
<button aria-pressed={swap} onclick={()=>swap=!swap}>Swap colors</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#d0cfbe; --ink:#222720; --key:#47412a; --on:#fff6de; --light:#545750;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Rethink Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  article{grid-template-areas:"h" "f" "s"}
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(314px,1fr) 1.5fr }}
  article{border:2px solid;border-radius:14px;padding:clamp(18px,2.3vw,42px)}header{justify-content:center}h1{color:var(--key)}figure{background:linear-gradient(26deg,var(--soft),transparent)}section{border-block:1px solid var(--line);padding:18px 0}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  svg>g:first-child{transform-origin:270px 333px;scale:0;transition:scale .61s cubic-bezier(.22,.75,.25,1.36);--paint:var(--key);--detail:var(--on)}
  svg>g.open{scale:1}svg>g.swap{--paint:var(--ink);--detail:var(--paper)}
  section>button:first-of-type{min-height:70px;font-size:24px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
