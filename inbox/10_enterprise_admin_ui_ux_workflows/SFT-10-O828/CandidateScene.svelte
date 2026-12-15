<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const vertices=Array.from({length:841},(_,i)=>{
   const t=i*Math.PI/420;
   return [Math.cos(t)*(.95+.31*Math.cos(21*t)),Math.sin(t)*(.95+.31*Math.cos(21*t)),.31*Math.sin(21*t)];
  });
  let az=$state(55),el=$state(21),depth=$state(.76);
  let projected=$derived(vertices.map(([x,y,z])=>{
   const a=az*Math.PI/180,b=el*Math.PI/180;
   const u=x*Math.cos(a)+z*Math.sin(a),w=z*Math.cos(a)-x*Math.sin(a);
   const scale=158/(1+depth*(w*Math.cos(b)+y*Math.sin(b))*.31);
   return [300+u*scale,260+(y*Math.cos(b)-w*Math.sin(b))*scale];
  }));
</script>

<main>
<article>
<header><span>◉　Flight–28</span><h1>Filament</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Filament">
<polyline points={projected.join(' ')} stroke-width="3" stroke="var(--key)" stroke-linejoin="round"/>
{#each projected as p,i (i)}
 {#if i%21===0}
  <circle cx={p[0]} cy={p[1]} r="4" fill="currentColor"/>
 {/if}
{/each}
</svg>
</figure>
<aside><h2>Flux tube</h2>

<label>Azimuth {az}°<input type="range" min="-180" max="180" bind:value={az}/></label>
<label>Tilt {el}°<input type="range" min="-90" max="90" bind:value={el}/></label>
<label>Depth<input type="range" min="0" max="1" step=".01" bind:value={depth}/></label>
<button onclick={()=>{az=55;el=21;depth=.76}}>Reset orientation</button>
</aside>
</article>
</main>

<style>
  main {
    --paper:#1b2223; --ink:#f1ead1; --key:#ff6b50; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  article{padding:clamp(15px,2.5vw,32px);border-radius:20px;background:var(--paper);box-shadow:0 9px 0 var(--line),0 25px 55px #0003}main{background:var(--soft)}figure{background:var(--soft);border-radius:17px}button{border-radius:6px}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  label{font:600 14px monospace}button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
