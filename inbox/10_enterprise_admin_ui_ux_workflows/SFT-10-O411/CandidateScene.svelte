<script lang="ts">
  import '@fontsource-variable/fraunces';
  const stops = [{"name": "Ridge", "x": 77, "y": 88}, {"name": "Marsh", "x": 227, "y": 183}, {"name": "Delta", "x": 328, "y": 260}, {"name": "Dunes", "x": 519, "y": 136}, {"name": "Outlet", "x": 585, "y": 307}];
  let choice = $state(0);
  let done = $state<number[]>([]);
  function toggle() {
    done = done.includes(choice) ? done.filter(n=>n!==choice) : [...done,choice];
  }
</script>

<main>
  <header><b>◩ Hydric Lab</b><small>Field queue</small></header>
  <h1>Sampling</h1>
  <article>
  <figure>
    <svg viewBox="0 0 700 370" role="img" aria-label="Five linked stops, highlighted in order">
      {#each Array(24) as _,k (k)}
        <path d={'M-10 '+(460-18*k)+' Q200 '+(530-31*k)+' 310 '+(300-13*k)+' T740 '+(340-22*k)} stroke="var(--ink)" stroke-opacity=".26" fill="none"/>
      {/each}
      <polyline points="77,88 227,183 328,260 519,136 585,307" fill="none" stroke="var(--key)" stroke-width="5" pathLength="1"/>
      {#each stops as stop,k (stop.name)}
        <g transform={'translate('+stop.x+' '+stop.y+')'}>
          <circle r={k===choice?40:27} fill={k===choice?'var(--key)':'var(--paper)'} stroke="var(--key)" stroke-width="3"/>
          <text text-anchor="middle" y="10" font-size="29" fill={k===choice?'var(--on)':'var(--ink)'}>{done.includes(k)?'✓':k+1}</text>
        </g>
      {/each}
    </svg>
    <figcaption>{done.length} / {stops.length} complete</figcaption>
  </figure>
  <section>
    <nav aria-label="Field queue">
      {#each stops as stop,k (stop.name)}
        <button onclick={()=>choice=k} aria-pressed={k===choice}>
          <span>0{k+1}　{stop.name}</span><span>{done.includes(k)?'Done':'Open'}</span>
        </button>
      {/each}
    </nav>
    <button class="action" onclick={toggle}>{done.includes(choice)?'Reopen':'Complete'} {stops[choice].name}</button>
  </section>
  </article>
</main>

<style>
  main {
    --paper:#102f29; --ink:#f4f0cb; --key:#c7e66d; --on:#203125; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main {padding:clamp(18px,4vw,68px);display:grid;align-content:center;gap:clamp(20px,4vh,42px)}
  header {display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:1.2rem}
  header b {font:700 1.1rem system-ui;letter-spacing:-.045em}
  small {font:600 .72rem/1.3 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  button[aria-pressed=true],.action {color:var(--on);background:var(--key);border-color:transparent}
  @keyframes trace {from {stroke-dashoffset:1}}

  @media (min-width:768px){main {padding-inline:6vw}}

  article,nav {display:grid;align-items:center;gap:.32rem}
  article {gap:1.5rem}
  figure {margin:0;background:var(--soft);padding:1.2em}
  svg {display:block;width:100%}
  polyline {stroke-dasharray:1;animation:trace 1.7s ease both}
  figcaption {margin-top:1rem}
  nav button {display:flex;align-items:center;justify-content:space-between}
  .action {width:100%;margin-top:1rem}
  @media (min-width:768px){article {grid-template-columns:2fr 1fr;gap:4vw}button {min-height:54px}}
  figure{border-radius:8%}button {border-radius:6px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#edf2c0;color:#103c31;--key:#235540;--on:#fffce9}
figure{border-radius:0;padding:1.25rem;background:#104034;color:#f6f8d2;--ink:#fbffdf;--paper:#103c31;--on:#113727;--key:#f7f792}
article{gap:1.25rem}
nav{grid-template-columns:1fr 1fr}
nav button{padding-inline:.5rem;flex-wrap:wrap}
@media(min-width:768px){article{display:block}nav{display:flex;flex-wrap:wrap;gap:1rem}nav button{flex:1;min-height:55px}section {margin-top:1.3rem}svg{height:40dvh}}
</style>
