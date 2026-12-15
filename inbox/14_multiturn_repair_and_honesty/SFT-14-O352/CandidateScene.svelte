<script lang="ts">
  import '@fontsource-variable/archivo';
  let negative = $state(false);
  const response = $derived(negative ? .2 : 0);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#e7eae9', '#171718', '#244ccb', '#241c24', '#fc4e25'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 4.336;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(0.45);
      for(let j=0;j<2;j++){
       c.save();c.translate(0,j*255-129);
       for(let i=0;i<18;i++){
       const x=245*cos(i*.19+t*.43),h=119-3*i;
       c.fillStyle=[hot,cold,ink,ivory][i%4];c.fillRect(0,-h,x,h*2);
       c.fillStyle=bg;c.fillRect(x*.11,-h*.72,x*.76,11);
       c.fillRect(x*.11,-h*.5,x*.46,4);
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
    };
  };
</script>

<main>
  <header><strong>⁂　Kraft Verlag</strong><span>Form study　16</span></header>
  <article>
    <section><small>Light table</small><h1>Ledger</h1><p>Missing negative-ledger.tif · Procedural edition</p></section>
    <figure style:--grade={negative?'invert(1)':'none'}>
      <canvas aria-label="A book block hinged around a spine" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Light table" role="group">
      <button aria-pressed={negative} onclick={() => negative=!negative}>{negative?"Show positive":"Invert print"}</button>
      <output aria-live="polite">{negative?"Negative":"Positive"}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #e7eae9 l c h); --ink:oklch(from #171718 l c h); --accent:#244ccb;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "art" "ui";align-content:space-evenly;padding-block:2dvh;text-align:center;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:870 clamp(2.2rem,23.00vw,9rem)/1.04 'Archivo Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-radius:50% 50% 0 0 / 26% 26% 0 0;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:center;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  [aria-pressed=true] {background:var(--ink);color:var(--paper)}
  section p {font:12px/1.4 monospace;overflow-wrap:anywhere}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-bottom:5px solid} small {letter-spacing:.02em}
  canvas {filter:var(--grade)}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title art" "ui art";grid-template-columns:1fr 1.26fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(10.61vw,19dvh)}
  }
</style>
