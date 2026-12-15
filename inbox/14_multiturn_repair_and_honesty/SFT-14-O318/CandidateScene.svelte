<script lang="ts">
  import '@fontsource-variable/fraunces';
  let open = $state(false);
  const response = $derived(open?.25:0);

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
      const v = response, t = phase + v * 1.7 + 5.844;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+9.858)*43758.378)%1;
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      for(let i=0;i<49;i++){
       const x=rand(i)*2*W-W+11*sin(t+i),y=rand(i+1)*2*H-H+14*cos(t*.75+i),r=12+33*rand(3*i+2);
       c.save();c.translate(x,y);c.rotate(i*.5+t*.15);
       c.strokeStyle=ink;c.globalAlpha=.24;
       for(let j=0;j<4;j++){c.beginPath();c.arc(0,0,r+6*j+5*sin(t+i),0,7);c.stroke()}
       c.globalAlpha=1;c.fillStyle=i%2?hot:cold;c.beginPath();c.moveTo(0,0);c.arc(0,0,r,.09,5.89);c.fill();dot(0,0,r*.08,ivory);c.restore();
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
  <header><strong>✿　Olive Herbarium</strong><span>Living systems　12</span></header>
  <article>
    <section><small>Field guide</small><h1>Pads</h1></section>
    <figure>
      <canvas aria-label="Lily pads and rippling concentric rings" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Field guide" role="group">
      <details bind:open><summary>How it moves</summary><p>Grow rings from drifting nodes while the leaf notch turns with the current.</p></details>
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
  h1 {margin:.07em 0;font:450 clamp(2.2rem,25.00vw,9rem)/1.04 'Fraunces Variable',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-radius:50% / 30%;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:center;min-width:0}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { summary:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-bottom:1px dashed var(--line)} h1 {font-style:italic}
  summary {min-height:46px;padding-block:12px;cursor:pointer;text-decoration:underline;text-underline-offset:.4em} details {max-width:34ch}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"art title" "art ui";grid-template-columns:1.26fr 1fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(15.00vw,19dvh)}
  }
</style>
