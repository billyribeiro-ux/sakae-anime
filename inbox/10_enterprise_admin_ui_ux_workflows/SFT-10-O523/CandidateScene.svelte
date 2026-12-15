<script lang="ts">
  import '@fontsource-variable/newsreader';
  const names=['Linen', 'Warp', 'Silk', 'Knot'];
  let on=$state(names.map(()=>true));
</script>

<main>
<article>
<header><small>Embroidery hoop</small><h1>Thread test</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Thread test">
<g opacity={on[0]?1:0}><circle cx="270" cy="270" r="240" fill="var(--soft)" stroke-width="9"/></g>
<g opacity={on[1]?1:0}>{#each Array(12) as _,i (i)}
<g transform="rotate({i*30.0} 270 270)"><ellipse cx="270" cy="152" rx="43" ry="89" fill="var(--wash)" stroke-width="4"/></g>
{/each}</g>
<g opacity={on[2]?1:0}>{#each Array(12) as _,i (i)}
<g transform="rotate({i*30.0} 270 270)"><path d="M270 270L255 164L270 94L285 164Z" fill="var(--key)"/></g>
{/each}</g>
<g opacity={on[3]?1:0}><circle cx="270" cy="270" r="61" fill="var(--light)" stroke-width="8" stroke-dasharray="7 4"/></g>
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
    --paper:#fcf5eb; --ink:#2d2331; --key:#593367; --on:#fbf2dd; --wash:#e1bf9f; --light:#967650;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   @media(min-width:830px){article{grid-template-columns:minmax(250px,.62fr) 1fr;grid-template-areas:"h h" "c a"}}
   article{gap:10px}header{display:flex;justify-content:space-between;gap:16px;align-items:center;border-block:1px solid;padding:15px 0}figure{border-radius:0 26px 26px 0}footer{padding:16px 0}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}

  output{font:600 14px monospace}section{display:grid;gap:4px}b{float:right}
  section button{display:block;text-align:left;padding-inline:17px}
  g{transition:opacity .3s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
