<script lang="ts">
  import '@fontsource-variable/archivo';
  import type { Snippet } from 'svelte';
  let { title = 'Loop', children }: { title?: string; children?: Snippet } = $props();
  let active = $state(0);
  const labels = ['Direct', 'Inverse'];
  const caption = $derived.by(() => labels[active]);
  const baseline = 5;
  let level = $state(baseline);
  const offset = $derived(level - baseline);
  function adjust(step: number) { level = Math.max(1, Math.min(10, level + step)); }
  const curve = $derived.by(() => {
    const vertices = Array.from({length: 721}, (_, i) => {
      const u = Math.PI * i / 360;
      const r = 124 + 46*Math.sin(u*level);
      return [2.04*r*Math.cos(u),r*Math.sin(u)].join(',');
    });
    return vertices.join(' ');
  });
</script>

{#snippet legend()}<span>Offset print</span>{/snippet}
<main>
  <header><strong>Raster Workshop</strong><span>{#if children}{@render children()}{:else}{@render legend()}{/if}</span></header>
  <section>
    <div><h1>{title}</h1></div>
    <div class="view"><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip sample　↔</button>
    <span aria-live="polite">{caption}</span></div>
  </section>
  <figure>
    <svg viewBox="-440 -225 880 450" role="img" aria-label="A continuous woven light trail" class={{ flip:active === 1 }}>
      <defs>
        <linearGradient id="trace" x2="1" y2="1">
          <stop stop-color="var(--a)"/><stop offset=".53" stop-color="var(--c)"/><stop offset="1" stop-color="var(--b)"/>
        </linearGradient>
      </defs>
      <g class="live">
        {#each Array(22) as _, k (k)}
          <polyline points={curve} transform="translate({(k-11)*2} {(k-11)*2})" stroke="url(#trace)" stroke-width="1.8" fill="none" opacity={.35+k*.03}/>
        {/each}
      </g>
    </svg>
  </figure>
  <footer>
    <label for="level">Frequency</label>
    <div>
      <button type="button" aria-label="Decrease frequency" onclick={() => adjust(-1)}>−</button>
      <output id="level">{level} Hz</output>
      <button type="button" aria-label="Increase frequency" onclick={() => adjust(1)}>+</button>
    </div>
    <button type="button" disabled={offset === 0} onclick={() => level = baseline}>Reset</button>
  </footer>
</main>

<style>
  main {
    --ink:oklch(from #13131a l c h); --bg:#f2efe8; --a:#e91f1c; --b:#143fbe; --c:#ee8e10;
    min-height:100dvh; color:var(--ink); background:var(--bg); display:flex; flex-direction:column;
    gap:3dvh; padding:4dvh 5vw; font:clamp(12px,1vw,16px)/1.3 ui-monospace,monospace
  }
  header,footer,section,div { display:flex; gap:.65rem; align-items:center; flex-wrap:wrap; justify-content:space-between }
  header { letter-spacing:.06em; text-transform:uppercase; border-bottom:1px solid; padding-bottom:1.5rem }
  section { flex-direction:column; align-items:start }
  h1 { margin:0; font:750 clamp(3.5rem,20.0vw,8rem)/1 'Archivo Variable',serif; letter-spacing:-.06em }
  figure {
    margin:0; flex:1; min-height:15rem; position:relative;
    background:repeating-linear-gradient(90deg,#8882 0 1px,transparent 1px 5%),repeating-linear-gradient(#8882 0 1px,transparent 1px 12.5%);
    border-block:1px solid color-mix(in oklch,var(--ink) 35%,transparent)
  }
  svg { position:absolute; inset:0; width:100%; height:100% }
  .flip { transform:scaleX(-1); filter:hue-rotate(102deg) }
  output { font-size:1.3em; min-width:5ch; text-align:center }
  button { color:inherit; background:transparent; font:inherit; border:1px solid; min-width:46px; min-height:46px; cursor:pointer; border-radius:50px; padding:0 .75rem }
  .view button { padding:0 1.25em }
  button:disabled { opacity:.55; cursor:default }
  button[aria-pressed="true"] { color:var(--bg); background:var(--ink) }
  button:focus-visible { outline:3px solid; outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:enabled:hover { box-shadow:inset 0 -4px var(--a) } }
  @media (min-width:768px) { section { flex-direction:row; align-items:center } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1600px)/2) }
    h1 { font-size:min(10vw,16dvh) }
    footer { font-size:1.15em }
  }
  @media (prefers-reduced-motion:no-preference) {
    .live { animation:sweep 3.5s cubic-bezier(.4,0,.6,1) alternate infinite }
  }
  @keyframes sweep { to { transform:scale(.86) skewX(7deg) } }
</style>
