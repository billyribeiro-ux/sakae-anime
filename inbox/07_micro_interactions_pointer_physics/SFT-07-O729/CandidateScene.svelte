<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const foods=['Popcorn', 'Fries', 'Candy'];
  let box=$state([0,1,2,0]),slot=$state(0);
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Snack pack">
<path d="M115 41H435L389 493H151Z" fill="#ca2f40" stroke-width="6"/>
{#each Array(6) as _,j (j)}
<path d="M{144+j*50} 52L{169+j*41} 479" stroke="#fff4c6" stroke-width="22"/>
{/each}
<circle cx="270" cy="270" r="224" fill="#fff6de" stroke-width="4"/>
{#each box as item,i (i)}
<g transform="translate({270+125*Math.sin(i*Math.PI/2)} {270-125*Math.cos(i*Math.PI/2)}) scale(.75)">
 <circle r="109" fill="var(--paper)" stroke={slot===i?'var(--key)':'currentColor'} stroke-width={slot===i?11:2}/>
{#if item===0}{#each Array(14) as _,j (j)}
<circle cx={j*39%129-65} cy={j*71%125-61} r="23" fill="#ffe492" stroke-width="3"/>
{/each} {:else if item===1}{#each Array(6) as _,j (j)}
<path d="M{-60+j*24} -69V72" stroke="#f19620" stroke-width="19"/>
{/each} {:else}<path d="M-89 -42L89 42V-42L-89 42Z" fill="#fa4777"/><circle r="49" fill="#e84ba2" stroke-width="4"/>{/if}
</g>
{/each}
</svg>
</figure>
<header>
<b>29</b>
<h1>Snack pack</h1>
</header>
<section><h2>Cinema snacks</h2>

<nav>{#each box as _,i (i)}
<button aria-pressed={slot===i} onclick={()=>slot=i}>{i+1}</button>
{/each}</nav>
{#each foods as food,i (food)}
<button aria-pressed={box[slot]===i} onclick={()=>box[slot]=i}>{food}</button>
{/each}
<button onclick={()=>box=[box[3],...box.slice(0,3)]}>Shift →</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#f1eee3; --ink:#25271f; --key:#972d24; --on:#fbeed4; --wash:#99aba4; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  @media(min-width:850px){article{grid-template-areas:"f h" "f s";grid-template-columns:1.55fr minmax(326px,1fr) }}
  main{background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:11px 11px}figure{background:var(--paper);outline:1px solid;outline-offset:4px}header,section{background:var(--paper);padding:18px}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  section{gap:6px}nav{margin-bottom:14px}section>button:last-child{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
