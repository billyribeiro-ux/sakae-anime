<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let active = $state(0);
  const labels = ['East', 'West'];
  const caption = $derived(labels[active]);
  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<SVGGElement> = node => {

    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, visible = false, phase = 0, last = 0;
    function paint(now: number) {
      if (last) phase += Math.min(50, now - last) / 1000;
      last = now;
      node.style.transform = 'rotate(' + (15 * Math.sin(phase * 0.55)) + 'deg)';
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
  let amount = $state(62);
</script>

<main>
  <header><strong>Silvered Project</strong><span>Edition mixer</span></header>
  <article>
    <section>
      <small>Optical study　 /　 91 elements</small>
      <h1>Helix</h1>
    </section>
    <figure class={{ reverse: active === 1 }} role="img" aria-label="An armful of folded metallic leaves">
      <svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <linearGradient id="foil" x2="1" y2="0.58">
        <stop stop-color="var(--b)"/><stop offset=".32" stop-color="var(--a)"/>
        <stop offset=".54" stop-color="var(--c)"/><stop offset=".78" stop-color="var(--a)"/>
        <stop offset="1" stop-color="var(--b)"/>
      </linearGradient>
    </defs>
    <circle r="278" stroke="var(--a)" stroke-dasharray="1 8" stroke-width="10" opacity=".57" fill="none"/>
    <g {@attach animate}>
      {#each Array(91) as _, i (i)}
        <ellipse cy={i*4.4-202} rx={150+38*Math.sin(i*0.092)} ry="48" transform="rotate({(i-45)*amount/75})" fill="url(#foil)" stroke="var(--bg)" stroke-width="1.7"/>
      {/each}
    </g>
  </svg>
    </figure>
    <aside aria-label="Adjust composition">
      <label>Twist <output>{amount}%</output>
        <input type="range" min="5" max="100" bind:value={amount} aria-label="Twist" />
      </label>
      <div><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip print　↔</button>
    <span aria-live="polite">{caption}</span></div>
    </aside>
  </article>
</main>

<style>
  main {
    --ink:oklch(from #fbdfff l c h); --bg:#110d20; --a:#bdbbff; --b:#5844a0; --c:#eae5ff;
    min-height:100dvh; color:var(--ink); background:var(--bg);
    padding:0 5vw 4dvh; font:clamp(12px,1vw,16px)/1.5 system-ui,sans-serif; display:flex; flex-direction:column
  }
  header,div { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:.5rem }
  header { min-height:9dvh; border-bottom:1px solid currentColor }
  strong { font-size:1.25em; letter-spacing:-.04em }
  header span,small,output { font: .92em monospace; text-transform:uppercase; letter-spacing:.08em }
  article { flex:1; display:grid; grid-template-areas:"title" "image" "panel"; gap:1.5rem; align-content:space-evenly; grid-template-columns:minmax(0,1fr) }
  section { grid-area:title }
  h1 { font:700 clamp(3rem,20.0vw,7rem)/1 'Space Grotesk Variable',serif; margin:.07em 0; letter-spacing:-.06em; overflow-wrap:anywhere }
  figure { grid-area:image; position:relative; background:repeating-linear-gradient(0deg,transparent 0 3px,#8881 3px 4px); display:grid; place-items:center; margin:0; border:1px solid color-mix(in oklch,currentColor 28%,transparent) }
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
    article { width:min(100%,1650px); margin:auto; grid-template-areas:"image title" "image panel"; grid-template-columns:1fr 34%; grid-template-rows:1fr 1fr; gap:5vw; padding:5dvh 0 }
    section { align-self:end }
    svg { width:min(100%,70dvh) }
    h1 { font-size:min(10.2vw,10rem) }
  }
</style>
