<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {arc} from 'd3-shape';
  let total=$state(6),pick=$state(1),angle=$state(0);
  let sector=$derived(360/total);
  const piece=(inner:number,outer:number)=>arc()({innerRadius:inner,outerRadius:outer,startAngle:-Math.PI/total,endAngle:Math.PI/total});
</script>

<main>
<article>
<header>
<b>09</b>
<h1>Tart time</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Tart time">
<ellipse cx="270" cy="461" rx="121" ry="30" fill="var(--wash)" stroke-width="6"/>
<rect x="241" y="252" width="58" height="210" fill="var(--wash)" stroke-width="5"/>
<ellipse cx="270" cy="257" rx="247" ry="154" fill="var(--paper)" stroke-width="11"/>
<g transform="translate(270 225) scale(.93 .61) rotate({angle})">
{#each Array(total) as _,i (i)}
<g transform="rotate({i*sector}) translate(0 {pick%total===i?-39:0})">
<path d={piece(0,225)} fill="#ebbd7b" stroke-width="5"/><path d={piece(0,193)} fill="#992244"/>{#each Array(4) as _,j (j)}
<circle cy={-53-j*38} r={11+j*4} fill="#e05363"/>
{/each}
</g>
{/each}
</g>
</svg>
</figure>
<section><h2>Berry tart</h2>

<label>Portions　{total}<input type="range" min="4" max="12" bind:value={total}/></label>
<nav><button onclick={()=>pick=(pick+total-1)%total}>←</button><output>{pick%total+1} / {total}</output><button onclick={()=>pick=(pick+1)%total}>→</button></nav>
<label>Turn plate<input type="range" min="-90" max="90" bind:value={angle}/></label>
</section>
</article>
</main>

<style>
  main {
    --paper:#1b2223; --ink:#f1ead1; --key:#ff6b50; --on:#190f0a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  article{grid-template-areas:"h" "f" "s"}
  @media(min-width:850px){article{grid-template-areas:"h h" "f s";grid-template-columns:1.9fr minmax(315px,1fr) }}
  header{padding-bottom:15px;border-bottom:7px solid;justify-content:space-between}figure{background:radial-gradient(ellipse,var(--soft),transparent 72%)}button{border-radius:36px}section{padding:20px;border-radius:12px;background:var(--soft)}svg{display:block;width:100%;max-height:60dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  g{transition:transform .3s}nav{align-items:center;gap:18px}nav button{font-size:21px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
