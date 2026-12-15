<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {lineRadial,curveBasisClosed,curveLinearClosed} from 'd3-shape';
  let smooth=$state(true),hour=$state(10),season=$state(0);
  let values=$derived(Array.from({length:24},(_,i)=>{
   const t=(i/24)*Math.PI*2;
   return Math.round(8+69*Math.exp(-((t-2-season)**2)*2)+6*Math.sin(t*8));
  }));
  const scale=(v:number)=>83+1.48*v;
  let path=$derived(lineRadial<number>().angle((_,i)=>Math.PI*i/12).radius(scale).curve(smooth?curveBasisClosed:curveLinearClosed)(values));
</script>

<main>
<article>
<header><small>Specimen　/　35</small><h1>Rain pulse</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Rain pulse">
<g transform="translate(300 250)">
<circle r="234" stroke-width="5"/>
{#each values as v,i (i)}
 <path transform="rotate({i*15})" d="M0 -224V{-scale(v)}" stroke={i===hour?'var(--light)':'var(--wash)'} stroke-width="14"/>
{/each}
<path d={path} stroke="var(--key)" stroke-width="7"/>
<circle transform="rotate({hour*15})" cy={-scale(values[hour])} r="15" stroke-width="5" fill="var(--paper)"/>
<text y="14" style="font-size:38px" fill="currentColor">{hour} h</text>
</g>
</svg>
<figcaption>Rain rate</figcaption>
</figure>
<section>

<small>Illustrative log · {String(hour).padStart(2,'0')}:00</small>
<output>{values[hour]} mm/h</output>
<label>Hour<input type="range" min="0" max="23" bind:value={hour}/></label>
<nav>{#each ['April','June','August'] as name,i (name)}
<button aria-pressed={i===season} onclick={()=>season=i}>{name}</button>
{/each}</nav>
<button aria-pressed={smooth} onclick={()=>smooth=!smooth}>Smooth line</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#210f36; --ink:#fceeff; --key:#fdaaee; --on:#2c103a; --light:#73ffdf;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"f h" "f c";grid-template-columns:1.7fr minmax(300px,1fr)}}
  article{gap:0;background:var(--soft);border-radius:32px;overflow:hidden}header,section{padding:24px}figure{background:var(--paper);border:1px solid var(--line);border-radius:32px}figcaption{font-style:italic}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  output{font:500 clamp(38px,5vw,68px)/1 Georgia}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
