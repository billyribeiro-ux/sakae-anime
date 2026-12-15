<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {Tween,prefersReducedMotion} from 'svelte/motion';
  const names=['Landing', 'First cove', 'Rapids', 'Still pool', 'Beach'];
  const route=[[41, 146], [159, 156], [268, 291], [394, 357], [560, 253]];
  const cursor=new Tween(1,{duration:690});
  function hop(i:number){void cursor.set((i+route.length)%route.length,{duration:prefersReducedMotion.current?0:690})}
  function axis(k:number){
   const t=cursor.current,base=Math.floor(t);
   return route[base][k]*(1-t+base)+route[Math.ceil(t)][k]*(t-base);
  }
</script>

<main>
<article>
<header><small>Pathfinder　/　02</small><h1>Backwater</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Backwater">
<path d="M-100 236Q92 28 206 212T433 329T717 210" stroke-width="144" stroke="var(--wash)"/>{#each Array(21) as _,i (i)}
<circle cx={i*31} cy={430+i*19%72} r="17" fill="var(--light)"/>
{/each}
<polyline points={route.join(' ')} stroke="var(--paper)" stroke-width="15"/>
<polyline points={route.join(' ')} stroke="var(--ink)" stroke-dasharray="11 8" stroke-width="5"/>
{#each route as p,i (i)}
 <circle cx={p[0]} cy={p[1]} r="12" fill="var(--paper)" stroke-width="5"/>
{/each}
<g transform="translate({axis(0)} {axis(1)})">
 <path d="M0 0Q-74 -91 0 -91Q74 -91 0 0Z" fill="var(--key)" stroke="var(--paper)" stroke-width="5"/>
 <circle cy="-57" r="13" fill="var(--on)" stroke="none"/>
</g>
</svg>
<figcaption>Canoe run</figcaption>
</figure>
<section>

<small>Stop {cursor.target+1} / {route.length}</small>
<output>{names[cursor.target]}</output>
<nav><button onclick={()=>hop(cursor.target-1)}>← Back</button><button onclick={()=>hop(cursor.target+1)}>Next →</button></nav>
<label>Jump to stop<input type="range" min="0" max={route.length-1} value={cursor.target} oninput={e=>hop(+e.currentTarget.value)}/></label>
</section>
</article>
</main>

<style>
  main {
    --paper:#0c1624; --ink:#e4eeff; --key:#9cd8ff; --on:#17172a; --wash:#34539f; --light:#bbeaed;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "c" "f";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
  article>*{min-width:0}
  header{grid-area:h}
  small{font:650 clamp(11px,1.1vw,16px)/1.4 monospace;letter-spacing:.11em;text-transform:uppercase}
  h1{font-size:clamp(38px,5vw,76px);margin-top:.18em}
  figure{grid-area:f;margin:0}
  figcaption{font:italic clamp(16px,1.6vw,26px)/1.3 Georgia;text-align:center;padding:10px}
  svg{display:block;width:100%;max-height:70dvh;animation:rise 1.35s cubic-bezier(.16,.7,.22,1) both}
  @keyframes rise{from{transform:translateY(21px) scale(.91);opacity:.1}}
  section{grid-area:c;display:grid;gap:14px}
  button{font-weight:600;transition:.2s;min-height:48px;padding:.5em .7em}
  button:active{transform:scale(.98)}
  @media(min-width:870px){article{grid-template-areas:"h c" "f f";grid-template-columns:1fr 1fr}}
  header{border-left:12px solid;padding-left:18px}article{gap:12px}svg{max-height:50dvh}figure{background:linear-gradient(90deg,var(--soft),var(--paper),var(--soft))}button{border-radius:8px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  output{font:500 clamp(27px,3.3vw,47px) Georgia}nav button:last-child{background:var(--key);color:var(--on)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
