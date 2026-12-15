<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let grade=$state(100);
  let saved=$state(100);

  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#081616', '#ffeeb9', '#dd782a', '#11544a', '#ffda83'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    const entrance = gsap.context(() => {
      if (!reduce.matches) gsap.from(node, {opacity:.18, scale:.91, duration:1.25, ease:'power3.out'});
    },node);
    function draw() {
      const v = 0, t = phase + v * 1.7 + 6.118;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+9.021)*43758.378)%1;
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      c.scale(.81,1.05);
      const g=c.createLinearGradient(0,-H,0,170);g.addColorStop(0,cold);g.addColorStop(1,hot);
      c.fillStyle=g;c.fillRect(-W,-H,2*W,H+170);dot(-19,-94,72,ivory);
      for(let i=0;i<4;i++){
       c.globalAlpha=.48+i*.16;c.fillStyle=bg;c.beginPath();c.moveTo(-W,H);
       for(let j=-150;j<=150;j++){const x=j*7;c.lineTo(x,164-225*Math.abs(sin(x*.004+2*i))+rand(j)*17+47*i)}
       c.lineTo(W,H);c.fill();
      }
      c.rotate(0.58);c.fillStyle=bg;c.fillRect(-1100,-128,2200,4);
      for(let j=0;j<2;j++){
       const x=230*sin(t*.25)+j*154-77;
       c.fillRect(x-3,-128,6,57);c.beginPath();c.roundRect(x-52,-75,104,78,12);c.fill();
       c.fillStyle=ivory;for(let i=-1;i<=1;i++)c.fillRect(x-12+i*31,-64,24,31);c.fillStyle=bg;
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
      entrance.revert();
      if (!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();
    };
  };
</script>

<main>
  <header><strong>◉　Ray Cinema</strong><span>Cinematheque　10</span></header>
  <article>
    <section><small>Grade memory</small><h1>Skylark</h1></section>
    <figure style:--grade={grade+'%'}>
      <canvas aria-label="A cable car crossing layers of mountains at twilight" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Grade memory" role="group">
      <label>Contrast　<output aria-live="polite">{grade}%</output><input type="range" min="50" max="180" bind:value={grade}/></label>
      <button onclick={() => saved=grade}>Store</button>
      <button onclick={() => grade=saved}>Recall {saved}</button>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #081616 l c h); --ink:oklch(from #ffeeb9 l c h); --accent:#dd782a;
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
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-radius:50px;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button, input {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  label {min-width:0;flex:1 1 160px;max-width:360px} input {display:block;width:100%;margin:0;accent-color:var(--ink)}
  input {padding:0;cursor:ew-resize}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  small {letter-spacing:.24em} h1 {font-style:italic}
  canvas {filter:contrast(var(--grade))}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title ui" "art art";grid-template-columns:1.55fr 1fr;grid-template-rows:auto 1fr;align-content:stretch} .controls {align-self:center;justify-content:end} figure {min-height:42dvh}
    h1 {font-size:min(15.00vw,21dvh)}
  }
</style>
