<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const foods=['Pancake', 'Syrup', 'Butter'];
  let order=$state([1, 2, 0, 1, 2]);
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Short stack">
<ellipse cx="270" cy="433" rx="235" ry="58" fill="var(--wash)"/>
{#each order as item,i (i)}
<g transform="translate(270 {377-i*42})">
{#if item===0}<ellipse rx="167" ry="41" fill="#db8a35" stroke-width="4"/> {:else if item===1}<path d="M-150 -14Q0 -41 151 -14L90 16H36Q26 101 9 13H-138Z" fill="#9d4723" stroke-width="3"/> {:else}<path d="M-51 -16L0 -32L52 -14V22H-51Z" fill="#ffe481" stroke-width="4"/>{/if}
</g>
{/each}
</svg>
</figure>
<header>
<b>03</b>
<h1>Short stack</h1>
</header>
<section><h2>Pancake tower</h2>

<output>{order.length} / 8 layers</output>
{#each foods as food,i (food)}
<button disabled={order.length===8} onclick={()=>order.push(i)}>＋　{food}</button>
{/each}
<nav><button disabled={!order.length} onclick={()=>order.pop()}>Undo</button><button disabled={!order.length} onclick={()=>order=[]}>Clear</button></nav>
</section>
</article>
</main>

<style>
  main {
    --paper:#dee3eb; --ink:#19223a; --key:#35386e; --on:#f3f7ff; --wash:#8f94aa; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(315px,1fr) 1.7fr }}
  article{background:var(--soft);padding:clamp(16px,3vw,42px);border-radius:32px}figure{background:var(--paper);border-radius:19px}section{border-top:1px dashed;padding-top:15px}b{transform:rotate(-9deg)}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  section>button{text-align:left;background:var(--soft);padding-left:18px}button:disabled{opacity:.4}
  g{animation:drop .42s cubic-bezier(.28,.77,.22,1.4)}
  @keyframes drop{from{translate:0 -55px;opacity:.25}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
