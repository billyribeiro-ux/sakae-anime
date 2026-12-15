<script lang="ts">
  import '@fontsource-variable/archivo';
  let light = $state('Day');
  const hours = ['Day','Dusk','Night'];
  const response = $derived(hours.indexOf(light)*.21);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#e94627', '#160d09', '#fbf3ce', '#77180e', '#1c1429'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 2.196;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(0.4);
      for(let i=0;i<11;i++){
       c.save();c.rotate(i*0.29+.25*cos(t*.36+i*.22));
       c.translate(-102,-174);
       const w=170+58*sin(i*.17+t);
       c.fillStyle=i%3===0?hot:i%3===1?cold:ivory;c.fillRect(0,0,w,348);
       c.strokeStyle=ink;c.strokeRect(0,0,w,348);c.fillStyle=ink;
       c.font='900 66px sans-serif';c.fillText(String(i+1).padStart(2,'0'),10,71);
       for(let j=0;j<5;j++)c.fillRect(15,261+j*12,w-30,4);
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
    };
  };
</script>

<main>
  <header><strong>⁂　Werk Verlag</strong><span>Form study　05</span></header>
  <article>
    <section><small>Light meter</small><h1>Folio</h1></section>
    <figure style:--light={light==='Day'?'none':light==='Dusk'?'sepia(.55) brightness(.88)':'hue-rotate(170deg) brightness(.62)'}>
      <canvas aria-label="A stack of hinged print signatures" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Light meter" role="group">
      <label>Light <select bind:value={light}>{#each hours as hour (hour)}<option>{hour}</option>{/each}</select></label>
      <output aria-live="polite">{light}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #e94627 l c h); --ink:oklch(from #160d09 l c h); --accent:#fbf3ce;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:end;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:870 clamp(2.2rem,25.00vw,9rem)/1.04 'Archivo Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:end;min-width:0}
  select {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  select {margin-left:.5em}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { label:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-bottom:5px solid} small {letter-spacing:.02em}
  canvas {filter:var(--light)}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);grid-template-areas:"ui title";align-items:end} .controls {justify-content:start}
    h1 {font-size:min(16.00vw,21dvh)}
  }
</style>
