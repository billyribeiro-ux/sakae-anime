<script lang="ts">
  import '@fontsource-variable/archivo';
  let levels=$state([4, 1, 4, 5, 4, 1, 4, 5]);
  function rotate(){levels=[...levels.slice(1),levels[0]]}
</script>

<main>
<article>
<header><small>Organ voicing</small><h1>Reed bank</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Reed bank">
{#each levels as v,i (i)}<g transform="translate({42+i*58} 463)">
<rect y={-66-v*43} width="49" height={71+v*43} fill={i%2?'var(--wash)':'var(--key)'} stroke-width="3"/>
<path d="M6 -46H43M24 6V48" stroke-width="11"/></g>{/each}
</svg>
</figure>
<footer>

<p>Tap to raise · pipe length</p>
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
    --paper:#fb5a23; --ink:#1b1312; --key:#1d1917; --wash:#ff9a22; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,68px)}
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"h" "c" "a"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:830px){article{grid-template-columns:minmax(300px,1fr) minmax(0,1.8fr);grid-template-areas:"c a" "h a"}}
   header{border-bottom:4px double;padding-bottom:16px}figure{border:1px solid;border-radius:4px;box-shadow:8px 8px var(--ink)}button{box-shadow:0 3px var(--ink);border-color:currentColor}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}

  section{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
  section button{min-height:68px;background:linear-gradient(to top,var(--wash) var(--h),transparent 0);color:var(--ink);font:700 17px monospace}
  section button{background:linear-gradient(to top,color-mix(in oklch,var(--key) 25%,var(--paper)) var(--h),transparent 0)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
