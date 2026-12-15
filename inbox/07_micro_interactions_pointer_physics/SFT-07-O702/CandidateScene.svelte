<script lang="ts">
  import '@fontsource-variable/fraunces';
  const foods=['Bread', 'Lettuce', 'Cheddar'];
  let order=$state([0, 1, 2, 0, 1]);
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Clubhouse">
<path d="M54 399Q277 358 486 399L408 469H141Z" fill="#d48339" stroke-width="5"/>
{#each order as item,i (i)}
<g transform="translate(270 {377-i*42})">
{#if item===0}<rect x="-166" y="-22" width="332" height="47" rx="17" fill="#ffbf65" stroke-width="4"/> {:else if item===1}<path d="M-178 -7q30 -36 60 0t60 0t60 0t60 0t60 0t60 0V18H-178Z" fill="#659741" stroke-width="3"/> {:else}<path d="M-151 -20H168V11L108 38L33 19H-151Z" fill="#ffc83d" stroke-width="4"/>{/if}
</g>
{/each}
</svg>
</figure>
<header>
<b>02</b>
<h1>Clubhouse</h1>
</header>
<section><h2>Picnic sandwich</h2>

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
    --paper:#e3e4c7; --ink:#233327; --key:#235542; --on:#f8f8e1; --wash:#d5923d; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(320px,1fr) 1.6fr }}
  article{background:var(--paper);padding:clamp(18px,3vw,42px);box-shadow:0 32px 65px #0003;border-radius:6px}main{background:linear-gradient(-36deg,var(--wash),var(--soft))}h1{font-style:italic}figure{border:1px solid var(--line)}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  section>button{text-align:left;background:var(--soft);padding-left:18px}button:disabled{opacity:.4}
  g{animation:drop .42s cubic-bezier(.28,.77,.22,1.4)}
  @keyframes drop{from{translate:0 -55px;opacity:.25}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
