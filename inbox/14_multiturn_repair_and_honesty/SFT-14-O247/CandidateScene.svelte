<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let queued=$state(false);
  let confirmRemoval=$state(false);
  const response = $derived(queued?.18:0);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#f6efde', '#312928', '#777856', '#3a4435', '#ff6c45'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 4.006;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+7.657)*43758.378)%1;
      c.rotate(0.51);
      for(let i=0;i<120;i++){
       const start=-.6+rand(i)*.48,end=5.33+rand(i+18)*.4;
       c.strokeStyle=i%12?ink:cold;c.globalAlpha=.28+rand(i)*.58;c.lineWidth=1+rand(i+25)*3;
       c.beginPath();
       for(let j=0;j<84;j++){
       const a=start+(end-start)*j/84;
       const r=155+rand(i)*49*(.72+.35*sin(a+t*.6))+5*cos(4*a+t*.5)+rand(i+j)*5;
       c.lineTo(r*cos(a),r*sin(a)*0.71);
       }
       c.stroke();
      }
      c.globalAlpha=1;c.fillStyle=hot;c.fillRect(142,155,38,48);c.fillStyle=bg;c.fillRect(151,164,5,25);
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
  <header><strong>❖　Ume Paper</strong><span>Ink journal　05</span></header>
  <article>
    <section><small>Print queue</small><h1>Breath</h1></section>
    <figure>
      <canvas aria-label="An incomplete brush circle with a ragged edge" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Print queue" role="group">
      {#if confirmRemoval}<button onclick={() => {queued=false;confirmRemoval=false}}>Remove</button>
      <button onclick={() => confirmRemoval=false}>Cancel</button>{:else}<button onclick={() => {if(queued) confirmRemoval=true; else queued=true}}>{queued?"Remove print":"Queue print"}</button>{/if}<output aria-live="polite">{queued?"1 queued":"Empty"}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #f6efde l c h); --ink:oklch(from #312928 l c h); --accent:#777856;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:400 clamp(2.2rem,25.00vw,9rem)/1.04 'Instrument Serif',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-top:2px solid} small {color:var(--paper);background:var(--ink);padding:.3em .7em}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);grid-template-areas:"title ui";align-items:end} .controls {justify-content:end}
    h1 {font-size:min(16.00vw,21dvh)}
  }
</style>
