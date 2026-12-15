<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { page } from '$app/state';
  const initial = $derived(page.url.searchParams.get('card') === '2' ? 1 : 0);
  let flipped = $state(false);
  const active = $derived(flipped ? 1 - initial : initial);
  const labels = ['East', 'West'];
  const baseline = 68;
  let level = $state(baseline);
  const offset = $derived(level - baseline);
  function adjust(step: number) { level = Math.max(1, Math.min(88, level + step)); }
</script>

<main>
  <header><strong>Apogee Studies</strong><span>Flight dynamics</span></header>
  <section>
    <div><h1>Beacon</h1></div>
    <div class="view"><span aria-live="polite">0{active + 1} / 02</span>
    <button type="button" onclick={() => flipped = !flipped}>Show {labels[1-active]}　→</button></div>
  </section>
  <figure>
    <svg viewBox="-440 -225 880 450" role="img" aria-label="A halftone print of a crossing wave" class={{ flip:active === 1 }}>
      <defs>
        <linearGradient id="trace" x2="1" y2="1">
          <stop stop-color="var(--a)"/><stop offset=".53" stop-color="var(--c)"/><stop offset="1" stop-color="var(--b)"/>
        </linearGradient>
      </defs>
      <g class="live">
        {#each Array(800) as _, k (k)}
          {const x = k%40 - 19.5}
          {const y = Math.floor(k/40)-9.5}
          {const d = $derived(y - level*.08*Math.sin(x*0.335))}
          <circle cx={x*20} cy={y*20} r={1.2+8*Math.exp(-d*d/15)} fill={d>0?"var(--c)":"var(--a)"}/>
        {/each}
      </g>
    </svg>
  </figure>
  <footer>
    <label for="level">Amplitude</label>
    <div>
      <button type="button" aria-label="Decrease amplitude" onclick={() => adjust(-4)}>−</button>
      <output id="level">{level} %</output>
      <button type="button" aria-label="Increase amplitude" onclick={() => adjust(4)}>+</button>
    </div>
    <button type="button" disabled={offset === 0} onclick={() => level = baseline}>Reset</button>
  </footer>
</main>

<style>
  main {
    --ink:oklch(from #dde6ff l c h); --bg:#0a0823; --a:#5290ed; --b:#131a9a; --c:#fff54b;
    min-height:100dvh; color:var(--ink); background:var(--bg); display:flex; flex-direction:column;
    gap:3dvh; padding:4dvh 5vw; font:clamp(12px,1vw,16px)/1.3 ui-monospace,monospace
  }
  header,footer,section,div { display:flex; gap:.65rem; align-items:center; flex-wrap:wrap; justify-content:space-between }
  header { letter-spacing:.06em; text-transform:uppercase; border-bottom:1px solid; padding-bottom:1.5rem }
  section { flex-direction:column; align-items:start }
  h1 { margin:0; font:750 clamp(3.5rem,20.0vw,8rem)/1 'Space Grotesk Variable',serif; letter-spacing:-.06em }
  figure {
    margin:0; flex:1; min-height:15rem; position:relative;
    background:repeating-linear-gradient(90deg,#8882 0 1px,transparent 1px 4%),repeating-linear-gradient(#8882 0 1px,transparent 1px 12.5%);
    border-block:1px solid color-mix(in oklch,var(--ink) 35%,transparent)
  }
  svg { position:absolute; inset:0; width:100%; height:100% }
  .flip { transform:scaleX(-1); filter:hue-rotate(158deg) }
  output { font-size:1.3em; min-width:5ch; text-align:center }
  button { color:inherit; background:transparent; font:inherit; border:1px solid; min-width:46px; min-height:46px; cursor:pointer; border-radius:3px; padding:0 .75rem }
  .view button { padding:0 1.25em }
  button:disabled { opacity:.55; cursor:default }
  button:focus-visible { outline:3px solid; outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:enabled:hover { box-shadow:inset 0 -4px var(--a) } }
  @media (min-width:768px) { section { flex-direction:row; align-items:center } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1600px)/2) }
    h1 { font-size:min(10vw,16dvh) }
    footer { font-size:1.15em }
  }
  @media (prefers-reduced-motion:no-preference) {
    .live { animation:sweep 7s cubic-bezier(.4,0,.6,1) alternate infinite }
  }
  @keyframes sweep { to { transform:translateY(-14px) } }
</style>
