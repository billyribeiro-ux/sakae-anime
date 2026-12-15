<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {interpolateLab} from 'd3';
  let time=$state(10),haze=$state(false);
  let light=$derived(Math.max(0,Math.sin((time-5)*Math.PI/14)));
  const sky=interpolateLab('#2b1a45','#ffc66c');
</script>

<main>
<article>
<header><small>Sanctuary　/　04</small><h1>Sonoran</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Sonoran">
<rect width="600" height="500" fill={sky(light)} stroke="none"/>
{#each Array(55) as _,i (i)}
 <circle cx={i*193%600} cy={i*i*27%324} r={1+i%3} stroke="none" fill="white" opacity={1-light}/>
{/each}
<circle cx={time*25} cy={314-light*201} r="76" fill="#fff2b8" stroke="none"/>
<g stroke="none">
<path d="M0 265Q213 211 600 358V500H0Z" fill="#d8753c"/><path d="M0 398Q206 265 600 421V500H0Z" fill="#773548"/>
<g opacity={haze?.45:1}>{#each Array(4) as _,i (i)}
<path transform="translate({70+i*158} {409+i%2*70}) scale({i%2?1.35:.73})" d="M0 0V-178M-45 -148v49q0 20 45 20M43 -119v63q0 20 -43 20" stroke="#223c38" stroke-width="25" stroke-linecap="round"/>
{/each}</g>
</g>
</svg>
<figcaption>Saguaro desert</figcaption>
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
    --paper:#102f29; --ink:#f4f0cb; --key:#c7e66d; --on:#203125; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  small{background:var(--key);color:var(--on);padding:6px}header{border-bottom:8px solid;padding-bottom:14px}figure{background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:12px 12px}button{border-width:2px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  output{font:500 clamp(44px,6vw,92px)/1 Georgia}svg{border-radius:14px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
