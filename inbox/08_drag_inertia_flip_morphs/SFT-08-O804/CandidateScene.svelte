<script lang="ts">
  import '@fontsource-variable/archivo';
  import type {Attachment} from 'svelte/attachments';
  import {prefersReducedMotion} from 'svelte/motion';
  let angle=$state(206),direction=$state(1),running=$state(false);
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
<header><span>◉　Kinetic–04</span><h1>Rail cam</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Rail cam">
<circle cx="175" cy="260" r="127" fill="var(--wash)" stroke-width="8"/><path d="M278 190H590M278 330H590" stroke-width="11"/><path d="M{175+99*Math.cos(angle*.017453)} {260+99*Math.sin(angle*.017453)}L{429+91*Math.cos(angle*.017453)} 260" stroke-width="24"/><rect x={394+91*Math.cos(angle*.017453)} y="205" width="70" height="110" fill="var(--light)" stroke-width="7"/>
</svg>
</figure>
<aside><h2>Piston illustration</h2>

<output>{Math.floor(angle)}°　{direction>0?'↻':'↺'}</output>
<label>Phase<input type="range" min="0" max="359" step="1" value={angle} oninput={e=>{running=false;angle=+e.currentTarget.value}}/></label>
<nav><button aria-pressed={running} onclick={()=>running=!running}>{running?'Pause':'Run'}</button><button onclick={()=>direction*=-1}>Reverse</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#1a1919; --ink:#f6f4ec; --key:#eef654; --on:#1a1616; --wash:#5e51e1; --light:#f35a33;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"x m" "x y";grid-template-columns:1.8fr minmax(300px,1fr)}}
  article{border:1px solid;padding:clamp(14px,2vw,35px);outline:6px solid var(--line)}figure{background:var(--soft)}h2{border-bottom:1px solid;padding-bottom:12px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  output{font:500 clamp(38px,4vw,56px) Georgia}nav button{min-height:57px}svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
