<script lang="ts">
  import '@fontsource-variable/archivo';
  let amount=$state(9),length=$state(183),lines=$state(false);
</script>

<main>
<article>
<header><small>Specimen　/　07</small><h1>Umbel</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Umbel">
<g class={{lines}} stroke-width="2.4">
<path d="M302 469V301" stroke-width="9"/>{#each Array(amount) as _,i (i)}
<g transform="rotate({-66+i*132/(amount-1)} 300 304)"><path d="M300 304V{304-length}" stroke-width="5"/><circle cx="300" cy={304-length} r="33" fill="var(--light)"/><circle cx="300" cy={304-length} r="15" fill="var(--key)"/></g>
{/each}
</g>
</svg>
<figcaption>Flower stalks</figcaption>
</figure>
<section>

<label>Rays　{amount}<input type="range" min="4" max="22" bind:value={amount}/></label>
<label>Growth　{length} mm<input type="range" min="72" max="205" bind:value={length}/></label>
<button aria-pressed={lines} onclick={()=>lines=!lines}>Pen study {lines?'◉':'◎'}</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#2425ce; --ink:#fdf9dc; --key:#e4fb51; --on:#0f121a; --light:#fe785b;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  main{background:var(--soft)}figure{background:var(--paper);padding:8px;box-shadow:4px 6px 0 var(--line)}h1{font-style:italic}button{border-radius:4px}button[aria-pressed=true]{background:var(--key);color:var(--on)}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  g.lines :global(*){fill:none;stroke:currentColor}
  label{font:600 clamp(14px,1.2vw,19px) monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
