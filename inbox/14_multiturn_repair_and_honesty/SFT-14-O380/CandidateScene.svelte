<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let part=$state(0);
  let previous=$state(0);
  const cuts=['Start','Bridge','End'];
  function seek(index:number) { previous=part; part=index; }
  const response = $derived(part*.36);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#0b1335', '#f9ecff', '#80fff9', '#4629db', '#ff8ccd'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 5.68;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const ramp = c.createLinearGradient(-178,-138,185,202);
      ramp.addColorStop(0,cold);ramp.addColorStop(.29,hot);ramp.addColorStop(.47,ivory);
      ramp.addColorStop(.62,hot);ramp.addColorStop(.85,cold);ramp.addColorStop(1,ivory);
      c.translate(-61,0);c.rotate(-1.21);c.scale(1.14,1.14);
      c.rotate(0.24+.19*sin(t*.73));
      for(let i=0;i<50;i++){
       c.lineWidth=3;c.strokeStyle='hsl('+(i*317/50+t*12)+' 96% 67%)';
       c.beginPath();c.moveTo(0,0);c.bezierCurveTo(310,(i-20)*13,358,-238+10*i,912,65+18*i);c.stroke();
      }
      for(let j=1;j<=5;j++){
       c.save(); c.translate(-j*88,0); c.globalAlpha=.11*(6-j);
       c.fillStyle=ramp;c.fill(new Path2D('M0 -187L161 95H-161Z'));c.restore();
      }
      c.fillStyle=ramp;c.beginPath();c.moveTo(0,-204);c.lineTo(188,114);c.lineTo(-188,114);c.fill();
      c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.moveTo(-1100,52);c.lineTo(-111,0);c.stroke();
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
  <header><strong>◈　Diffuse Lab</strong><span>Spectral lab　18</span></header>
  <article>
    <section><small>Cut sheet</small><h1>Daybreak</h1><p>Missing part-daybreak.tif · Procedural edition</p></section>
    <figure>
      <canvas aria-label="A prism casting separated beams through a dark chamber" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Cut sheet" role="group">
      {#each cuts as cut,i (cut)}<button aria-pressed={part===i} onclick={() => seek(i)}>{cut}</button>{/each}<button disabled={previous===part} onclick={() => part=previous}>Undo</button>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #0b1335 l c h); --ink:oklch(from #f9ecff l c h); --accent:#80fff9;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"art" "title" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,18.44vw,9rem)/1.04 'Bricolage Grotesque Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;outline:6px solid;transform:rotate(3deg) scale(.92);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  [aria-pressed=true] {background:var(--ink);color:var(--paper)}
  button:disabled {opacity:.54;cursor:default}
  section p {font:12px/1.4 monospace;overflow-wrap:anywhere}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  small {display:inline-block;border-bottom:2px solid var(--accent);padding-bottom:.3em}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title art" "ui art";grid-template-columns:1fr 1.26fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(8.51vw,19dvh)}
  }
</style>
