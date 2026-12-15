<script lang="ts">
  import '@fontsource-variable/newsreader';
  import type { Cue10 } from './lightSpec223.ts';
  let light = $state('Day');
  const hours = ['Day','Dusk','Night'];
  const cues = $derived<Cue10[]>([{id:1,label:'Light meter',amount:hours.indexOf(light)*.21}]);
  const response = $derived(cues[0].amount);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#f5efe2', '#392518', '#b47540', '#67351c', '#e9c494'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 2.854;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.save();c.translate(0,211);c.scale(1,.16);
      const shade=c.createRadialGradient(0,0,2,0,0,222);
      shade.addColorStop(0,cold);shade.addColorStop(1,bg);
      c.fillStyle=shade;c.fillRect(-232,-231,465,462);c.restore();
      let y=211;
      for(let i=0;i<3;i++){
       const h=78*(1-.043*i),r=95*(1-.067*i)+19*sin(i*4),x=22*sin(i*4+t*.44);
       y-=h;
       c.save();c.translate(x,y);c.rotate(.1*sin(i+t*.22));
       const stone=c.createRadialGradient(-r*.53,-h*.64,0,0,0,r);
       stone.addColorStop(0,i%2?ivory:ink);stone.addColorStop(.42,i%2?hot:cold);stone.addColorStop(1,bg);
       c.fillStyle=stone;c.beginPath();c.ellipse(0,0,r,h,0,0,7);c.fill();
       c.clip();c.globalAlpha=.28;c.strokeStyle=ivory;
       for(let j=0;j<24;j++){c.beginPath();c.ellipse(0,-h*.23,r+3,h*(j+3)*.04,0,0,7);c.stroke()}
       c.restore();y-=h;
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
  <header><strong>◓　Leven Museum</strong><span>Material archive　03</span></header>
  <article>
    <section><small>{#each cues as cue (cue.id)}{cue.label}{/each}</small><h1>Stillness</h1></section>
    <figure style:--light={light==='Day'?'none':light==='Dusk'?'sepia(.55) brightness(.88)':'hue-rotate(170deg) brightness(.62)'}>
      <canvas aria-label="Polished stones balanced in a pool of shadow" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Light meter" role="group">
      <label>Light <select bind:value={light}>{#each hours as hour (hour)}<option>{hour}</option>{/each}</select></label>
      <output aria-live="polite">{light}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #f5efe2 l c h); --ink:oklch(from #392518 l c h); --accent:#b47540;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:end;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:450 clamp(2.2rem,25.00vw,9rem)/1.04 'Newsreader Variable',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:end;min-width:0}
  select {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  select {margin-left:.5em}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { label:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-block:1px solid var(--line)} small {letter-spacing:.22em}
  canvas {filter:var(--light)}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);grid-template-areas:"ui title";align-items:end} .controls {justify-content:start}
    h1 {font-size:min(15.78vw,21dvh)}
  }
</style>
