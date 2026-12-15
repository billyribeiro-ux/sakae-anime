<script lang="ts">
  import '@fontsource-variable/archivo';
  import {makeNoise2D} from 'open-simplex-noise';
  let seed=$state(632),scale=$state(52),rough=$state(71);
  let sample=$derived(makeNoise2D(seed));
  function field(x:number,y:number){return sample(x/scale,y/scale)*rough}
</script>

<main>
<article>
<header><small>Sanctuary　/　32</small><h1>Boulder</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Boulder">
{#each Array(12) as _,i (i)}
<polygon points={Array.from({length:96},(_,j)=>{
 const a=j*Math.PI/48,r=185-i*12+field(Math.cos(a)*94,Math.sin(a)*94)*.44;
 return [300+r*1.16*Math.cos(a),250+r*Math.sin(a)]
}).join(' ')} fill={i%3?'var(--wash)':'var(--key)'} stroke-width="3"/>
{/each}
</svg>
<figcaption>Weathered rock</figcaption>
</figure>
<section>

<button onclick={()=>seed++}>New field　{seed}</button>
<label>Wavelength<input type="range" min="14" max="151" bind:value={scale}/></label>
<label>Amplitude<input type="range" min="10" max="90" bind:value={rough}/></label>
</section>
</article>
</main>

<style>
  main {
    --paper:#2425ce; --ink:#fdf9dc; --key:#e4fb51; --on:#0f121a; --wash:#131583; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "f" "c";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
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
  @media(min-width:870px){article{grid-template-areas:"h f" "c f";grid-template-columns:minmax(292px,1fr) 1.8fr}}
  main{background:repeating-linear-gradient(0deg,var(--paper) 0 30px,var(--line) 30px 31px)}figure{background:var(--soft);border:10px solid var(--paper);box-shadow:0 18px 30px #0003;transform:rotate(1deg)}section{background:var(--paper);padding:18px}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  button{color:var(--on);background:var(--key);font:600 16px monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
