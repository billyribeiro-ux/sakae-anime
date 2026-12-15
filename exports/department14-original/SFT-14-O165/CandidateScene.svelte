<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type { Snippet } from 'svelte';
  let { title = 'Quicksilver', children }: { title?: string; children?: Snippet } = $props();
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
  const caption = $derived(labels[active]);
  const baseline = 12;
  let level = $state(baseline);
  const offset = $derived(level - baseline);
  function adjust(step: number) { level = Math.max(1, Math.min(17, level + step)); }
</script>

{#snippet legend()}<span>Optical study</span>{/snippet}
<main>
  <header><strong>Silvered Lab</strong><span>{#if children}{@render children()}{:else}{@render legend()}{/if}</span></header>
  <section>
    <div><h1>{title}</h1></div>
    <div class="view"><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip tone　↔</button>
    <span aria-live="polite">{caption}</span></div>
  </section>
  <figure>
    <svg viewBox="-440 -225 880 450" role="img" aria-label="A bank of moving equalizer vanes" class={{ flip:active === 1 }}>
      <defs>
        <linearGradient id="trace" x2="0" y2="1">
          <stop stop-color="var(--a)"/><stop offset=".53" stop-color="var(--c)"/><stop offset="1" stop-color="var(--b)"/>
        </linearGradient>
      </defs>
      <g class="live">
        {#each Array(81) as _, k (k)}
          {const height = $derived(20 + Math.abs(Math.sin(k*0.219)+.46*Math.sin(k*.7))*(45+level*3))}
          <rect x={k*10-404} y={-height} height={height*2} width="8" rx="4" fill={k%7===0?"var(--c)":"url(#trace)"}/>
        {/each}
      </g>
    </svg>
  </figure>
  <footer>
    <label for="level">Gain</label>
    <div>
      <button type="button" aria-label="Decrease gain" onclick={() => adjust(-1)}>−</button>
      <output id="level">{level} dB</output>
      <button type="button" aria-label="Increase gain" onclick={() => adjust(1)}>+</button>
    </div>
    <button type="button" disabled={offset === 0} onclick={() => level = baseline}>Reset</button>
  </footer>
</main>

<style>
  main {
    --ink:oklch(from #efdfff l c h); --bg:#0d1020; --a:#bbd3ff; --b:#4453a0; --c:#e5eaff;
    min-height:100dvh; color:var(--ink); background:var(--bg); display:flex; flex-direction:column;
    gap:3dvh; padding:4dvh 5vw; font:clamp(12px,1vw,16px)/1.3 ui-monospace,monospace
  }
  header,footer,section,div { display:flex; gap:.65rem; align-items:center; flex-wrap:wrap; justify-content:space-between }
  header { letter-spacing:.06em; text-transform:uppercase; border-bottom:1px solid; padding-bottom:1.5rem }
  section { flex-direction:column; align-items:start }
  h1 { margin:0; font:750 clamp(3.5rem,12.2vw,8rem)/1 'Space Grotesk Variable',serif; letter-spacing:-.06em }
  figure {
    margin:0; flex:1; min-height:15rem; position:relative;
    background:repeating-linear-gradient(90deg,#8882 0 1px,transparent 1px 4%),repeating-linear-gradient(#8882 0 1px,transparent 1px 12.5%);
    border-block:1px solid color-mix(in oklch,var(--ink) 35%,transparent)
  }
  svg { position:absolute; inset:0; width:100%; height:100% }
  .flip { transform:scaleX(-1); filter:hue-rotate(126deg) }
  output { font-size:1.3em; min-width:5ch; text-align:center }
  button { color:inherit; background:transparent; font:inherit; border:1px solid; min-width:46px; min-height:46px; cursor:pointer; border-radius:3px; padding:0 .75rem }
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
    .live { animation:sweep 5s cubic-bezier(.4,0,.6,1) alternate infinite }
  }
  @keyframes sweep { to { transform:scaleY(.68) } }
</style>
