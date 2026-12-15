<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
</script>

<main>
  <header><strong>◇　Palladio Studio</strong><span>Arles　/　12</span></header>
  <article>
    <section><h1>Fold</h1><small>Object　12　 /　 Object study</small></section>
    <figure role="img" aria-label="A staircase of folded paper" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <circle r="280" fill="none" stroke="var(--b)" opacity=".53"/>
    <g class="drift">
      {#each Array(13) as _, i (i)}
        <g transform="translate({i*19-114} {i*30-180})"><path d="M-145 0L-36 -55 145 0 32 55Z" fill="var(--c)"/><path d="M-145 0L32 55V82L-145 27Z" fill="var(--a)"/><path d="M32 55L145 0V27L32 82Z" fill="var(--b)"/></g>
      {/each}
    </g>
  </svg></figure>
    <div class="controls"><button type="button" onclick={() => active = 1 - active} aria-pressed={active === 1}>Reverse proof　⇄</button></div>
  </article>
  <footer><span>Permanent collection</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  @layer printStudy {
  main {
    --bg:oklch(from #eff4dc l c h); --ink:oklch(from #36361e l c h); --a:#a8922d; --b:#cbd56f; --c:#504c32;
    color:var(--ink); background:linear-gradient(125deg, #fff6, transparent 58%, #934e121b),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh;  }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"art" "intro" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:start }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:400 clamp(2rem,22vw,8rem)/1.03 'Instrument Serif',serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:start }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:60px; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"intro intro" "controls art"; grid-template-columns:1fr 1.25fr; grid-template-rows:auto 1fr; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(58vw,47dvh)); grid-area:art }
    h1 { font-size:min(21.0vw,18dvh) }
    section { align-self:end }
    .controls { align-self:center }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 6s cubic-bezier(.35,0,.65,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.35,0,.65,1) }
  }
  @keyframes drift { to { transform:rotate(-18deg) } }
  }
</style>
