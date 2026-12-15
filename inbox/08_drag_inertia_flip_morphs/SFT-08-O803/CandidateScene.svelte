<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  import {prefersReducedMotion} from 'svelte/motion';
  let angle=$state(177),direction=$state(1),running=$state(false);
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
<header><span>◉　Kinetic–03</span><h1>Tick tack</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Tick tack">
{#each Array(2) as _,i (i)}
<g transform="translate({167+i*266} 260) rotate({i?15-angle:angle})">{#each Array(12) as _,j (j)}
<rect x="-14" y="-142" width="28" height="41" transform="rotate({j*30})" fill="var(--key)" stroke-width="3"/>
{/each}<circle r="121" fill={i?"var(--wash)":"var(--key)"} stroke-width="5"/><circle r="48" fill="var(--paper)" stroke-width="7"/><circle cy="-84" r="13" fill="var(--paper)"/></g>
{/each}
</svg>
</figure>
<aside><h2>Gear train</h2>

<output>{Math.floor(angle)}°　{direction>0?'↻':'↺'}</output>
<label>Phase<input type="range" min="0" max="359" step="1" value={angle} oninput={e=>{running=false;angle=+e.currentTarget.value}}/></label>
<nav><button aria-pressed={running} onclick={()=>running=!running}>{running?'Pause':'Run'}</button><button onclick={()=>direction*=-1}>Reverse</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#d2d9d2; --ink:#131b1d; --key:#164351; --on:#f2f2e6; --wash:#c84e32; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"x" "m" "y"}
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
  @media(min-width:870px){article{grid-template-areas:"x m" "x y";grid-template-columns:1.6fr minmax(318px,1fr)}}
  article{padding:clamp(15px,2.5vw,32px);border-radius:20px;background:var(--paper);box-shadow:0 9px 0 var(--line),0 25px 55px #0003}main{background:var(--soft)}figure{background:var(--soft);border-radius:17px}button{border-radius:6px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  output{font:500 clamp(38px,4vw,56px) Georgia}nav button{min-height:57px}svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
