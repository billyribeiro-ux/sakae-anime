<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let at=$state(50),back=$state(false);
  const ground=Array.from({length:101},(_,i)=>Math.round(311-5*Math.abs(i-44)+18*Math.sin(i*.71)));
  let path=$derived(back?ground.toReversed():ground);
  let ascent=$derived(path.slice(1,at+1).reduce((s,y,i)=>s+Math.max(0,y-path[i]),0));
</script>

<main>
<article>
<header><small>Pathfinder　/　17</small><h1>First snow</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="First snow">
<path d="M0 329L220 133L308 153L472 75L600 242V500H0Z" fill="var(--soft)"/>{#each Array(58) as _,i (i)}
<circle cx={i*119%600} cy={i*79%270} r={2+i%6} fill="currentColor" stroke="none"/>
{/each}
<polygon points={'0,500 '+path.map((y,i)=>[6*i,420-y]).join(' ')+' 600,500'} fill="var(--wash)" stroke-width="4"/>
<polyline points={path.slice(0,at+1).map((y,i)=>[6*i,420-y]).join(' ')} stroke="var(--key)" stroke-width="9"/>
<g transform="translate({at*6} {420-path[at]})"><path d="M0 0V-62h56l-13 14 13 14H0" stroke-width="6" fill="var(--key)"/></g>
</svg>
<figcaption>Summit trek</figcaption>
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
    --paper:#101335; --ink:#f2f2ff; --key:#99c2ff; --on:#091223; --wash:#5031c2; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  small{background:var(--key);color:var(--on);padding:6px}header{border-bottom:8px solid;padding-bottom:14px}figure{background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:12px 12px}button{border-width:2px}button[aria-pressed=true]{background:var(--key);color:var(--on)}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}p{margin:0}
  output{font:500 clamp(36px,4vw,64px) Georgia}button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
