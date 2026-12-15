<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import { page } from '$app/state';
  import { splitSpec } from '#lib/candidate/splitSpec386.ts';
  const still = $derived(page.url.searchParams.get(splitSpec.printKey)==='mono');
  let split=$state(50);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#e1daca', '#24201e', '#b18c4f', '#534537', '#fff7e4'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = 0, t = phase + v * 1.7 + 2.828;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(0.58);
      for(let i=-8;i<=8;i++)for(let j=-5;j<=5;j++){
       c.save();c.translate(55*i,55*j);
       const w=55*.46,a=t*.56+i*.44+j*.41;
       c.fillStyle=cold;c.fillRect(-w,-w,w*2,w*2);
       c.fillStyle=hot;c.fillRect(-w,-w,w*2,w*.3);
       c.fillStyle=cos(a)>.1?ink:ivory;c.beginPath();c.moveTo(-w,w);c.lineTo(-w,-w);c.lineTo(-w+2*w*cos(a),-w+w*.4*sin(a));c.lineTo(-w+2*w*cos(a),w+w*.4*sin(a));c.fill();c.restore();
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
  <header><strong>▰　Taper Architecture</strong><span>Building studies　19</span></header>
  <article>
    <section><small>{splitSpec.label}</small><h1>Assembly</h1></section>
    <figure style:--cut={split+'%'} class={{still}}>
      <canvas aria-label="A grid of brass louvers on concrete" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Contact print" role="group">
      <label>Tint boundary　<output aria-live="polite">{split}%</output><input type="range" min="0" max="100" bind:value={split}/></label>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #e1daca l c h); --ink:oklch(from #24201e l c h); --accent:#b18c4f;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "art" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,19.19vw,9rem)/1.04 'Rethink Sans Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-block:1px solid var(--line);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  input {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  label {min-width:0;flex:1 1 160px;max-width:360px} input {display:block;width:100%;margin:0;accent-color:var(--ink)}
  input {padding:0;cursor:ew-resize}
  .still {filter:grayscale(1)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { label:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-block-end:1px solid} small {border-left:1.2em solid var(--accent);padding-left:.7rem}
  figure::after {content:"";position:absolute;inset:0 var(--cut) 0 0;background:var(--accent);mix-blend-mode:color;pointer-events:none;border-right:1px solid white}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title art" "ui art";grid-template-columns:1fr 1.26fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(8.86vw,19dvh)}
  }
</style>
