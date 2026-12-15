<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let guide=$state(0);
  const grids=["No guides","Thirds","Center"];

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#161d2d', '#d9e4ef', '#6877a2', '#0c172f', '#ffffff'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = 0, t = phase + v * 1.7 + 0.77;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const ramp = c.createLinearGradient(-178,-138,185,202);
      ramp.addColorStop(0,cold);ramp.addColorStop(.29,hot);ramp.addColorStop(.47,ivory);
      ramp.addColorStop(.62,hot);ramp.addColorStop(.85,cold);ramp.addColorStop(1,ivory);
      c.rotate(-0.64);
      for(let i=0;i<5;i++){
       const a=i*Math.PI*2/5+t*.28,b=a+2*Math.PI/5;
       const x=253*cos(a),y=253*sin(a);
       c.fillStyle=i%3?hot:ivory;c.beginPath();c.moveTo(38*sin(t),42*cos(t));c.lineTo(x,y);c.lineTo(253*cos(b),253*sin(b));c.closePath();c.fill();
       c.fillStyle=ramp;c.beginPath();c.moveTo(.45*x,.45*y);c.lineTo(x,y);c.lineTo(258*cos(b),258*sin(b));c.closePath();c.fill();c.strokeStyle=cold;c.stroke();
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
    };
  };
</script>

<main>
  <header><strong>◐　Foil Optics</strong><span>Optical research　05</span></header>
  <article>
    <section><small>Safe areas</small><h1>Mineral</h1></section>
    <figure style:--grid={["0","33.333%","50%"][guide]}>
      <canvas aria-label="A faceted crystal turning around its own axis" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Safe areas" role="group">
      <button onclick={() => guide=(guide+1)%3}>Overlay</button>
      <output aria-live="polite">{grids[guide]}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #d9e4ef l c h); --ink:oklch(from #161d2d l c h); --accent:#6877a2;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "art" "ui";align-content:space-evenly;padding-block:2dvh;text-align:center;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,24.38vw,9rem)/1.04 'Space Grotesk Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-radius:50% / 30%;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:center;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  small {border:1px solid var(--line);border-radius:25px;padding:.3em .85em;display:inline-block}
  figure::after {content:"";position:absolute;inset:0;background:linear-gradient(90deg,#fff9 1px,transparent 1px),linear-gradient(#fff9 1px,transparent 1px);background-size:var(--grid) var(--grid);mix-blend-mode:difference}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"art title" "art ui";grid-template-columns:1.26fr 1fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(11.25vw,19dvh)}
  }
</style>
