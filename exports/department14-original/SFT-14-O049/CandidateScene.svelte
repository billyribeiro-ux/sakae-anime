<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
  const caption = $derived.by(() => labels[active]);
  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<SVGGElement> = node => {

    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, visible = false, phase = 0, last = 0;
    function paint(now: number) {
      if (last) phase += Math.min(50, now - last) / 1000;
      last = now;
      node.style.transform = 'rotate(' + (11 * Math.sin(phase * 0.45)) + 'deg)';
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
</script>

<main>
  <header><strong>⌖　Apogee Works</strong><span>Kiruna　/　01</span></header>
  <article>
    <figure role="img" aria-label="Overlapping camera blades" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <linearGradient id="foil" x2="1" y2="0.58">
        <stop stop-color="var(--b)"/><stop offset=".32" stop-color="var(--a)"/>
        <stop offset=".54" stop-color="var(--c)"/><stop offset=".78" stop-color="var(--a)"/>
        <stop offset="1" stop-color="var(--b)"/>
      </linearGradient>
    </defs>
    <circle r="277" stroke="var(--a)" stroke-width="8" stroke-dasharray="1 6.25" fill="none"/><path d="M-295 0H295M0 -295V295" stroke="var(--ink)" opacity=".5" stroke-dasharray="5 9"/>
    <g {@attach animate}>
      {#each Array(42) as _, i (i)}
        <ellipse cx="74" rx="188" ry="72" fill="url(#foil)" stroke="var(--bg)" transform="rotate({i*360/42})"/>
      {/each}
    </g>
  </svg></figure>
    <section><small>Unit　01　 /　 Flight dynamics</small><h1>Aperture</h1></section>
    <div class="controls"><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip view　↔</button>
    <span aria-live="polite">{caption}</span></div>
  </article>
  <footer><span>Tracking station</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #081823 l c h); --ink:oklch(from #ddfcff l c h); --a:#52ede2; --b:#13749a; --c:#ff7d4b;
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
  h1 { margin:.09em 0; font:550 clamp(2rem,16.5vw,8rem)/1.03 'Space Grotesk Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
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
    article { grid-template-areas:"art intro" "art controls"; grid-template-columns:1.25fr 1fr; grid-template-rows:1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(54vw,74dvh)); grid-area:art }
    h1 { font-size:min(8.2vw,24dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
</style>
