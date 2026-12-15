<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let active = $state(0);
  const labels = ['Recto', 'Verso'];
  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<SVGGElement> = node => {

    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, visible = false, phase = 0, last = 0;
    function paint(now: number) {
      if (last) phase += Math.min(50, now - last) / 1000;
      last = now;
      node.style.transform = 'translateX(' + (24 * Math.sin(phase * 0.775)) + 'px)';
      if (visible && !reduce.matches && !document.hidden) frame = requestAnimationFrame(paint);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (reduce.matches) phase = 0;
      paint(0);
    }
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    watch.observe(node);
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduce.removeEventListener('change', sync);
    };
  };
  const baseline = 20;
  let level = $state(baseline);
  const offset = $derived(level - baseline);
  function adjust(step: number) { level = Math.max(1, Math.min(45, level + step)); }
</script>

<main>
  <header><strong>Portico Press</strong><span>Spatial model</span></header>
  <section>
    <div><h1>Motor</h1></div>
    <div class="view">{#each labels as label, index (label)}
      <button type="button" aria-pressed={index === active} onclick={() => active = index}>{label}</button>
    {/each}</div>
  </section>
  <figure>
    <svg viewBox="-440 -225 880 450" role="img" aria-label="A pair of counterweighted rotors" class={{ flip:active === 1 }}>
      <defs>
        <linearGradient id="trace" x2="1" y2="1">
          <stop stop-color="var(--a)"/><stop offset=".53" stop-color="var(--c)"/><stop offset="1" stop-color="var(--b)"/>
        </linearGradient>
      </defs>
      <g {@attach animate}>
        {#each [-1,1] as sign (sign)}
          <g transform="translate({sign*186} 0) rotate({sign*level})">
            {#each Array(24) as _, k (k)}
              <ellipse cx="79" rx="100" ry={9+level*.6} transform="rotate({k*360/24})" fill="url(#trace)" stroke="var(--bg)" stroke-width="1.8"/>
            {/each}
            <circle r="31" fill="var(--bg)" stroke="var(--ink)"/>
          </g>
        {/each}
      </g>
    </svg>
  </figure>
  <footer>
    <label for="level">Angle</label>
    <div>
      <button type="button" aria-label="Decrease angle" onclick={() => adjust(-5)}>−</button>
      <output id="level">{level} °</output>
      <button type="button" aria-label="Increase angle" onclick={() => adjust(5)}>+</button>
    </div>
    <button type="button" disabled={offset === 0} onclick={() => level = baseline}>Reset</button>
  </footer>
</main>

<style>
  main {
    --ink:oklch(from #eadfcc l c h); --bg:#252522; --a:#d8a774; --b:#785f4c; --c:#b4aea2;
    min-height:100dvh; color:var(--ink); background:var(--bg); display:flex; flex-direction:column;
    gap:3dvh; padding:4dvh 5vw; font:clamp(12px,1vw,16px)/1.3 ui-monospace,monospace
  }
  header,footer,section,div { display:flex; gap:.65rem; align-items:center; flex-wrap:wrap; justify-content:space-between }
  header { letter-spacing:.06em; text-transform:uppercase; border-bottom:1px solid; padding-bottom:1.5rem }
  section { flex-direction:column; align-items:start }
  h1 { margin:0; font:750 clamp(3.5rem,20.0vw,8rem)/1 'Space Grotesk Variable',serif; letter-spacing:-.06em }
  figure {
    margin:0; flex:1; min-height:15rem; position:relative;
    background:repeating-linear-gradient(90deg,#8882 0 1px,transparent 1px 5%),repeating-linear-gradient(#8882 0 1px,transparent 1px 12.5%);
    border-block:1px solid color-mix(in oklch,var(--ink) 35%,transparent)
  }
  svg { position:absolute; inset:0; width:100%; height:100% }
  .flip { transform:scaleX(-1); filter:hue-rotate(134deg) }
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
</style>
