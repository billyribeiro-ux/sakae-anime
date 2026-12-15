<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type {Attachment} from 'svelte/attachments';
  import {prefersReducedMotion} from 'svelte/motion';
  let angle=$state(61),direction=$state(1),running=$state(false);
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
<header><span>◉　Kinetic–06</span><h1>Helix</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Helix">
{#each Array(17) as _,i (i)}
<path d="M{300+176*Math.sin(i*.42+angle*.01745)} {24+i*29}H{300-176*Math.sin(i*.42+angle*.01745)}" stroke-width="8" stroke="var(--wash)"/><circle cx={300+176*Math.sin(i*.42+angle*.01745)} cy={24+i*29} r="13" fill="var(--key)"/><circle cx={300-176*Math.sin(i*.42+angle*.01745)} cy={24+i*29} r="13" fill="var(--light)"/>
{/each}
</svg>
</figure>
<aside><h2>Twisted ladder</h2>

<output>{Math.floor(angle)}°　{direction>0?'↻':'↺'}</output>
<label>Phase<input type="range" min="0" max="359" step="1" value={angle} oninput={e=>{running=false;angle=+e.currentTarget.value}}/></label>
<nav><button aria-pressed={running} onclick={()=>running=!running}>{running?'Pause':'Run'}</button><button onclick={()=>direction*=-1}>Reverse</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#f2e3ed; --ink:#4a2244; --key:#7f2a5e; --on:#fef2df; --wash:#c68e8c; --light:#af9cb9;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  svg{display:block;width:100%;max-height:58dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"m m" "x y";grid-template-columns:1.85fr minmax(305px,1fr)}}
  header{display:flex;align-items:center;gap:24px;justify-content:center}article{gap:8px}figure{background:linear-gradient(130deg,var(--soft),transparent);clip-path:polygon(8% 0,100% 0,100% 92%,92% 100%,0 100%,0 8%)}aside{padding:18px}button{border-radius:34px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  output{font:500 clamp(38px,4vw,56px) Georgia}nav button{min-height:57px}svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
