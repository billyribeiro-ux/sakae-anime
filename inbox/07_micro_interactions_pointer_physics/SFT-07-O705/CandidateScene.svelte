<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const foods=['Mochi', 'Melon', 'Cherry'];
  let order=$state([0, 1, 2, 0, 1]);
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Candy pole">
<path d="M270 26V512" stroke="#c4915b" stroke-width="18" stroke-linecap="round"/>
{#each order as item,i (i)}
<g transform="translate(270 {377-i*42})">
{#if item===0}<ellipse rx="62" ry="30" fill="#fff6db" stroke-width="4"/> {:else if item===1}<path d="M-45 -22H45L72 0L45 22H-45L-72 0Z" fill="#96c977" stroke-width="4"/> {:else}<circle r="29" fill="#e74253" stroke-width="4"/>{/if}
</g>
{/each}
</svg>
</figure>
<header>
<b>05</b>
<h1>Candy pole</h1>
</header>
<section><h2>Festival skewer</h2>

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
    --paper:#091a19; --ink:#eff8e6; --key:#66e3ad; --on:#112924; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  main{background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:11px 11px}figure{background:var(--paper);outline:1px solid;outline-offset:4px}header,section{background:var(--paper);padding:18px}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  section>button{text-align:left;background:var(--soft);padding-left:18px}button:disabled{opacity:.4}
  g{animation:drop .42s cubic-bezier(.28,.77,.22,1.4)}
  @keyframes drop{from{translate:0 -55px;opacity:.25}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
