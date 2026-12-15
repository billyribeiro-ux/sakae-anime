<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let gear = $state(1);
  const gears = [0,1,2,4];
  const tempo=$derived(gears[gear]);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#151718', '#e9ddc1', '#e7c77c', '#434044', '#a8a6a0'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = 0, t = phase + v * 1.7 + 0.908;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+10.72)*43758.378)%1;
      c.scale(1.7,1.7);
      for(let i=0;i<4;i++)for(let j=0;j<4;j++){
       const x=(i-j)*45,y=(i+j-3)*22+111,h=12+182*rand(i*41+j)+28*sin(i+t+j);
       c.save();c.translate(x,y);
       c.fillStyle=cold;c.beginPath();c.moveTo(-44,-22);c.lineTo(0,0);c.lineTo(0,-h);c.lineTo(-44,-22-h);c.fill();
       c.fillStyle=hot;c.beginPath();c.moveTo(44,-22);c.lineTo(0,0);c.lineTo(0,-h);c.lineTo(44,-22-h);c.fill();
       c.translate(0,-h);c.fillStyle=ivory;c.fill(new Path2D('M-44 -22L0 -44L44 -22L0 0Z'));c.restore();
      }
      c.restore();
    }
    function loop(now: number) {
      const speed=tempo;
      if (last) phase += Math.min(48,now-last)*.001*speed;
      last = now;
      draw();
      if (speed && visible && !document.hidden && !reduce.matches) frame = requestAnimationFrame(loop);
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
    };
  };
</script>

<main>
  <header><strong>▰　Bracket Architecture</strong><span>Building studies　15</span></header>
  <article>
    <section><small>Transport</small><h1>Housing</h1></section>
    <figure>
      <canvas aria-label="An axonometric city in late light" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Transport" role="group">
      <button onclick={() => gear=(gear+1)%4}>Change speed</button>
      <output aria-live="polite">{gear?gears[gear]+"×":"Paused"}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #151718 l c h); --ink:oklch(from #e9ddc1 l c h); --accent:#e7c77c;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:center;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,23.71vw,9rem)/1.04 'Rethink Sans Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:center;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper),transparent 17% 48%,var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-block-end:1px solid} small {border-left:1.2em solid var(--accent);padding-left:.7rem}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-areas:"title" "ui";gap:2dvh}
    h1 {font-size:min(20.00vw,21dvh)}
  }
</style>
