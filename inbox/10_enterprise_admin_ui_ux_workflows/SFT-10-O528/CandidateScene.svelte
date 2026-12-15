<script lang="ts">
  import '@fontsource-variable/fraunces';
  let levels=$state([4, 3, 8, 3, 4, 3, 8, 3]);
  function rotate(){levels=[...levels.slice(1),levels[0]]}
</script>

<main>
<article>
<header><small>Thread tension</small><h1>Spool rise</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Spool rise">
{#each levels as v,i (i)}<path d="M{40+i*65} {454-46*v}L{40+((i+1)%8)*65} {454-46*levels[(i+1)%8]}" stroke="var(--key)" stroke-width="11"/><circle cx={40+i*65} cy={454-46*v} r="25" fill="var(--ink)" stroke="var(--paper)" stroke-width="6"/>{/each}
</svg>
</figure>
<footer>

<p>Tap to raise · roller height</p>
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
    --paper:#e3e4c7; --ink:#233327; --key:#235542; --wash:#d5923d; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   @media(min-width:830px){article{grid-template-columns:minmax(0,1.75fr) minmax(290px,.88fr);grid-template-areas:"a c" "a h"}}
   main{background-image:radial-gradient(var(--line) .85px,transparent .85px);background-size:18px 18px}footer{background:var(--paper);padding:18px;outline:1px solid}header{text-align:right}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}

  section{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
  section button{min-height:68px;background:linear-gradient(to top,var(--wash) var(--h),transparent 0);color:var(--ink);font:700 17px monospace}
  section button{background:linear-gradient(to top,color-mix(in oklch,var(--key) 25%,var(--paper)) var(--h),transparent 0)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
