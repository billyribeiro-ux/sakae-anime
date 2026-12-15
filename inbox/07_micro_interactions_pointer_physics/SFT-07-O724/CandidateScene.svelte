<script lang="ts">
  import '@fontsource-variable/inter';
  let guests=$state(7),host=$state(1);
</script>

<main>
<article>
<header>
<b>24</b>
<h1>Mezze</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Mezze">
{#each Array(5) as _,i (i)}
<path d="M{52+i*93} 62V478" stroke-width="57" opacity=".4" stroke="var(--wash)"/>
{/each}<ellipse cx="270" cy="270" rx="75" ry="48" fill="var(--light)"/>
{#each Array(guests) as _,i (i)}
<g transform="rotate({360*i/guests} 270 270)">
 <path d="M223 46Q270 21 317 46" stroke-width="21" stroke={host%guests===i?'var(--key)':'currentColor'}/>
 <g transform="translate(270 116)"><circle r="39" fill="var(--paper)" stroke-width="5"/><circle cx="-9" r="18" fill="var(--wash)"/><circle cx="18" cy="-5" r="11" fill="var(--key)"/></g>
 {#if host%guests===i}<path d="M248 194H292L270 167Z" fill="var(--key)" stroke-width="3"/>{/if}
</g>
{/each}
</svg>
</figure>
<section><h2>Shared plates</h2>

<nav><button disabled={guests<=2} onclick={()=>guests--}>−</button><span>{guests} guests</span><button disabled={guests>=8} onclick={()=>guests++}>+</button></nav>
<button onclick={()=>host=(host+1)%guests}>Move host →</button>
<output>Seat {host%guests+1} of {guests}</output>
</section>
</article>
</main>

<style>
  main {
    --paper:#f6f3ea; --ink:#171a21; --key:#c6361c; --on:#fff6e6; --wash:#f9cc4c; --light:#224fa6;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Inter Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  article{border:2px solid;border-radius:14px;padding:clamp(18px,2.3vw,42px)}header{justify-content:center}h1{color:var(--key)}figure{background:linear-gradient(26deg,var(--soft),transparent)}section{border-block:1px solid var(--line);padding:18px 0}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  nav{align-items:center;gap:12px}nav button{font-size:21px}section>button{background:var(--ink);color:var(--paper)}g{transition:transform .32s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
