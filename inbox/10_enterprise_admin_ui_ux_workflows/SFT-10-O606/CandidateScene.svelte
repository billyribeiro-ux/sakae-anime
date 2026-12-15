<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let amount=$state(8),length=$state(176),lines=$state(false);
</script>

<main>
<article>
<header><small>Specimen　/　06</small><h1>Dewberry</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Dewberry">
<g class={{lines}} stroke-width="2.4">
<path d="M300 235Q300 39 498 56Q411 198 300 159Q264 28 81 62Q138 210 300 159Z" fill="var(--wash)"/>{#each Array(amount) as _,i (i)}
<g transform="translate({300+Math.cos(i*2.4)*Math.sqrt(i)*length*.162} {282+Math.sin(i*2.4)*Math.sqrt(i)*length*.142})"><circle r="50" fill="var(--key)"/><ellipse cx="-15" cy="-17" rx="13" ry="8" fill="var(--on)"/></g>
{/each}
</g>
</svg>
<figcaption>Fruit cluster</figcaption>
</figure>
<section>

<label>Berries　{amount}<input type="range" min="4" max="22" bind:value={amount}/></label>
<label>Growth　{length} mm<input type="range" min="72" max="205" bind:value={length}/></label>
<button aria-pressed={lines} onclick={()=>lines=!lines}>Pen study {lines?'◉':'◎'}</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#f1eee3; --ink:#25271f; --key:#972d24; --on:#fbeed4; --wash:#99aba4; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  main{background:repeating-linear-gradient(0deg,var(--paper) 0 30px,var(--line) 30px 31px)}figure{background:var(--soft);border:10px solid var(--paper);box-shadow:0 18px 30px #0003;transform:rotate(1deg)}section{background:var(--paper);padding:18px}button[aria-pressed=true]{background:var(--key);color:var(--on)}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  g.lines :global(*){fill:none;stroke:currentColor}
  label{font:600 clamp(14px,1.2vw,19px) monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
