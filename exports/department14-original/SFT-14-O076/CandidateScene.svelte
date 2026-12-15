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
      node.style.transform = 'rotate(' + (14 * Math.sin(phase * 0.525)) + 'deg)';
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
  <header><strong>◫　Portico Office</strong><span>Kyoto　/　07</span></header>
  <article>
    <figure role="img" aria-label="Dry brush marks beneath a vermilion sun" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <path d="M-280 0H280M0 -280V280M-260 -260H260V260H-260Z" fill="none" stroke="var(--a)" opacity=".35"/>
    <g {@attach animate}>
      <circle cx="53" cy="-88" r="140" fill="var(--a)"/>
      {#each Array(80) as _, i (i)}
        <path d="M{-264+23*Math.sin(i)} {34+i*2.4} q135 {-128*Math.sin(i*.019)} 250 -50 t{246+22*Math.cos(i)} -32" stroke="var(--ink)" opacity={.3+.6*Math.abs(Math.sin(i*4))} fill="none" stroke-width={1+i%4}/>
      {/each}
    </g>
  </svg></figure>
    <section><h1>Ember</h1><small>Plan　07　 /　 Spatial model</small></section>
    <div class="controls"><button type="button" onclick={() => active = 1 - active} aria-pressed={active === 1}>Reverse take　⇄</button></div>
  </article>
  <footer><span>Section drawing</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #252522 l c h); --ink:oklch(from #eadfcc l c h); --a:#d8a774; --b:#785f4c; --c:#b4aea2;
    color:var(--ink); background:repeating-linear-gradient(90deg, transparent 0 12.4vw,#ffffff0a 12.4vw 12.5vw),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh;  }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"art" "intro" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:end }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:550 clamp(2rem,22vw,8rem)/1.03 'Space Grotesk Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:end }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:1px; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"art intro" "art controls"; grid-template-columns:1.25fr 1fr; grid-template-rows:1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(54vw,76dvh)); grid-area:art }
    h1 { font-size:min(11.4vw,24dvh) }
    section { align-self:center }
    .controls { align-self:start }
  }
</style>
