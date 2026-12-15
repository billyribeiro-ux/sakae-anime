<script lang="ts">
  import '@fontsource-variable/archivo';
  import {interpolateLab} from 'd3';
  let time=$state(8),haze=$state(false);
  let light=$derived(Math.max(0,Math.sin((time-5)*Math.PI/14)));
  const sky=interpolateLab('#2b1842','#ffd49d');
</script>

<main>
<article>
<header><small>Sanctuary　/　02</small><h1>Salt lake</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Salt lake">
<rect width="600" height="500" fill={sky(light)} stroke="none"/>
{#each Array(55) as _,i (i)}
 <circle cx={i*193%600} cy={i*i*27%324} r={1+i%3} stroke="none" fill="white" opacity={1-light}/>
{/each}
<circle cx={time*25} cy={314-light*201} r="76" fill="#fff2b8" stroke="none"/>
<g stroke="none">
<path d="M0 256L183 181L328 226L600 176V500H0Z" fill="#8f6192"/><rect y="273" width="600" height="227" fill="#f7c3ba"/>
<g opacity={haze?.45:1}>{#each Array(3) as _,i (i)}
<g transform="translate({103+i*170} {365+i%2*44})"><path d="M0 0V69M-16 5V57" stroke="#482941" stroke-width="4"/><ellipse rx="56" ry="26" fill="#f67068"/><path d="M-39 -5Q-75 -44 -38 -72T-59 -122" stroke="#f67068" stroke-width="15"/><circle cx="-58" cy="-122" r="16" fill="#ff8983"/><path d="M-71 -126l-21 16h26Z" fill="#492041"/></g>
{/each}</g>
</g>
</svg>
<figcaption>Flamingo lagoon</figcaption>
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
    --paper:#2425ce; --ink:#fdf9dc; --key:#e4fb51; --on:#0f121a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  @media(min-width:870px){article{grid-template-areas:"f h" "f c";grid-template-columns:1.7fr minmax(300px,1fr)}}
  article{padding:clamp(16px,2.8vw,42px);border:1px solid var(--line);box-shadow:0 18px 36px #0002}figure{background:radial-gradient(circle,var(--soft) 61%,transparent 61.2%)}h1{color:var(--key)}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  output{font:500 clamp(44px,6vw,92px)/1 Georgia}svg{border-radius:14px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
