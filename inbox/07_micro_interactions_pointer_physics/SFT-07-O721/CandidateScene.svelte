<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let guests=$state(4),host=$state(1);
</script>

<main>
<article>
<header>
<b>21</b>
<h1>High noon</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="High noon">
<circle cx="270" cy="270" r="208" fill="var(--wash)"/>{#each Array(6) as _,i (i)}
<g transform="rotate({i*60.0} 270 270)"><ellipse cx="270" cy="234" rx="17" ry="32" fill="var(--light)"/></g>
{/each}
{#each Array(guests) as _,i (i)}
<g transform="rotate({360*i/guests} 270 270)">
 <path d="M223 46Q270 21 317 46" stroke-width="21" stroke={host%guests===i?'var(--key)':'currentColor'}/>
 <g transform="translate(270 116)"><circle r="43" fill="var(--paper)" stroke-width="5"/><circle r="29"/></g>
 {#if host%guests===i}<path d="M248 194H292L270 167Z" fill="var(--key)" stroke-width="3"/>{/if}
</g>
{/each}
</svg>
</figure>
<section><h2>Garden lunch</h2>

<nav><button disabled={guests<=2} onclick={()=>guests--}>−</button><span>{guests} guests</span><button disabled={guests>=8} onclick={()=>guests++}>+</button></nav>
<button onclick={()=>host=(host+1)%guests}>Move host →</button>
<output>Seat {host%guests+1} of {guests}</output>
</section>
</article>
</main>

<style>
  main {
    --paper:#160f12; --ink:#fff1c8; --key:#ff6944; --on:#180d0b; --wash:#562632; --light:#f4c366;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  header{padding-bottom:15px;border-bottom:7px solid;justify-content:space-between}figure{background:radial-gradient(ellipse,var(--soft),transparent 72%)}button{border-radius:36px}section{padding:20px;border-radius:12px;background:var(--soft)}svg{display:block;width:100%;max-height:60dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  nav{align-items:center;gap:12px}nav button{font-size:21px}section>button{background:var(--ink);color:var(--paper)}g{transition:transform .32s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
