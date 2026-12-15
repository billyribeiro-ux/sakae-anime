<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type {Attachment} from 'svelte/attachments';
  import {prefersReducedMotion} from 'svelte/motion';
  let angle=$state(32),direction=$state(1),running=$state(false);
  const track:Attachment<SVGSVGElement>=()=>{
   let id=0,last=0;
   running=!prefersReducedMotion.current;
   function tick(t:number){
    if(running&&last)angle=(angle+360+direction*Math.min(45,t-last)*.044)%360;
    last=t;
    id=requestAnimationFrame(tick);
   }
   id=requestAnimationFrame(tick);
   return ()=>cancelAnimationFrame(id);
  };
</script>

<main>
<article>
<header><span>◉　Kinetic–05</span><h1>Counter</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Counter">
<rect x="23" y="134" width="554" height="252" rx="23" fill="currentColor"/>{#each Array(3) as _,i (i)}
<g transform="translate({139+i*162} 260)"><rect x="-71" y="-89" width="142" height="178" rx="13" fill="var(--ink)" stroke-width="4"/><text y="45" style="font-size:129px;fill:var(--paper)">{String(Math.floor(angle)).padStart(3,"0")[i]}</text><path d="M-71 0H71" stroke-width="5"/></g>
{/each}
</svg>
</figure>
<aside><h2>Flip calendar</h2>

<output>{Math.floor(angle)}°　{direction>0?'↻':'↺'}</output>
<label>Phase<input type="range" min="0" max="359" step="1" value={angle} oninput={e=>{running=false;angle=+e.currentTarget.value}}/></label>
<nav><button aria-pressed={running} onclick={()=>running=!running}>{running?'Pause':'Run'}</button><button onclick={()=>direction*=-1}>Reverse</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#061a21; --ink:#f8eed2; --key:#f48a52; --on:#190e0e; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"m" "x" "y"}
  article>*{min-width:0}
  header{grid-area:m}
  h1{font-size:clamp(35px,4.8vw,68px);margin-top:.2em}
  span,h2{font:650 clamp(12px,1.12vw,17px)/1.3 monospace;letter-spacing:.085em;text-transform:uppercase;margin:0}
  figure{grid-area:x;margin:0;display:grid;place-items:center;overflow:hidden}
  svg{display:block;width:100%;max-height:75dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"x y" "x m";grid-template-columns:1.7fr minmax(300px,1fr)}}
  header{text-align:right}figure{background:radial-gradient(circle,var(--soft) 62%,transparent 62.2%)}aside{border-block:1px solid;padding:15px 0}button{box-shadow:0 3px var(--line)}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}text{fill:currentColor;stroke:none;text-anchor:middle;font:600 21px monospace}
  output{font:500 clamp(38px,4vw,56px) Georgia}nav button{min-height:57px}svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
