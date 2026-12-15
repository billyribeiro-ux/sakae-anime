<script lang="ts">
  import '@fontsource-variable/newsreader';
  let x=$state(-54), y=$state(36), step=$state(18);
  const limit=(v:number)=>Math.max(-108,Math.min(108,v));
  const directions=[['↑',0,-1,'Up'],['←',-1,0,'Left'],['→',1,0,'Right'],['↓',0,1,'Down']] as const;
</script>

<main>
<article>
<header><small>Lighting stage</small><h1>Spot mark</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Spot mark">
{#each Array(9) as _,i (i)}
<path d="M{48+i*56} 442L{117+i*38} 102H{118+i*38}" stroke-width="19" stroke="var(--wash)" />
{/each}<path d="M34 442H506" stroke-width="6"/>
<g transform="translate({x} {y})">
<circle cx="270" cy="270" r="160" fill="var(--light)" opacity=".35"/><circle cx="270" cy="270" r="125" fill="var(--key)" stroke-width="3"/><path d="M190 270H350M270 190V350" stroke="var(--on)" stroke-width="4"/>
</g>
<path d="M270 8V532M8 270H532" stroke-dasharray="5 6" opacity=".55"/>
</svg>
</figure>
<footer>

<output>X {x}　Y {y}　/　{!x&&!y?'Centered':'Offset'}</output>
<section>
{#each directions as [arrow,dx,dy,name] (arrow)}
 <button aria-label={name} onclick={()=>{x=limit(x+dx*step);y=limit(y+dy*step)}}>{arrow}</button>
{/each}
<button aria-label="Center" onclick={()=>{x=0;y=0}}>◎</button>
</section>
<nav aria-label="Step">{#each [3,9,18] as s (s)}
 <button aria-pressed={step===s} onclick={()=>step=s}>{s} pt</button>
{/each}</nav>
</footer>
</article>
</main>

<style>
  main {
    --paper:#f3ead9; --ink:#342d28; --key:#82371b; --on:#fff8e5; --wash:#a3ad8f; --light:#c18961;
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
   header{border-bottom:4px double;padding-bottom:16px}figure{border:1px solid;border-radius:4px;box-shadow:8px 8px var(--ink)}button{box-shadow:0 3px var(--ink);border-color:currentColor}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}

  output{text-align:center;font:600 clamp(13px,1.15vw,17px) monospace}
  section{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:min(100%,285px);margin:auto}
  section button{background:var(--soft);font-size:24px;padding:0;min-height:54px;border-radius:18%;box-shadow:0 3px var(--line)}
  section button:first-child{grid-area:1/2}section button:nth-child(2){grid-area:2/1}section button:nth-child(3){grid-area:2/3}section button:nth-child(4){grid-area:3/2}section button:last-child{grid-area:2/2;background:var(--key);color:var(--on)}
  g{transition:transform .24s cubic-bezier(.22,.9,.33,1.22)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
