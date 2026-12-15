<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<SVGGElement> = node => {

    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, visible = false, phase = 0, last = 0;
    function paint(now: number) {
      if (last) phase += Math.min(50, now - last) / 1000;
      last = now;
      node.style.transform = 'rotate(' + (10 * Math.sin(phase * 0.425)) + 'deg)';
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
  <header><strong>✧　Violet Studio</strong><span>Oslo　/　19</span></header>
  <article>
    <section><h1>Vector</h1><small>Band　19　 /　 Light sculpture</small></section>
    <figure role="img" aria-label="An array of compass needles" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <linearGradient id="foil" x2="1" y2="0.58">
        <stop stop-color="var(--b)"/><stop offset=".32" stop-color="var(--a)"/>
        <stop offset=".54" stop-color="var(--c)"/><stop offset=".78" stop-color="var(--a)"/>
        <stop offset="1" stop-color="var(--b)"/>
      </linearGradient>
    </defs>
    <circle r="276" fill="none" stroke="url(#foil)" stroke-width="1.5"/>
    <g {@attach animate}>
      {#each Array(289) as _, i (i)}
        <path d="M-13 0L9 -4 16 0 9 4Z" transform="translate({(i%17-8)*30} {(Math.floor(i/17)-8)*30}) rotate({Math.atan2(Math.floor(i/17)-8,i%17-8)*57.3+i*1.5})" fill={i%7?"var(--a)":"var(--c)"}/>
      {/each}
    </g>
  </svg></figure>
    <div class="controls"><button type="button" onclick={() => active = 1 - active} aria-pressed={active === 1}>Reverse proof　⇄</button></div>
  </article>
  <footer><span>Visible spectrum</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #230d27 l c h); --ink:oklch(from #fff4f9 l c h); --a:#ffa2f8; --b:#b447ed; --c:#ff9471;
    color:var(--ink); background:radial-gradient(circle at 50% 52%,#8034e82e,transparent 62%),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh; border-block-end:1px solid; }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"intro" "art" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:start }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:550 clamp(2rem,22vw,8rem)/1.03 'Bricolage Grotesque Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:start }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:60px; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"intro art" "controls art"; grid-template-columns:1fr 1.25fr; grid-template-rows:1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(56vw,77dvh)); grid-area:art }
    h1 { font-size:min(11.0vw,24dvh) }
    section { align-self:center }
    .controls { align-self:start }
  }
</style>
