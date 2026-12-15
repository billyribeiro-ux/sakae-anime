<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const stops = [{"name": "Strings", "x": 65, "y": 141}, {"name": "Drums", "x": 222, "y": 290}, {"name": "Bass", "x": 338, "y": 103}, {"name": "Guitars", "x": 550, "y": 98}, {"name": "Vocals", "x": 620, "y": 245}];
  let choice = $state(4);
  let done = $state<number[]>([]);
  function toggle() {
    done = done.includes(choice) ? done.filter(n=>n!==choice) : [...done,choice];
  }
</script>

<main>
  <header><b>◩ Velvet Loop</b><small>Mixing desk</small></header>
  <h1>Patch bay</h1>
  <article>
  <figure>
    <svg viewBox="0 0 700 370" role="img" aria-label="Five linked stops, highlighted in order">
      {#each Array(86) as _,k (k)}
        <rect x={9*k} y={180-(k%11+7)*6} width="4" height={(k%11+7)*12} fill="var(--wash)"/>
      {/each}
      <polyline points="65,141 222,290 338,103 550,98 620,245" fill="none" stroke="var(--key)" stroke-width="5" pathLength="1"/>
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
    <nav aria-label="Mixing desk">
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
    --paper:#211624; --ink:#f8e4da; --key:#fdbc63; --on:#2c111a; --wash:#623d75; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  figure {background:var(--paper);border:2px solid var(--wash)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
article{display:flex;flex-wrap:wrap;gap:.85em}
figure{width:100%;border:0;padding:0}
figure svg {max-height:44dvh}
nav {display:flex;flex-wrap:wrap;gap:.55em;justify-content:space-between}
nav button{display:grid;gap:.6em;min-height:72px;justify-content:center;flex:1;border-radius:1rem;padding:.4em;background:var(--wash)}
section{width:100%}h1{text-transform:uppercase;letter-spacing:.05em}
</style>
