<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let frame=$state(7);
  let ghost=$state(true);
  let samples=$derived(Array.from({length:ghost?5:1},(_,i)=>((frame-(ghost?4-i:0)*4+60)%60)/60));
</script>

<main>
<article>
<header><small>Frame stepping</small><h1>Arc study</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Arc study">
{#each samples as t,i (i)}
 <g opacity={(i+1)/samples.length}>
<g transform="translate({53+435*t} {450-1390*t*(1-t)}) rotate({t*400})"><rect x="-43" y="-43" width="86" height="86" rx="14" fill="var(--key)" stroke-width="4"/><path d="M-27 0H27M0 -27V27" stroke="var(--on)" stroke-width="6"/></g>
 </g>
{/each}
</svg>
</figure>
<footer>

<label>Frame　{frame+1} / 60<input type="range" min="0" max="59" bind:value={frame}/></label>
<nav><button aria-label="Previous" onclick={()=>frame=(frame+59)%60}>−1</button><button aria-label="Next" onclick={()=>frame=(frame+1)%60}>+1</button></nav>
<button aria-pressed={ghost} onclick={()=>ghost=!ghost}>Onion skin {ghost?'on':'off'}</button>
</footer>
</article>
</main>

<style>
  main {
    --paper:#e2e6df; --ink:#172535; --key:#14479a; --on:#eff8ff; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,68px)}
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"a" "h" "c"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:830px){article{grid-template-columns:minmax(316px,1fr) minmax(0,1.5fr);grid-template-areas:"h a" "c a"}}
   main{background:linear-gradient(130deg,var(--paper) 60%,var(--soft) 60%)}figure{border:2px solid;border-radius:48% 48% 0 0}footer{padding-top:18px;border-top:2px solid}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}

  label{font:600 18px monospace}input{display:block;margin-top:12px}nav button{font:600 25px monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
