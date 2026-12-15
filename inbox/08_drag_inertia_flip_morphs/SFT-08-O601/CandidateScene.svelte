<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {interpolateLab} from 'd3';
  let time=$state(7),haze=$state(false);
  let light=$derived(Math.max(0,Math.sin((time-5)*Math.PI/14)));
  const sky=interpolateLab('#131148','#ff9875');
</script>

<main>
<article>
<header><small>Sanctuary　/　01</small><h1>River gate</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="River gate">
<rect width="600" height="500" fill={sky(light)} stroke="none"/>
{#each Array(55) as _,i (i)}
 <circle cx={i*193%600} cy={i*i*27%324} r={1+i%3} stroke="none" fill="white" opacity={1-light}/>
{/each}
<circle cx={time*25} cy={314-light*201} r="76" fill="#fff2b8" stroke="none"/>
<g stroke="none">
<rect y="174" width="600" height="326" fill="#92cece"/>{#each Array(23) as _,i (i)}
<path d="M{165+12*i} 176v{120+i*37%206}" stroke="#ddf4e8" stroke-width="6"/>
{/each}
<g opacity={haze?.45:1}><path d="M0 500V101L172 148L226 331L164 416L249 500ZM600 500V82L430 156L362 413L302 500Z" fill="#193d48"/></g>
</g>
</svg>
<figcaption>A waterfall in basalt</figcaption>
</figure>
<section>

<output>{String(time).padStart(2,'0')}:00</output>
<label>Local time<input type="range" min="0" max="23" bind:value={time}/></label>
<nav><button onclick={()=>time=7}>Dawn</button><button onclick={()=>time=13}>Noon</button><button onclick={()=>time=22}>Night</button></nav>
<button aria-pressed={haze} onclick={()=>haze=!haze}>Mist layer</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#f1eee3; --ink:#25271f; --key:#972d24; --on:#fbeed4; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"f" "h" "c";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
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
  @media(min-width:870px){article{grid-template-areas:"f h" "f c";grid-template-columns:1.5fr minmax(300px,1fr)}}
  main{background:var(--soft)}figure{background:var(--paper);padding:8px;box-shadow:4px 6px 0 var(--line)}h1{font-style:italic}button{border-radius:4px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  output{font:500 clamp(44px,6vw,92px)/1 Georgia}svg{border-radius:14px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
