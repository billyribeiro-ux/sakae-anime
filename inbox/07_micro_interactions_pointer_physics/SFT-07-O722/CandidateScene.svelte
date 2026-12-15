<script lang="ts">
  import '@fontsource-variable/fraunces';
  let guests=$state(5),host=$state(1);
</script>

<main>
<article>
<header>
<b>22</b>
<h1>Chopsticks</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Chopsticks">
<path d="M0 0H540V540H0Z" fill="#852633"/>
{#each Array(11) as _,j (j)}
 <path d="M{j*52} 0V540M0 {j*52}H540" stroke="#e58a70" stroke-width="19" opacity=".31"/>
{/each}
<circle cx="270" cy="270" r="197" fill="var(--soft)" stroke-width="13"/>
<rect x="215" y="215" width="110" height="110" rx="18" fill="var(--key)"/>
<path d="M237 285Q269 237 303 285" stroke-width="8" stroke="var(--on)"/>
{#each Array(guests) as _,i (i)}
<g transform="rotate({360*i/guests} 270 270)">
 <path d="M223 46Q270 21 317 46" stroke-width="21" stroke={host%guests===i?'var(--key)':'currentColor'}/>
 <g transform="translate(270 116)"><circle r="46" fill="var(--light)" stroke-width="6"/><path d="M-43 -28L41 21M-39 -41L49 11" stroke-width="6"/></g>
 {#if host%guests===i}<path d="M248 194H292L270 167Z" fill="var(--key)" stroke-width="3"/>{/if}
</g>
{/each}
</svg>
</figure>
<section><h2>Ramen supper</h2>

<nav><button disabled={guests<=2} onclick={()=>guests--}>−</button><span>{guests} guests</span><button disabled={guests>=8} onclick={()=>guests++}>+</button></nav>
<button onclick={()=>host=(host+1)%guests}>Move host →</button>
<output>Seat {host%guests+1} of {guests}</output>
</section>
</article>
</main>

<style>
  main {
    --paper:#102f29; --ink:#f4f0cb; --key:#c7e66d; --on:#203125; --light:#f9b281;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  article{grid-template-areas:"h" "f" "s"}
  @media(min-width:850px){article{grid-template-areas:"h h" "s f";grid-template-columns:minmax(290px,1fr) 2fr }}
  article{gap:18px}header{border-block:1px solid;justify-content:center;padding:15px 0}b{order:2;border-radius:40px}figure{background:var(--soft);border:1px solid var(--line)}section{padding:10px}button{border-radius:45px}svg{display:block;width:100%;max-height:60dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  nav{align-items:center;gap:12px}nav button{font-size:21px}section>button{background:var(--ink);color:var(--paper)}g{transition:transform .32s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
