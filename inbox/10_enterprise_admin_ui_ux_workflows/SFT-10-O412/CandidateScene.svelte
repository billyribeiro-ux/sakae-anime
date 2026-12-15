<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const stops = [{"name": "Gate 24", "x": 80, "y": 50}, {"name": "Gate 17", "x": 333, "y": 50}, {"name": "Gate 09", "x": 475, "y": 148}, {"name": "Gate 04", "x": 292, "y": 310}, {"name": "Arrivals", "x": 116, "y": 225}];
  let choice = $state(1);
  let done = $state<number[]>([]);
  function toggle() {
    done = done.includes(choice) ? done.filter(n=>n!==choice) : [...done,choice];
  }
</script>

<main>
  <header><b>◩ Jetway Six</b><small>Bus schedule</small></header>
  <h1>Transfers</h1>
  <article>
  <section>
    <nav aria-label="Bus schedule">
      {#each stops as stop,k (stop.name)}
        <button onclick={()=>choice=k} aria-pressed={k===choice}>
          <span>0{k+1}　{stop.name}</span><span>{done.includes(k)?'Done':'Open'}</span>
        </button>
      {/each}
    </nav>
    <button class="action" onclick={toggle}>{done.includes(choice)?'Reopen':'Complete'} {stops[choice].name}</button>
  </section>
  <figure>
    <svg viewBox="0 0 700 370" role="img" aria-label="Five linked stops, highlighted in order">
      {#each Array(14) as _,k (k)}
        <rect x="125" y={55+k*19} width="463" height="10" fill="var(--wash)" transform="rotate(-23 350 180)"/>
      {/each}
      <polyline points="80,50 333,50 475,148 292,310 116,225" fill="none" stroke="var(--key)" stroke-width="5" pathLength="1"/>
      {#each stops as stop,k (stop.name)}
        <g transform={'translate('+stop.x+' '+stop.y+')'}>
          <circle r={k===choice?40:27} fill={k===choice?'var(--key)':'var(--paper)'} stroke="var(--key)" stroke-width="3"/>
          <text text-anchor="middle" y="10" font-size="29" fill={k===choice?'var(--on)':'var(--ink)'}>{done.includes(k)?'✓':k+1}</text>
        </g>
      {/each}
    </svg>
    <figcaption>{done.length} / {stops.length} complete</figcaption>
  </figure>
  </article>
</main>

<style>
  main {
    --paper:#091a19; --ink:#eff8e6; --key:#66e3ad; --on:#112924; --wash:#2a4c44; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media (min-width:768px){article {grid-template-columns:1fr 2fr;gap:4vw}button {min-height:54px}}
  h1{text-transform:uppercase}figure{border:1px dashed currentColor}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{--paper:#072046;--ink:#f2f7ff;--key:#ffbf4b;--on:#121a29;background:linear-gradient(118deg,#0d4dad,#071e45 70%);gap:1rem}
h1{letter-spacing:.02em;font-size:clamp(2.55rem,7vw,7.7rem)}
figure{background:#d7e4fc;--ink:#0b1d45;--wash:#a6b4ce;--key:#09255a;--paper:#dce6f6;--on:#ffebb3;color:#091e49}
nav button{font-family:monospace;font-weight:700;background:#061b43;border:0}
@media(min-width:768px){main{grid-template-columns:1fr 10fr}header{grid-column:1/-1}h1{writing-mode:vertical-rl;rotate:180deg;font-size:5vw}}
</style>
