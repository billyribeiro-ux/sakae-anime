<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let count=$state(2),gap=$state(12),step=$state(28);
  let w=$derived((470-gap*(count-1))/count);
</script>

<main>
<article>
<header>
<b>24</b>
<h1>Duet</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Duet">
<circle cx="270" cy="258" r="249" stroke="none" fill="var(--light)"/>
{#each Array(count) as _,i (i)}
 <g transform="translate({35+i*(w+gap)} {248+(i%2?step:-step)})">
  <rect x="4" y="-101" width={w} height="214" fill="#0002" stroke="none"/>
  <rect y="-106" width={w} height="212" fill="var(--paper)" stroke-width="6"/>
  <path d="M9 93Q{w*1.7} 0 9 -93Z" fill={i%2?"var(--wash)":"var(--key)"} transform={i%2?"translate("+w+" 0) scale(-1 1)":""}/>
 </g>
{/each}
<path d="M105 489V451H435V489M87 451H453" stroke-width="9"/>
</svg>
</figure>
<section><h2>Arc panels</h2>

<nav><button disabled={count===2} onclick={()=>count--}>−</button><output>{count} works</output><button disabled={count===6} onclick={()=>count++}>+</button></nav>
<label>Gutter {gap} cm<input type="range" min="7" max="24" bind:value={gap}/></label>
<label>Stagger {step} cm<input type="range" min="0" max="57" bind:value={step}/></label>
</section>
</article>
</main>

<style>
  main {
    --paper:#d0cfbe; --ink:#222720; --key:#47412a; --on:#fff6de; --wash:#b39a48; --light:#545750;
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
  @media(min-width:850px){article{grid-template-areas:"h h" "f s";grid-template-columns:1.9fr minmax(315px,1fr) }}
  header{padding-bottom:15px;border-bottom:7px solid;justify-content:space-between}figure{background:radial-gradient(ellipse,var(--soft),transparent 72%)}button{border-radius:36px}section{padding:20px;border-radius:12px;background:var(--soft)}svg{display:block;width:100%;max-height:60dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  nav{align-items:center;gap:20px}nav button{font-size:21px;background:var(--ink);color:var(--paper)}button:disabled{opacity:.3}
  g{transition:transform .3s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
