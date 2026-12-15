<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let active = $state(0);
  const labels = ['Front', 'Back'];
</script>

<main>
  <header><strong>⌖　Apogee Bureau</strong><span>Kiruna　/　12</span></header>
  <article>
    <figure role="img" aria-label="A staircase of folded paper" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <circle r="277" stroke="var(--a)" stroke-width="8" stroke-dasharray="1 6.25" fill="none"/><path d="M-295 0H295M0 -295V295" stroke="var(--ink)" opacity=".5" stroke-dasharray="5 9"/>
    <g class="drift">
      {#each Array(13) as _, i (i)}
        <g transform="translate({i*19-114} {i*30-180})"><path d="M-145 0L-36 -55 145 0 32 55Z" fill="var(--c)"/><path d="M-145 0L32 55V82L-145 27Z" fill="var(--a)"/><path d="M32 55L145 0V27L32 82Z" fill="var(--b)"/></g>
      {/each}
    </g>
  </svg></figure>
    <section><h1>Fold</h1><small>Unit　12　 /　 Flight dynamics</small><p>Source unavailable · Offline SVG</p></section>
    <div class="controls">{#each labels as label, index (label)}
      <button type="button" aria-pressed={index === active} onclick={() => active = index}>{label}</button>
    {/each}</div>
  </article>
  <footer><span>Tracking station</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #081023 l c h); --ink:oklch(from #ddf2ff l c h); --a:#52caed; --b:#134c9a; --c:#ffb24b;
    color:var(--ink); background:linear-gradient(#7ee4ff0b 1px,transparent 1px) 0 0/32px 32px,linear-gradient(90deg,#7ee4ff0b 1px,transparent 1px) 0 0/32px 32px,var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh; border-block-end:1px solid; }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"art" "intro" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:center }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:550 clamp(2rem,22vw,8rem)/1.03 'Space Grotesk Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:center }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:0; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"art" "intro" "controls"; grid-template-columns:1fr; grid-template-rows:1fr auto auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(67vw,46dvh)); grid-area:art }
    h1 { font-size:min(9.1vw,16dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 4s ease-in-out infinite alternate }
    figure { transition: transform .55s ease-in-out }
  }
  @keyframes drift { to { transform:scale(.91) rotate(-8deg) } }
</style>
