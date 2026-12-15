<script lang="ts">
  import '@fontsource-variable/archivo';
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
  const caption = $derived(labels[active]);
  let amount = $state(70);
</script>

<main>
  <header><strong>Raster Foundry</strong><span>Contour plotter</span></header>
  <article>
    <section>
      <small>Offset print　 /　 69 elements</small>
      <h1>Fanfare</h1>
    </section>
    <figure class={{ reverse: active === 1 }} role="img" aria-label="A suspended stack of contour lines">
      <svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <linearGradient id="foil" x2="1" y2="0.58">
        <stop stop-color="var(--b)"/><stop offset=".32" stop-color="var(--a)"/>
        <stop offset=".54" stop-color="var(--c)"/><stop offset=".78" stop-color="var(--a)"/>
        <stop offset="1" stop-color="var(--b)"/>
      </linearGradient>
    </defs>
    <path d="M-274 -256v-18h18M256 -274h18v18M274 256v18h-18M-256 274h-18v-18" stroke="var(--ink)" fill="none"/>
    <g class="drift">
      {#each Array(69) as _, i (i)}
        <path d="M-240 {i*4-80} C-134 {-76-amount*3.7+i*6} 150 {i*3+amount} 240 {i*4-172}" stroke="url(#foil)" stroke-width="3" fill="none"/>
      {/each}
    </g>
  </svg>
    </figure>
    <aside aria-label="Adjust composition">
      <label>Pitch <output>{amount}%</output>
        <input type="range" min="5" max="100" bind:value={amount} aria-label="Pitch" />
      </label>
      <div><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip mode　↔</button>
    <span aria-live="polite">{caption}</span></div>
    </aside>
  </article>
</main>

<style>
  main {
    --ink:oklch(from #14131a l c h); --bg:#f2f0e8; --a:#e9391c; --b:#142abe; --c:#eeaa10;
    min-height:100dvh; color:var(--ink); background:var(--bg);
    padding:0 5vw 4dvh; font:clamp(12px,1vw,16px)/1.5 system-ui,sans-serif; display:flex; flex-direction:column
  }
  header,div { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:.5rem }
  header { min-height:9dvh; border-bottom:1px solid currentColor }
  strong { font-size:1.25em; letter-spacing:-.04em }
  header span,small,output { font: .92em monospace; text-transform:uppercase; letter-spacing:.08em }
  article { flex:1; display:grid; grid-template-areas:"title" "image" "panel"; gap:1.5rem; align-content:space-evenly; grid-template-columns:minmax(0,1fr) }
  section { grid-area:title }
  h1 { font:700 clamp(3rem,17.7vw,7rem)/1 'Archivo Variable',serif; margin:.07em 0; letter-spacing:-.06em; overflow-wrap:anywhere }
  figure { grid-area:image; position:relative; background:radial-gradient(circle at 30% 40%,#fff2,transparent 57%); display:grid; place-items:center; margin:0; border:1px solid color-mix(in oklch,currentColor 28%,transparent) }
  svg { display:block; width:min(100%,44dvh); aspect-ratio:1 }
  .reverse svg { transform:scaleX(-1); filter:hue-rotate(65deg) }
  aside { grid-area:panel }
  output { float:right }
  input { display:block; margin:0 0 1rem; width:100%; height:44px; accent-color:var(--ink); cursor:ew-resize }
  button { min-width:44px; min-height:48px; border-radius:0; padding:0 1.4em; font:inherit; cursor:pointer; border:1px solid; background:transparent; color:inherit }
  button[aria-pressed="true"] { background:var(--ink); color:var(--bg) }
  :focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -4px var(--a) } }
  @media (min-width:768px) { svg { width:min(100%,51dvh) } article { padding:2vh 0 } }
  @media (min-width:1200px) {
    article { width:min(100%,1650px); margin:auto; grid-template-areas:"title image" "panel image"; grid-template-columns:34% 1fr; grid-template-rows:1fr 1fr; gap:5vw; padding:5dvh 0 }
    section { align-self:end }
    svg { width:min(100%,70dvh) }
    h1 { font-size:min(7.3vw,10rem) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .drift { animation:oscillate 5s cubic-bezier(.42,0,.58,1) alternate infinite }
  }
  @keyframes oscillate { to { transform:rotate(-9deg) scale(.93) } }
</style>
