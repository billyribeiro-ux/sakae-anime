<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let at=$state(63),back=$state(false);
  const ground=Array.from({length:101},(_,i)=>Math.round(288-229*Math.exp(-(((i-57)/19)**2))));
  let path=$derived(back?ground.toReversed():ground);
  let ascent=$derived(path.slice(1,at+1).reduce((s,y,i)=>s+Math.max(0,y-path[i]),0));
</script>

<main>
<article>
<header><small>Pathfinder　/　18</small><h1>Crater rim</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Crater rim">
{#each Array(5) as _,i (i)}
 <path transform="translate({154+i*85} 335)" d="M0 0q-54 -85 0 -169t0 -132" stroke-width={i===2?44:21} stroke="var(--light)" opacity=".64"/>
{/each}
<polygon points={'0,500 '+path.map((y,i)=>[6*i,420-y]).join(' ')+' 600,500'} fill="var(--wash)" stroke-width="4"/>
<polyline points={path.slice(0,at+1).map((y,i)=>[6*i,420-y]).join(' ')} stroke="var(--key)" stroke-width="9"/>
<g transform="translate({at*6} {420-path[at]})"><path d="M0 0V-62h56l-13 14 13 14H0" stroke-width="6" fill="var(--key)"/></g>
</svg>
<figcaption>Volcanic walk</figcaption>
</figure>
<section>

<output>+{ascent} m</output>
<p>Climbed over {(at*.1).toFixed(1)} km</p>
<label>Distance<input type="range" min="1" max="100" bind:value={at}/></label>
<button aria-pressed={back} onclick={()=>back=!back}>Reverse route</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#1b2223; --ink:#f1ead1; --key:#ff6b50; --on:#190f0a; --wash:#4d5e64; --light:#e9c889;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  header{border-left:12px solid;padding-left:18px}article{gap:12px}svg{max-height:50dvh}figure{background:linear-gradient(90deg,var(--soft),var(--paper),var(--soft))}button{border-radius:8px}button[aria-pressed=true]{background:var(--key);color:var(--on)}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}p{margin:0}
  output{font:500 clamp(36px,4vw,64px) Georgia}button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
