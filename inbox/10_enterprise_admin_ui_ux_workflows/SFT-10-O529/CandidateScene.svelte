<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let levels=$state([4, 4, 2, 6, 8, 8, 6, 2]);
  function rotate(){levels=[...levels.slice(1),levels[0]]}
</script>

<main>
<article>
<header><small>Wire forming</small><h1>Interval</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Interval">
{#each levels as v,i (i)}<ellipse cx="270" cy="270" rx={65+v*21} ry={95+i*20} transform="rotate({i*22.5} 270 270)" stroke-width="7" stroke={i%2?'var(--key)':'currentColor'}/>{/each}
</svg>
</figure>
<footer>

<p>Tap to raise · bend radius</p>
<section>
 {#each levels as v,i (i)}
  <button aria-label={'Step '+(i+1)+', level '+v} style:--h={v/8*100+'%'} onclick={()=>levels[i]=v%8+1}>{v}</button>
 {/each}
</section>
<nav><button onclick={rotate}>Shift ←</button><button onclick={()=>levels=levels.toReversed()}>Reverse</button></nav>
</footer>
</article>
</main>

<style>
  main {
    --paper:#dee3eb; --ink:#19223a; --key:#35386e; --wash:#8f94aa; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,68px)}
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"h" "a" "c"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:830px){article{grid-template-columns:minmax(0,1.5fr) minmax(316px,1fr);grid-template-areas:"a h" "a c"}}
   footer{padding:clamp(18px,2vw,36px);border-radius:26px;background:var(--soft);box-shadow:0 2px 0 var(--line),0 20px 40px #0001}
   figure{border-radius:8%}small{color:var(--key)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}

  section{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
  section button{min-height:68px;background:linear-gradient(to top,var(--wash) var(--h),transparent 0);color:var(--ink);font:700 17px monospace}
  section button{background:linear-gradient(to top,color-mix(in oklch,var(--key) 25%,var(--paper)) var(--h),transparent 0)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
