<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import {arc} from 'd3-shape';
  let total=$state(9),pick=$state(1),angle=$state(0);
  let sector=$derived(360/total);
  const piece=(inner:number,outer:number)=>arc()({innerRadius:inner,outerRadius:outer,startAngle:-Math.PI/total,endAngle:Math.PI/total});
</script>

<main>
<article>
<header>
<b>06</b>
<h1>Pomelo</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Pomelo">
<g transform="translate(270 270) rotate({angle})">
{#each Array(total) as _,i (i)}
<g transform="rotate({i*sector}) translate(0 {pick%total===i?-39:0})">
<path d={piece(0,212)} fill="#f4bb53" stroke-width="5"/><path d={piece(27,181)} fill="#e46747" stroke="#fff0bb" stroke-width="13"/><ellipse cy="-125" rx="7" ry="16" fill="#ffefad"/>
</g>
{/each}
</g>
</svg>
</figure>
<section><h2>Citrus fruit</h2>

<label>Portions　{total}<input type="range" min="4" max="12" bind:value={total}/></label>
<nav><button onclick={()=>pick=(pick+total-1)%total}>←</button><output>{pick%total+1} / {total}</output><button onclick={()=>pick=(pick+1)%total}>→</button></nav>
<label>Turn plate<input type="range" min="-90" max="90" bind:value={angle}/></label>
</section>
</article>
</main>

<style>
  main {
    --paper:#252320; --ink:#eadfcd; --key:#e7b870; --on:#28221b; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(305px,1fr) 1.7fr }}
  header{border-block:3px double;padding:12px 0}section{border-bottom:2px solid;padding-bottom:16px}figure{background:radial-gradient(circle,var(--soft) 57%,transparent 57.1%)}b,button{border-radius:48px}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  g{transition:transform .3s}nav{align-items:center;gap:18px}nav button{font-size:21px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
