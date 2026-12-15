<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { page } from '$app/state';
  import { layer } from '#lib/candidate/layer.ts';
  const initial = $derived(page.url.searchParams.get('layer') === '2' ? 1 : 0);
  let flipped = $state(false);
  const active = $derived(flipped ? 1 - initial : initial);
  const labels = layer;
  let amount = $state(88);
</script>

<main>
  <header><strong>Fernwood Collection</strong><span>Aperture bench</span></header>
  <article>
    <section>
      <small>Field drawing　 /　 61 elements</small>
      <h1>Bract</h1>
    </section>
    <figure class={{ reverse: active === 1 }} role="img" aria-label="A radial fan of tapered slats">
      <svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <linearGradient id="foil" x2="1" y2="0.58">
        <stop stop-color="var(--b)"/><stop offset=".32" stop-color="var(--a)"/>
        <stop offset=".54" stop-color="var(--c)"/><stop offset=".78" stop-color="var(--a)"/>
        <stop offset="1" stop-color="var(--b)"/>
      </linearGradient>
    </defs>
    <g class="drift">
      {#each Array(61) as _, i (i)}
        <path d="M-8 -62 L-14 {-193-47*Math.cos(i*0.623)} L10 -217 L5 -62Z" transform="rotate({i*(175+amount*1.8)/61-98})" fill={i%5 ? "url(#foil)" : "var(--c)"} stroke="var(--bg)" stroke-width="2"/>
      {/each}
    </g>
  </svg>
    </figure>
    <aside aria-label="Adjust composition">
      <label>Spread <output>{amount}%</output>
        <input type="range" min="5" max="100" bind:value={amount} aria-label="Spread" />
      </label>
      <div>{#each labels as label, index (label)}
      <button type="button" aria-pressed={index === active} onclick={() => flipped = initial !== index}>{label}</button>
    {/each}</div>
    </aside>
  </article>
</main>

<style>
  main {
    --ink:oklch(from #f4f1cb l c h); --bg:#102a22; --a:#c2db67; --b:#538c5f; --c:#f5b881;
    min-height:100dvh; color:var(--ink); background:var(--bg);
    padding:0 5vw 4dvh; font:clamp(12px,1vw,16px)/1.5 system-ui,sans-serif; display:flex; flex-direction:column
  }
  header,div { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:.5rem }
  header { min-height:9dvh; border-bottom:1px solid currentColor }
  strong { font-size:1.25em; letter-spacing:-.04em }
  header span,small,output { font: .92em monospace; text-transform:uppercase; letter-spacing:.08em }
  article { flex:1; display:grid; grid-template-areas:"title" "image" "panel"; gap:1.5rem; align-content:space-evenly; grid-template-columns:minmax(0,1fr) }
  section { grid-area:title }
  h1 { font:400 clamp(3rem,20.0vw,7rem)/1 'Instrument Serif',serif; margin:.07em 0; letter-spacing:-.06em; overflow-wrap:anywhere }
  figure { grid-area:image; position:relative; background:linear-gradient(120deg,#8882,transparent); display:grid; place-items:center; margin:0; border:1px solid color-mix(in oklch,currentColor 28%,transparent) }
  svg { display:block; width:min(100%,44dvh); aspect-ratio:1 }
  .reverse svg { transform:scaleX(-1); filter:hue-rotate(65deg) }
  aside { grid-area:panel }
  output { float:right }
  input { display:block; margin:0 0 1rem; width:100%; height:44px; accent-color:var(--ink); cursor:ew-resize }
  button { min-width:44px; min-height:48px; border-radius:2rem; padding:0 1.4em; font:inherit; cursor:pointer; border:1px solid; background:transparent; color:inherit }
  button[aria-pressed="true"] { background:var(--ink); color:var(--bg) }
  :focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -4px var(--a) } }
  @media (min-width:768px) { svg { width:min(100%,51dvh) } article { padding:2vh 0 } }
  @media (min-width:1200px) {
    article { width:min(100%,1650px); margin:auto; grid-template-areas:"image title" "image panel"; grid-template-columns:1fr 34%; grid-template-rows:1fr 1fr; gap:5vw; padding:5dvh 0 }
    section { align-self:end }
    svg { width:min(100%,70dvh) }
    h1 { font-size:min(11.0vw,10rem) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .drift { animation:oscillate 7s cubic-bezier(.42,0,.58,1) alternate infinite }
  }
  @keyframes oscillate { to { transform:rotate(9deg) scale(.93) } }
</style>
