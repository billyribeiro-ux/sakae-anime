<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {Tween,prefersReducedMotion} from 'svelte/motion';
  import {linear} from 'svelte/easing';
  import type {Attachment} from 'svelte/attachments';
  const route="M88 265Q68 92 299 92H427Q535 92 505 206L454 390Q430 476 300 395L190 338Q91 327 88 265Z";
  let count=$state(2);
  let track=$state.raw<SVGPathElement>();
  const capture:Attachment<SVGPathElement>=node=>{track=node;return ()=>{track=undefined}};
  const phase=new Tween(0.29,{duration:4800,easing:linear});
  function place(t:number){
   if(!track)return 'translate(300 260)';
   const size=track.getTotalLength(),s=t%1*size;
   const p=track.getPointAtLength(s),q=track.getPointAtLength((s+2)%size);
   return 'translate('+p.x+' '+p.y+') rotate('+Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI+')';
  }
  async function play(){
   await phase.set(0,{duration:0});
   await phase.set(1,{duration:prefersReducedMotion.current?0:4800});
  }
</script>

<main>
<article>
<header><span>◉　Metro–28</span><h1>Skate park</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Skate park">
<path d="M0 372L600 133V520H0Z" fill="var(--soft)"/>{#each Array(5) as _,i (i)}
{#each Array(4) as _,j (j)}
<rect x={232+i*27} y={173+j*27} width="27" height="27" fill={(i+j)%2?"currentColor":"var(--paper)"}/>
{/each}
{/each}
<path d={route} stroke="var(--wash)" stroke-width="35" stroke-linejoin="round" {@attach capture}/>
<path d={route} stroke-width="3" stroke-dasharray="11 9"/>
{#each Array(count) as _,i (i)}
<g transform={place(phase.current+i/count)}>
<rect x="-35" y="-17" width="70" height="34" fill="var(--light)" stroke-width="4"/><path d="M-35 -21H-11M-35 21H-11M12 -21H36M12 21H36" stroke-width="10"/>
</g>
{/each}
</svg>
</figure>
<aside><h2>Racing cart</h2>

<label>Vehicles · {count}<input type="range" min="1" max="4" bind:value={count}/></label>
<label>Loop · {Math.round(phase.current*100)}%<input type="range" value={phase.current*100} oninput={e=>void phase.set(+e.currentTarget.value/100,{duration:0})}/></label>
<button onclick={play}>▶　One lap</button>
</aside>
</article>
</main>

<style>
  main {
    --paper:#fcf5eb; --ink:#2d2331; --key:#593367; --wash:#e1bf9f; --light:#967650;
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
  @media(min-width:870px){article{grid-template-areas:"x m" "x y";grid-template-columns:1.72fr minmax(284px,1fr)}}
  figure{border:1px solid var(--line);background:repeating-linear-gradient(0deg,var(--paper) 0 23px,var(--line) 23px 24px)}header{padding-top:14px;border-top:8px solid}h1{color:var(--key)}aside{border-bottom:1px dashed;padding-bottom:20px}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  button{background:var(--ink);color:var(--paper);min-height:59px}label{font:600 14px monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
