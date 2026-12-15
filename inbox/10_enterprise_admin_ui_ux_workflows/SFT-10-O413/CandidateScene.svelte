<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const stops = [{"name": "Stage", "x": 200, "y": 56}, {"name": "Loading", "x": 573, "y": 78}, {"name": "Gallery", "x": 375, "y": 177}, {"name": "Booth", "x": 72, "y": 266}, {"name": "Kitchen", "x": 440, "y": 305}];
  let choice = $state(2);
  let done = $state<number[]>([]);
  function toggle() {
    done = done.includes(choice) ? done.filter(n=>n!==choice) : [...done,choice];
  }
</script>

<main>
  <header><b>◩ Plano Dept</b><small>Level three</small></header>
  <h1>Inspections</h1>
  <article>
  <figure>
    <svg viewBox="0 0 700 370" role="img" aria-label="Five linked stops, highlighted in order">
      {#each Array(9) as _,k (k)}
        <rect x={k%3*218+20} y={Math.floor(k/3)*110+20} width={k%3===1?180:199} height={k%2?80:98} fill="none" stroke="var(--ink)" stroke-width="6"/>
      {/each}
      <polyline points="200,56 573,78 375,177 72,266 440,305" fill="none" stroke="var(--key)" stroke-width="5" pathLength="1"/>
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
    <nav aria-label="Level three">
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
    --paper:#f2e6ce; --ink:#292725; --key:#7c471f; --on:#f6f1e0; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Rethink Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  button {border:none;border-bottom:1px solid var(--line)}figure {background:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
