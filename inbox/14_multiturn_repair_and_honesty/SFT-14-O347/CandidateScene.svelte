<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let light = $state('Day');
  const hours = ['Day','Dusk','Night'];
  const response = $derived(hours.indexOf(light)*.21);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#60615c', '#1d1c19', '#d7ba84', '#efe8d9', '#b1321c'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 2.526;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+10.75)*43758.378)%1;
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      for(let i=0;i<7;i++){
       c.save();c.rotate(t*.31+i*2.39996);c.translate(0,-166-36*sin(i));
       const scale=0.68*(.67+.53*rand(i));c.scale(scale,scale);
       c.fillStyle=i%2?hot:ink;c.beginPath();c.ellipse(0,0,87,28,0,0,7);c.fill();
       c.save();c.translate(-68,0);c.rotate(.42*sin(i+t*3));c.fill(new Path2D('M0 0L-66 -32L-47 0L-66 32Z'));c.restore();
       dot(54,-7,6,bg);dot(55,-7,3,ink);dot(9,0,19,ivory,.8);c.restore();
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
  <header><strong>❖　Aki Paper</strong><span>Ink journal　15</span></header>
  <article>
    <section><small>Light meter</small><h1>Shoal</h1></section>
    <figure style:--light={light==='Day'?'none':light==='Dusk'?'sepia(.55) brightness(.88)':'hue-rotate(170deg) brightness(.62)'}>
      <canvas aria-label="Fish moving below a paper surface" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Light meter" role="group">
      <label>Light <select bind:value={light}>{#each hours as hour (hour)}<option>{hour}</option>{/each}</select></label>
      <output aria-live="polite">{light}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #efe8d9 l c h); --ink:oklch(from #1d1c19 l c h); --accent:#b1321c;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"art" "title" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:400 clamp(2.2rem,25.00vw,9rem)/1.04 'Instrument Serif',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-radius:4px;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  select {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  select {margin-left:.5em}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { label:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-top:2px solid} small {color:var(--paper);background:var(--ink);padding:.3em .7em}
  canvas {filter:var(--light)}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"art title" "art ui";grid-template-columns:1.26fr 1fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(15.00vw,19dvh)}
  }
</style>
