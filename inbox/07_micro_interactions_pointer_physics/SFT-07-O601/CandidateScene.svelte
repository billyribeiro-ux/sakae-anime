<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {Tween,prefersReducedMotion} from 'svelte/motion';
  const names=['Gate', 'Bench', 'Lookout', 'Falls', 'Saddle'];
  const route=[[61, 151], [207, 194], [352, 118], [470, 240], [198, 411]];
  const cursor=new Tween(1,{duration:690});
  function hop(i:number){void cursor.set((i+route.length)%route.length,{duration:prefersReducedMotion.current?0:690})}
  function axis(k:number){
   const t=cursor.current,base=Math.floor(t);
   return route[base][k]*(1-t+base)+route[Math.ceil(t)][k]*(t-base);
  }
</script>

<main>
<article>
<header><small>Pathfinder　/　01</small><h1>Balcony</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Balcony">
{#each Array(15) as _,i (i)}
<path d="M{i*22} 0Q{431+i*7} 241 {72+i*27} 500" stroke="var(--wash)" stroke-width="13"/>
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
<figcaption>Cliff walk</figcaption>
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
    --paper:#102f29; --ink:#f4f0cb; --key:#c7e66d; --on:#203125; --wash:#317869; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"f c" "f h";grid-template-columns:2fr minmax(300px,1fr)}}
  small{background:var(--key);color:var(--on);padding:6px}header{border-bottom:8px solid;padding-bottom:14px}figure{background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:12px 12px}button{border-width:2px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  output{font:500 clamp(27px,3.3vw,47px) Georgia}nav button:last-child{background:var(--key);color:var(--on)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
