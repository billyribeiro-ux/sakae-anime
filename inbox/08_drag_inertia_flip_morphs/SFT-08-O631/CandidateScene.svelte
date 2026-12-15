<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {makeNoise2D} from 'open-simplex-noise';
  let seed=$state(631),scale=$state(52),rough=$state(71);
  let sample=$derived(makeNoise2D(seed));
  function field(x:number,y:number){return sample(x/scale,y/scale)*rough}
</script>

<main>
<article>
<header><small>Sanctuary　/　31</small><h1>Kelp bed</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Kelp bed">
{#each Array(36) as _,i (i)}
<path d="M{i*17} 505q{field(i*13,3)} -103 0 -199t{field(i*21,131)} {-125+field(i*5,12)}" stroke={i%2?"var(--key)":"var(--wash)"} stroke-width={9+i%9} stroke-linecap="round"/>
{/each}
</svg>
<figcaption>Underwater fronds</figcaption>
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
    --paper:#f1eee3; --ink:#25271f; --key:#972d24; --on:#fbeed4; --wash:#99aba4; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"h f" "c f";grid-template-columns:minmax(300px,1fr) 1.6fr}}
  main{background-image:repeating-linear-gradient(90deg,transparent 0 94px,var(--line) 94px 95px)}header,section{background:var(--paper);padding:16px}figure{background:var(--paper);outline:1px solid;outline-offset:2px}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  button{color:var(--on);background:var(--key);font:600 16px monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
