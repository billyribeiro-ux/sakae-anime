<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let east=$state(0);
  let north=$state(0);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#efe3ff', '#301346', '#994bdd', '#3c2189', '#ff6492'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = 0, t = phase + v * 1.7 + 1.84;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(1.53);
      for(let i=0;i<27;i++){
       c.beginPath();c.lineWidth=5;
       c.strokeStyle='hsl('+(i*12+t*23)+' 90% 68%)';
       c.globalAlpha=.35+.6*sin(i*Math.PI/27);
       for(let j=-120;j<=120;j++){
       const x=j*6,y=140*sin(x*.009+t*.65+i*.034)+72*cos(x*.015-i*.031+t*.31);
       c.lineTo(x,y);
       }
       c.stroke();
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
  <header><strong>◈　Doppler Lab</strong><span>Spectral lab　10</span></header>
  <article>
    <section><small>Viewfinder</small><h1>Neonwave</h1></section>
    <figure style:--east={east+'%'} style:--north={north+'%'}>
      <canvas aria-label="Luminous strands of refracted light" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Viewfinder" role="group">
      <label>X　{east}%<input type="range" min="-16" max="16" bind:value={east}/></label>
      <label>Y　{north}%<input type="range" min="-16" max="16" bind:value={north}/></label>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #efe3ff l c h); --ink:oklch(from #301346 l c h); --accent:#994bdd;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:end;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,16.59vw,9rem)/1.04 'Bricolage Grotesque Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:end;min-width:0}
  input {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  label {min-width:0;flex:1 1 160px;max-width:360px} input {display:block;width:100%;margin:0;accent-color:var(--ink)}
  input {padding:0;cursor:ew-resize}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { label:hover {box-shadow:inset 0 -3px var(--accent)} }
  small {display:inline-block;border-bottom:2px solid var(--accent);padding-bottom:.3em}
  canvas {translate:var(--east) var(--north)}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);grid-template-areas:"ui title";align-items:end} .controls {justify-content:start}
    h1 {font-size:min(10.42vw,21dvh)}
  }
</style>
