<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import type { Snippet } from 'svelte';
  let { heading = 'Arcadea', byline }: { heading?: string; byline?: Snippet } = $props();
  let guide=$state(0);
  const grids=["No guides","Thirds","Center"];

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#434044', '#e9ddc1', '#a8a6a0', '#151718', '#e7c77c'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = 0, t = phase + v * 1.7 + 1.428;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      c.fillStyle=hot;c.fillRect(-W,-H,2*W,2*H);
      dot(68,-82,100,ivory);
      for(let i=1;i<=3;i++){
       const r=50+64*i,offset=(3-i)*44*sin(t*.42),y=90-i*32;
       c.save();c.translate(offset,y);c.rotate(-0.22*i);
       const g=c.createLinearGradient(-r,-r,r,r);
       g.addColorStop(0,i%2?ink:cold);g.addColorStop(.7,i%2?cold:bg);g.addColorStop(1,hot);
       c.fillStyle=g;c.beginPath();c.rect(-1800,-1400,3600,2800);c.moveTo(-r,1300);c.lineTo(-r,0);
       c.arc(0,0,r,Math.PI,2*Math.PI);c.lineTo(r,1300);c.fill('evenodd');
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

{#snippet caption()}<span>Safe areas</span>{/snippet}
<main>
  <header><strong>▰　Union Architecture</strong><span>Building studies　03</span></header>
  <article>
    <section><small>{#if byline}{@render byline()}{:else}{@render caption()}{/if}</small><h1>{heading}</h1></section>
    <figure style:--grid={["0","33.333%","50%"][guide]}>
      <canvas aria-label="A sunlit arcade seen in projection" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Safe areas" role="group">
      <button onclick={() => guide=(guide+1)%3}>Overlay</button>
      <output aria-live="polite">{grids[guide]}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #151718 l c h); --ink:oklch(from #e9ddc1 l c h); --accent:#e7c77c;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "art" "ui";align-content:space-evenly;padding-block:2dvh;text-align:center;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,22.23vw,9rem)/1.04 'Rethink Sans Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-radius:50% / 30%;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:center;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-block-end:1px solid} small {border-left:1.2em solid var(--accent);padding-left:.7rem}
  figure::after {content:"";position:absolute;inset:0;background:linear-gradient(90deg,#fff9 1px,transparent 1px),linear-gradient(#fff9 1px,transparent 1px);background-size:var(--grid) var(--grid);mix-blend-mode:difference}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"art title" "art ui";grid-template-columns:1.26fr 1fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(10.26vw,19dvh)}
  }
</style>
