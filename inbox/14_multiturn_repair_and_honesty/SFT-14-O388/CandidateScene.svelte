<script lang="ts">
  import '@fontsource-variable/fraunces';
  let guide=$state(0);
  const grids=["No guides","Thirds","Center"];

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#f9eacf', '#251022', '#ed8797', '#884352', '#cadf86'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = 0, t = phase + v * 1.7 + 6.064;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      c.translate(-52,45);c.scale(1.6,1.6);
      for(let i=9;i>0;i--){
       c.save();c.rotate(i*0.698+t*.11);
       const d=56*Math.sqrt(i)*(1+.14*sin(t*.77+i*.18));
       c.translate(0,-d*.6);c.scale(d/163,d/153);
       c.fillStyle=i%4?hot:ivory;c.globalAlpha=.71;c.beginPath();
       c.moveTo(0,127);c.bezierCurveTo(-105,18,-64,-88,0,-142);
       c.bezierCurveTo(64,-88,105,18,0,127);c.fill();c.strokeStyle=cold;c.stroke();
       c.strokeStyle=ink;c.globalAlpha=.48;
       c.stroke(new Path2D('M0 121V-132'));
       for(let k=-4;k<=4;k++){
        c.beginPath();c.moveTo(-42,k*20-28);c.lineTo(0,k*20);c.lineTo(42,k*20-28);c.stroke();
       }
       c.restore();
      }
      dot(0,0,26,ink);dot(0,0,16,ivory);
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
  <header><strong>✿　Seedling Herbarium</strong><span>Living systems　19</span></header>
  <article>
    <section><small>Safe areas</small><h1>Lotus</h1></section>
    <figure style:--grid={["0","33.333%","50%"][guide]}>
      <canvas aria-label="Overlapping translucent petals opening from a central bud" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Safe areas" role="group">
      <button onclick={() => guide=(guide+1)%3}>Overlay</button>
      <output aria-live="polite">{grids[guide]}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #251022 l c h); --ink:oklch(from #f9eacf l c h); --accent:#ed8797;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"art" "title" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:450 clamp(2.2rem,25.00vw,9rem)/1.04 'Fraunces Variable',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;outline:6px solid;transform:rotate(3deg) scale(.92);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-bottom:1px dashed var(--line)} h1 {font-style:italic}
  figure::after {content:"";position:absolute;inset:0;background:linear-gradient(90deg,#fff9 1px,transparent 1px),linear-gradient(#fff9 1px,transparent 1px);background-size:var(--grid) var(--grid);mix-blend-mode:difference}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title art" "ui art";grid-template-columns:1fr 1.26fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(15.00vw,19dvh)}
  }
</style>
