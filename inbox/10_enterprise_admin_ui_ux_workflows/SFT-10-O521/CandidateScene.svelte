<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const names=['Land', 'Contours', 'River', 'Points'];
  let on=$state(names.map(()=>true));
</script>

<main>
<article>
<header><small>Map separations</small><h1>Topo film</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Topo film">
<g opacity={on[0]?1:0}><path d="M38 298L59 114L326 58L511 253L405 478L231 454Z" fill="var(--wash)"/></g>
<g opacity={on[1]?1:0}>{#each Array(11) as _,i (i)}
<ellipse cx="{285+i*3}" cy="254" rx={202-i*17} ry={157-i*14} transform="rotate({i*7} 285 254)" stroke-width="2"/>
{/each}</g>
<g opacity={on[2]?1:0}><path d="M204 50Q129 201 281 247T346 470" stroke="var(--key)" stroke-width="31"/></g>
<g opacity={on[3]?1:0}><path d="M210 168h25v25h-25Z M305 363h25v25h-25Z M412 197h25v25h-25Z" fill="currentColor"/></g>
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
    --paper:#091a19; --ink:#eff8e6; --key:#66e3ad; --on:#112924; --wash:#2a4c44; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
   @media(min-width:830px){article{grid-template-columns:1fr minmax(280px,.6fr);grid-template-areas:"a a" "h c"}}
   figure svg{max-height:60dvh}figure{border:1px solid var(--line);background:var(--soft)}header{border-bottom:1px solid;padding-bottom:16px}button{border-radius:40px}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}

  output{font:600 14px monospace}section{display:grid;gap:4px}b{float:right}
  section button{display:block;text-align:left;padding-inline:17px}
  g{transition:opacity .3s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
