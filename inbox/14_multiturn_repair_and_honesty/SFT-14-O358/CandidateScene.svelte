<script lang="ts">
  import '@fontsource-variable/fraunces';
  let grade=$state(100);
  let saved=$state(100);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#dddcc6', '#232e25', '#487040', '#19342d', '#c87729'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = 0, t = phase + v * 1.7 + 1.484;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      function grow(x:number,y:number,a:number,length:number,depth:number){
       const X=x+length*cos(a),Y=y+length*sin(a);
       c.lineWidth=depth*1.1;c.strokeStyle=depth>3?ink:cold;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
       if(depth===1){dot(X,Y,11,hot,.82);return}
       const bend=.14*sin(t*.67+y*.013);
       grow(X,Y,a+0.64+bend,length*.77,depth-1);
       grow(X,Y,a-0.64+bend,length*.74,depth-1);
      }
      grow(0,245,-Math.PI/2,164,7);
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
  <header><strong>✿　Mosswood Herbarium</strong><span>Living systems　16</span></header>
  <article>
    <section><small>Grade memory</small><h1>Fernery</h1></section>
    <figure style:--grade={grade+'%'}>
      <canvas aria-label="Branching fronds reaching for the light" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Grade memory" role="group">
      <label>Contrast　<output aria-live="polite">{grade}%</output><input type="range" min="50" max="180" bind:value={grade}/></label>
      <button onclick={() => saved=grade}>Store</button>
      <button onclick={() => grade=saved}>Recall {saved}</button>
    </div>
  </article>
</main>

<style>
  @layer print {
  main {
    --paper:oklch(from #dddcc6 l c h); --ink:oklch(from #232e25 l c h); --accent:#487040;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:450 clamp(2.2rem,23.05vw,9rem)/1.04 'Fraunces Variable',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button, input {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  label {min-width:0;flex:1 1 160px;max-width:360px} input {display:block;width:100%;margin:0;accent-color:var(--ink)}
  input {padding:0;cursor:ew-resize}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-bottom:1px dashed var(--line)} h1 {font-style:italic}
  canvas {filter:contrast(var(--grade))}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);grid-template-areas:"title ui";align-items:end} .controls {justify-content:end}
    h1 {font-size:min(14.48vw,21dvh)}
  }
  }
</style>
