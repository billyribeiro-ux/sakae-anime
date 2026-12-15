<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
  const caption = $derived.by(() => labels[active]);
</script>

<main>
  <header><strong>◫　Portico Works</strong><span>Kyoto　/　18</span></header>
  <article>
    <section><small>Plan　18　 /　 Spatial model</small><h1>Pollen</h1><p>Source unavailable · Offline SVG</p></section>
    <figure role="img" aria-label="The seed head of a giant sunflower" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <linearGradient id="foil" x2="1" y2="0.58">
        <stop stop-color="var(--b)"/><stop offset=".32" stop-color="var(--a)"/>
        <stop offset=".54" stop-color="var(--c)"/><stop offset=".78" stop-color="var(--a)"/>
        <stop offset="1" stop-color="var(--b)"/>
      </linearGradient>
    </defs>
    <path d="M-280 0H280M0 -280V280M-260 -260H260V260H-260Z" fill="none" stroke="var(--a)" opacity=".35"/>
    <g class="drift">
      {#each Array(510) as _, i (i)}
        <ellipse transform="rotate({137.508*i}) translate({11*Math.sqrt(i)} 0) rotate({i*.17})" rx={3+Math.sqrt(i)*.55} ry={3+Math.sqrt(i)*.19} fill={i%9?"url(#foil)":"var(--c)"} stroke="var(--bg)"/>
      {/each}
    </g>
  </svg></figure>
    <div class="controls"><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip view　↔</button>
    <span aria-live="polite">{caption}</span></div>
  </article>
  <footer><span>Section drawing</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #252522 l c h); --ink:oklch(from #eae1cc l c h); --a:#d8ac74; --b:#78614c; --c:#b4afa2;
    color:var(--ink); background:repeating-linear-gradient(90deg, transparent 0 12.4vw,#ffffff0a 12.4vw 12.5vw),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh;  }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"intro" "art" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:end }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:550 clamp(2rem,22vw,8rem)/1.03 'Space Grotesk Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:end }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:1px; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"intro intro" "art controls"; grid-template-columns:1.25fr 1fr; grid-template-rows:auto 1fr; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(58vw,47dvh)); grid-area:art }
    h1 { font-size:min(16.5vw,18dvh) }
    section { align-self:end }
    .controls { align-self:center }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 7s cubic-bezier(.45,0,.25,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.45,0,.25,1) }
  }
  @keyframes drift { to { transform:scale(.9) } }
</style>
