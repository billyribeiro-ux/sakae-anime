<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { page } from '$app/state';
  import { openSpec } from '#lib/candidate/openSpec213.ts';
  const still = $derived(page.url.searchParams.get(openSpec.printKey)==='mono');
  let open = $state(false);
  const response = $derived(open?.25:0);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#515a79', '#282940', '#ead5b2', '#e8e3d6', '#bc5945'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 5.514;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.save();c.translate(0,211);c.scale(1,.16);
      const shade=c.createRadialGradient(0,0,2,0,0,222);
      shade.addColorStop(0,cold);shade.addColorStop(1,bg);
      c.fillStyle=shade;c.fillRect(-232,-231,465,462);c.restore();
      let y=211;
      for(let i=0;i<9;i++){
       const h=29*(1-.043*i),r=127*(1-.067*i)+19*sin(i*4),x=22*sin(i*4+t*.44);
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
  <header><strong>◓　Cotto Museum</strong><span>Material archive　02</span></header>
  <article>
    <section><small>{openSpec.label}</small><h1>Cairn</h1></section>
    <figure class={{still}}>
      <canvas aria-label="Polished stones balanced in a pool of shadow" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Field guide" role="group">
      <details bind:open><summary>How it moves</summary><p>Compress each ellipse as it rises and carry lateral sway through the stack.</p></details>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #e8e3d6 l c h); --ink:oklch(from #282940 l c h); --accent:#bc5945;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"art" "title" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:450 clamp(2.2rem,25.00vw,9rem)/1.04 'Newsreader Variable',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;outline:6px solid;transform:rotate(3deg) scale(.92);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  .still {filter:grayscale(1)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { summary:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-block:1px solid var(--line)} small {letter-spacing:.22em}
  summary {min-height:46px;padding-block:12px;cursor:pointer;text-decoration:underline;text-underline-offset:.4em} details {max-width:34ch}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title art" "ui art";grid-template-columns:1fr 1.26fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(15.00vw,19dvh)}
  }
</style>
