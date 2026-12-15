<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const names=['Twilight', 'Globe', 'Dunes', 'Waves'];
  let on=$state(names.map(()=>true));
</script>

<main>
<article>
<header><small>Scenic backdrops</small><h1>Night wash</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Night wash">
<g opacity={on[0]?1:0}><rect width="540" height="540" fill="var(--wash)"/></g>
<g opacity={on[1]?1:0}><circle cx="190" cy="169" r="125" fill="var(--light)" stroke="none"/></g>
<g opacity={on[2]?1:0}><path d="M0 250Q300 156 540 340V540H0Z" fill="var(--key)"/></g>
<g opacity={on[3]?1:0}>{#each Array(8) as _,i (i)}
<path d="M0 {408+i*16}Q250 {296+i*27} 540 {367+i*19}" stroke="var(--on)" stroke-width="6"/>
{/each}</g>
</svg>
</figure>
<footer>

<output>{on.filter(Boolean).length} / {names.length} plates</output>
<section>
 {#each names as name,i (name)}
  <button aria-pressed={on[i]} onclick={()=>on[i]=!on[i]}>{name}<b>{on[i]?'●':'○'}</b></button>
 {/each}
</section>
<nav>
 <button onclick={()=>on=on.map((_,i)=>!i)}>Base</button>
 <button onclick={()=>on=on.map(()=>true)}>Restore</button>
</nav>
</footer>
</article>
</main>

<style>
  main {
    --paper:#1b2223; --ink:#f1ead1; --key:#ff6b50; --on:#190f0a; --wash:#4d5e64; --light:#e9c889;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   @media(min-width:830px){article{grid-template-columns:minmax(290px,1fr) minmax(0,1.6fr);grid-template-areas:"h a" "c a"}}
   article{border:1px solid var(--line);padding:clamp(16px,3vw,40px);background:var(--paper);border-radius:24px}main{background:var(--soft)}figure{background:linear-gradient(35deg,var(--soft),transparent);border-radius:48%}button{border-radius:9px}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}

  output{font:600 14px monospace}section{display:grid;gap:4px}b{float:right}
  section button{display:block;text-align:left;padding-inline:17px}
  g{transition:opacity .3s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
