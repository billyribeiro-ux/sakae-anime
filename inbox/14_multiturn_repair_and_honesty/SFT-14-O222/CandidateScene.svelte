<script lang="ts">
  import '@fontsource-variable/archivo';
  import { page } from '$app/state';
  import { gearSpec } from '#lib/candidate/gearSpec222.ts';
  const still = $derived(page.url.searchParams.get(gearSpec.printKey)==='mono');
  let gear = $state(1);
  const gears = [0,1,2,4];
  const tempo=$derived(gears[gear]);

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
      const v = 0, t = phase + v * 1.7 + 1.236;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(0.45);
      for(let y=-9;y<=9;y++)for(let x=-14;x<=14;x++){
       const p=sin(x*1.5+y*.78+t),s=53;
       c.save();c.translate(x*s,y*s);c.rotate(p*1.7);
       c.fillStyle=p>.15?hot:ink;
       c.beginPath();c.roundRect(-s*.46,-s*.46,.92*s,.92*s,s*0.22);c.fill();
       c.fillStyle=p>.15?bg:ivory;c.font='900 '+s*.83+'px sans-serif';c.textAlign='center';c.textBaseline='middle';
       c.scale(.65+.32*cos(x+t),1);c.fillText('1379'[(x+15+y+24)%4],0,2);c.restore();
      }
      c.restore();
    }
    function loop(now: number) {
      const speed=tempo;
      if (last) phase += Math.min(48,now-last)*.001*speed;
      last = now;
      draw();
      if (speed && visible && !document.hidden && !reduce.matches) frame = requestAnimationFrame(loop);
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
  <header><strong>⁂　Punkt Verlag</strong><span>Form study　03</span></header>
  <article>
    <section><small>{gearSpec.label}</small><h1>Rasteroid</h1></section>
    <figure class={{still}}>
      <canvas aria-label="A typographic grid of moving counters" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Transport" role="group">
      <button onclick={() => gear=(gear+1)%4}>Change speed</button>
      <output aria-live="polite">{gear?gears[gear]+"×":"Paused"}</output>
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
  h1 {margin:.07em 0;font:870 clamp(2.2rem,16.63vw,9rem)/1.04 'Archivo Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-radius:50% / 30%;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:center;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  .still {filter:grayscale(1)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-bottom:5px solid} small {letter-spacing:.02em}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"art title" "art ui";grid-template-columns:1.26fr 1fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(7.68vw,19dvh)}
  }
</style>
