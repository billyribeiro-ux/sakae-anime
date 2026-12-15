<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let beat = $state(0);
  function jog(delta:number) { beat=(beat+delta+8)%8; }
  const response = $derived(beat/8);

  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#9531a1', '#fef4ff', '#ffce7e', '#1c0a1e', '#fe7c97'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    const entrance = gsap.context(() => {
      if (!reduce.matches) gsap.from(node, {opacity:.18, scale:.91, duration:1.25, ease:'power3.out'});
    },node);
    function draw() {
      const v = response, t = phase + v * 2 * Math.PI + 0.66;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.globalCompositeOperation='screen';c.rotate(0);
      for(let i=0;i<18;i++){
       const a=i*0.12+.26*sin(t*.52+i*.11);
       c.save();c.rotate(a);c.translate(-70+78*sin(t*.27+i),0);
       const g=c.createLinearGradient(0,0,130,0);
       g.addColorStop(0,ivory);g.addColorStop(.24,i%2?hot:cold);g.addColorStop(1,bg+'00');
       c.fillStyle=g;c.globalAlpha=.26;c.fillRect(0,-340,130,680);c.restore();
      }
      c.restore();
    }
    function loop(now: number) {
      if (last) phase += Math.min(48,now-last) / 1000;
      last = now;
      draw();
      if (visible && !document.hidden && !reduce.matches) frame = requestAnimationFrame(loop);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (reduce.matches) phase = 0;
      loop(0);
    }
    function size() {
      const ratio = Math.min(devicePixelRatio,2), width = node.clientWidth, height = node.clientHeight;
      node.width = Math.max(1, Math.round(width*ratio));
      node.height = Math.max(1, Math.round(height*ratio));
      const scale = Math.max(1,Math.min(width,height))/600;
      W = width/(2*scale); H = height/(2*scale);
      c.setTransform(scale*ratio,0,0,scale*ratio,node.width/2,node.height/2);
      sync();
    }
    const fit = new ResizeObserver(size);
    const watch = new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; sync(); });
    fit.observe(node); watch.observe(node);
    document.addEventListener('visibilitychange',sync);
    reduce.addEventListener('change',sync);
    $effect(sync);
    return () => {
      cancelAnimationFrame(frame);
      fit.disconnect(); watch.disconnect();
      document.removeEventListener('visibilitychange',sync);
      reduce.removeEventListener('change',sync);
      entrance.revert();
      if (!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();
    };
  };
</script>

<main>
  <header><strong>◈　Prismatic Lab</strong><span>Spectral lab　01</span></header>
  <article>
    <section><small>Time base</small><h1>Spectre</h1></section>
    <figure>
      <canvas aria-label="An array of diffracted light sheets" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Time base" role="group">
      <button aria-label="Previous eighth" onclick={() => jog(-1)}>−</button>
      <output aria-live="polite">Phase　{beat}/8</output>
      <button aria-label="Next eighth" onclick={() => jog(1)}>+</button>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #1c0a1e l c h); --ink:oklch(from #fef4ff l c h); --accent:#fe7c97;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "art" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,22.72vw,9rem)/1.04 'Bricolage Grotesque Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border:1px solid var(--line);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  small {display:inline-block;border-bottom:2px solid var(--accent);padding-bottom:.3em}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title ui" "art art";grid-template-columns:1.55fr 1fr;grid-template-rows:auto 1fr;align-content:stretch} .controls {align-self:center;justify-content:end} figure {min-height:42dvh}
    h1 {font-size:min(14.27vw,21dvh)}
  }
</style>
