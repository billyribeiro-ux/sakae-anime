<script lang="ts">
  import '@fontsource-variable/archivo';
  import type { Snippet } from 'svelte';
  let { title = 'Radial', children }: { title?: string; children?: Snippet } = $props();
  let active = $state(0);
  const labels = ['Direct', 'Inverse'];
  const caption = $derived.by(() => labels[active]);
  let amount = $state(88);
</script>

{#snippet legend()}<span>Offset print</span>{/snippet}
<main>
  <header><strong>Raster Collection</strong><span>Aperture bench</span></header>
  <article>
    <section>
      <small>{#if children}{@render children()}{:else}{@render legend()}{/if}　 /　 55 elements</small>
      <h1>{title}</h1>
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
    <path d="M-274 -256v-18h18M256 -274h18v18M274 256v18h-18M-256 274h-18v-18" stroke="var(--ink)" fill="none"/>
    <g class="drift">
      {#each Array(55) as _, i (i)}
        <path d="M-8 -62 L-14 {-193-47*Math.cos(i*0.269)} L10 -217 L5 -62Z" transform="rotate({i*(175+amount*1.8)/55-98})" fill={i%5 ? "url(#foil)" : "var(--c)"} stroke="var(--bg)" stroke-width="2"/>
      {/each}
    </g>
  </svg>
    </figure>
    <aside aria-label="Adjust composition">
      <label>Spread <output>{amount}%</output>
        <input type="range" min="5" max="100" bind:value={amount} aria-label="Spread" />
      </label>
      <div><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip layer　↔</button>
    <span aria-live="polite">{caption}</span></div>
    </aside>
  </article>
</main>

<style>
  main {
    --ink:oklch(from #13131a l c h); --bg:#f2efe8; --a:#e91f1c; --b:#143fbe; --c:#ee8e10;
    min-height:100dvh; color:var(--ink); background:var(--bg);
    padding:0 5vw 4dvh; font:clamp(12px,1vw,16px)/1.5 system-ui,sans-serif; display:flex; flex-direction:column
  }
  header,div { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:.5rem }
  header { min-height:9dvh; border-bottom:1px solid currentColor }
  strong { font-size:1.25em; letter-spacing:-.04em }
  header span,small,output { font: .92em monospace; text-transform:uppercase; letter-spacing:.08em }
  article { flex:1; display:grid; grid-template-areas:"title" "image" "panel"; gap:1.5rem; align-content:space-evenly; grid-template-columns:minmax(0,1fr) }
  section { grid-area:title }
  h1 { font:700 clamp(3rem,20.0vw,7rem)/1 'Archivo Variable',serif; margin:.07em 0; letter-spacing:-.06em; overflow-wrap:anywhere }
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
    h1 { font-size:min(8.5vw,10rem) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .drift { animation:oscillate 5s cubic-bezier(.42,0,.58,1) alternate infinite }
  }
  @keyframes oscillate { to { transform:rotate(-9deg) scale(.93) } }
</style>
