<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let count=$state(5),gap=$state(12),step=$state(28);
  let w=$derived((470-gap*(count-1))/count);
</script>

<main>
<article>
<header>
<b>27</b>
<h1>Signal</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Signal">
<rect width="540" height="540" fill="var(--ink)"/>
{#each Array(5) as _,j (j)}
 <path d="M{55+j*106} 0l-146 450h292Z" fill="var(--light)" opacity=".33" stroke="none"/>
{/each}
{#each Array(count) as _,i (i)}
 <g transform="translate({35+i*(w+gap)} {248+(i%2?step:-step)})">
  <rect x="4" y="-101" width={w} height="214" fill="#0002" stroke="none"/>
  <rect y="-106" width={w} height="212" fill="var(--paper)" stroke-width="6"/>
  <rect x="6" y="-96" width={w-12} height="192" fill="var(--key)"/><text x={w/2} y="19" fill="var(--on)" style:font-size={Math.min(w*.73,105)+"px"}>{i+1}</text>
 </g>
{/each}
<path d="M105 489V451H435V489M87 451H453" stroke-width="9"/>
</svg>
</figure>
<section><h2>Number plates</h2>

<nav><button disabled={count===2} onclick={()=>count--}>−</button><output>{count} works</output><button disabled={count===6} onclick={()=>count++}>+</button></nav>
<label>Gutter {gap} cm<input type="range" min="7" max="24" bind:value={gap}/></label>
<label>Stagger {step} cm<input type="range" min="0" max="57" bind:value={step}/></label>
</section>
</article>
</main>

<style>
  main {
    --paper:#f1eee3; --ink:#25271f; --key:#972d24; --on:#fbeed4; --light:#e86943;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(314px,1fr) 1.5fr }}
  article{border:2px solid;border-radius:14px;padding:clamp(18px,2.3vw,42px)}header{justify-content:center}h1{color:var(--key)}figure{background:linear-gradient(26deg,var(--soft),transparent)}section{border-block:1px solid var(--line);padding:18px 0}svg{display:block;width:100%;max-height:77dvh}text{font:500 36px "Instrument Serif",serif;stroke:none;text-anchor:middle}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  nav{align-items:center;gap:20px}nav button{font-size:21px;background:var(--ink);color:var(--paper)}button:disabled{opacity:.3}
  g{transition:transform .3s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
