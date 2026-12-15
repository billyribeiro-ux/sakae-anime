<script lang="ts">
  import '@fontsource-variable/newsreader';
  let distance=$state(1);
  const rows=["Near","Middle","Far"];
  const response = $derived([.9,0,-.76][distance]);

  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#e8e3d6', '#282940', '#bc5945', '#515a79', '#ead5b2'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    const entrance = gsap.context(() => {
      if (!reduce.matches) gsap.from(node, {opacity:.18, scale:.91, duration:1.25, ease:'power3.out'});
    },node);
    function draw() {
      const v = response, t = phase + v * 1.7 + 2.114;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      const ramp = c.createLinearGradient(-178,-138,185,202);
      ramp.addColorStop(0,cold);ramp.addColorStop(.29,hot);ramp.addColorStop(.47,ivory);
      ramp.addColorStop(.62,hot);ramp.addColorStop(.85,cold);ramp.addColorStop(1,ivory);
      for(let j=0;j<2;j++){
       c.save();c.translate(j*260-130,0);c.scale(0.77,0.77);
       for(let i=0;i<14;i++){
       c.save();c.translate(14*cos(i+t*.42),13*i-95);c.rotate(.032*i*sin(t*.47));
       const slab=new Path2D('M-146 142V-42A146 146 0 0 1 146 -42V142Z');
       c.fillStyle=i%3?cold:hot;c.fill(slab);
       c.translate(3+8*sin(t*.4),-6);c.fillStyle=ramp;c.fill(slab);
       dot(0,-44,72,cold);dot(7,-39,68,i%2?ivory:hot);
       c.restore();
       }
       c.restore();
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
  <header><strong>◓　Perla Museum</strong><span>Material archive　08</span></header>
  <article>
    <section><small>Seating plan</small><h1>Frieze</h1></section>
    <figure>
      <canvas aria-label="A set of stone reliefs on a low plinth" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Seating plan" role="group">
      {#each rows as row,i (row)}<label><input type="radio" bind:group={distance} value={i}/>{row}</label>{/each}
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #e8e3d6 l c h); --ink:oklch(from #282940 l c h); --accent:#bc5945;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:center;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:450 clamp(2.2rem,25.00vw,9rem)/1.04 'Newsreader Variable',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:center;min-width:0}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper),transparent 17% 48%,var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { label:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-block:1px solid var(--line)} small {letter-spacing:.22em}
  label {display:flex;gap:.45rem;align-items:center;min-height:46px;cursor:pointer} input {accent-color:var(--ink);margin:0;width:21px;height:21px}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-areas:"title" "ui";gap:2dvh}
    h1 {font-size:min(20.00vw,21dvh)}
  }
</style>
