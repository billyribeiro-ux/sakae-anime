<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let active = $state(0);
  const labels = ['Front', 'Back'];
</script>

<main>
  <header><strong>◇　Palladio Bureau</strong><span>Arles　/　06</span></header>
  <article>
    <figure role="img" aria-label="A tunnel of receding archways" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <linearGradient id="foil" x2="1" y2="0.58">
        <stop stop-color="var(--b)"/><stop offset=".32" stop-color="var(--a)"/>
        <stop offset=".54" stop-color="var(--c)"/><stop offset=".78" stop-color="var(--a)"/>
        <stop offset="1" stop-color="var(--b)"/>
      </linearGradient>
    </defs>
    <circle r="280" fill="none" stroke="var(--b)" opacity=".53"/>
    <g class="drift">
      {#each Array(19) as _, i (i)}
        <path d="M-237 216V-13A237 237 0 0 1 237 -13V216Z" transform="translate({i*6} {i*6}) scale({.89**i})" fill="url(#foil)" stroke="var(--bg)" stroke-width="6"/>
      {/each}
    </g>
  </svg></figure>
    <section><h1>Arcade</h1><small>Object　06　 /　 Object study</small></section>
    <div class="controls">{#each labels as label, index (label)}
      <button type="button" aria-pressed={index === active} onclick={() => active = index}>{label}</button>
    {/each}</div>
  </article>
  <footer><span>Permanent collection</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #f4f0dc l c h); --ink:oklch(from #362d1e l c h); --a:#a8652d; --b:#d5b96f; --c:#504132;
    color:var(--ink); background:linear-gradient(125deg, #fff6, transparent 58%, #934e121b),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh; border-block-end:1px solid; }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"art" "intro" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:center }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:400 clamp(2rem,22vw,8rem)/1.03 'Instrument Serif',serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:center }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:60px; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"art intro" "art controls"; grid-template-columns:1.25fr 1fr; grid-template-rows:1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(54vw,74dvh)); grid-area:art }
    h1 { font-size:min(14.0vw,24dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 4s cubic-bezier(.35,0,.65,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.35,0,.65,1) }
  }
  @keyframes drift { to { transform:scale(.91) rotate(-8deg) } }
</style>
