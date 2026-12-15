<script lang="ts">
  import '@fontsource-variable/newsreader';
  let at=$state(37),back=$state(false);
  const ground=Array.from({length:101},(_,i)=>Math.round(94+68*Math.sin(i*.12)+i*1.6));
  let path=$derived(back?ground.toReversed():ground);
  let ascent=$derived(path.slice(1,at+1).reduce((s,y,i)=>s+Math.max(0,y-path[i]),0));
</script>

<main>
<article>
<header><small>Pathfinder　/　16</small><h1>Red dune</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Red dune">
<circle cx="355" cy="186" r="133" fill="var(--light)" stroke="none"/>
<polygon points={'0,500 '+path.map((y,i)=>[6*i,420-y]).join(' ')+' 600,500'} fill="var(--wash)" stroke-width="4"/>
<polyline points={path.slice(0,at+1).map((y,i)=>[6*i,420-y]).join(' ')} stroke="var(--key)" stroke-width="9"/>
<g transform="translate({at*6} {420-path[at]})"><path d="M0 0V-62h56l-13 14 13 14H0" stroke-width="6" fill="var(--key)"/></g>
{#each [126,284,442] as x,i (i)}
<g transform="translate({x} {423+i%2*14})" stroke="var(--paper)" stroke-width="9">
 <path d="M-40 20V-12H30V20M28 -12L52 -60H72" fill="none"/>
 <path d="M-49 -14Q-37 -84 0 -48Q28 -72 43 -14Z" fill="var(--paper)"/>
</g>
{/each}
</svg>
<figcaption>Dune crossing</figcaption>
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
    --paper:#fcf5eb; --ink:#2d2331; --key:#593367; --on:#fbf2dd; --wash:#e1bf9f; --light:#967650;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"f h" "f c";grid-template-columns:1.75fr minmax(320px,1fr)}}
  header{text-align:right}small{color:var(--key)}figure{border:1px solid var(--line);border-radius:20px;box-shadow:0 4px 0 var(--line)}button{border-radius:6px}section{background:var(--soft);padding:20px;border-radius:20px}button[aria-pressed=true]{background:var(--key);color:var(--on)}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}p{margin:0}
  output{font:500 clamp(36px,4vw,64px) Georgia}button{background:var(--ink);color:var(--paper)}
  figure{background:#572b3c;color:#fff9d4;--wash:#e0713f;--key:#fff7a2;--light:#ffb954;--paper:#39223a}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
