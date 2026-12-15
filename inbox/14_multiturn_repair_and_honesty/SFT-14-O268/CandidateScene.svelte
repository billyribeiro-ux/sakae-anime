<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { page } from '$app/state';
  import { backwardsSpec } from '#lib/candidate/backwardsSpec268.ts';
  const still = $derived(page.url.searchParams.get(backwardsSpec.printKey)==='mono');
  let backwards = $state(false);
  const tempo=$derived(backwards?-1:1);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#237584', '#effbe9', '#f5ea86', '#0c242d', '#67ddaf'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = 0, t = phase + v * 1.7 + 0.304;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+8.308)*43758.378)%1;
      c.rotate(1.23);
      for(let j=0;j<5;j++){
       const sway=(y:number)=>j*143-286+54*sin(y*.01+t*.49+j);
       c.strokeStyle=ink;c.lineWidth=2;c.beginPath();
       for(let y=-275;y<364;y+=6)c.lineTo(sway(y),y);
       c.stroke();
       for(let i=0;i<28;i++){
       const y=i*20-256;
       c.save();c.translate(sway(y),y);c.rotate((i%2?-1:1)*(.89+.26*sin(i+t)));
       c.scale(.25+rand(i)*.62,.78);
       c.fillStyle=i%3?hot:cold;
       c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(54,-37,0,-127);c.quadraticCurveTo(-43,-42,0,0);c.fill();
       c.strokeStyle=ivory;c.beginPath();c.moveTo(0,0);c.lineTo(0,-112);c.stroke();c.restore();
       }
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
  <header><strong>✿　Foxglove Herbarium</strong><span>Living systems　07</span></header>
  <article>
    <section><small>{backwardsSpec.label}</small><h1>Tendril</h1></section>
    <figure class={{still}}>
      <canvas aria-label="A climbing branch with paired leaves" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Shuttle" role="group">
      <button aria-pressed={backwards} onclick={() => backwards=!backwards}>Reverse</button>
      <output aria-live="polite">{backwards?"Backward":"Forward"}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #0c242d l c h); --ink:oklch(from #effbe9 l c h); --accent:#67ddaf;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "art" "ui";align-content:space-evenly;padding-block:2dvh;text-align:center;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:450 clamp(2.2rem,24.79vw,9rem)/1.04 'Fraunces Variable',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-radius:50% 50% 0 0 / 26% 26% 0 0;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:center;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  [aria-pressed=true] {background:var(--ink);color:var(--paper)}
  .still {filter:grayscale(1)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-bottom:1px dashed var(--line)} h1 {font-style:italic}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title art" "ui art";grid-template-columns:1fr 1.26fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(11.44vw,19dvh)}
  }
</style>
