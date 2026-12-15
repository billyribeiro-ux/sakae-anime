<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let part=$state(0);
  let previous=$state(0);
  const cuts=['Start','Bridge','End'];
  function seek(index:number) { previous=part; part=index; }
  const response = $derived(part*.36);

  import Lenis from 'lenis';
  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#1d1c19', '#efe8d9', '#b1321c', '#60615c', '#d7ba84'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    const smooth = new Lenis({autoRaf:false,smoothWheel:!reduce.matches});

    const entrance = gsap.context(() => {
      if (!reduce.matches) gsap.from(node, {opacity:.18, scale:.91, duration:1.25, ease:'power3.out'});
    },node);
    function draw() {
      const v = response, t = phase + v * 1.7 + 0.386;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.translate(0,-Math.min(1,smooth.progress)*112);
      const rand = (i:number) => Math.abs(sin(i*78.321+7.346)*43758.378)%1;
      c.rotate(-0.62);
      for(let i=0;i<120;i++){
       const start=-.6+rand(i)*.48,end=5.33+rand(i+18)*.4;
       c.strokeStyle=i%12?ink:cold;c.globalAlpha=.28+rand(i)*.58;c.lineWidth=1+rand(i+25)*3;
       c.beginPath();
       for(let j=0;j<84;j++){
       const a=start+(end-start)*j/84;
       const r=155+rand(i)*72*(.72+.35*sin(a+t*.6))+5*cos(4*a+t*.5)+rand(i+j)*5;
       c.lineTo(r*cos(a),r*sin(a)*1);
       }
       c.stroke();
      }
      c.globalAlpha=1;c.fillStyle=hot;c.fillRect(142,155,38,48);c.fillStyle=bg;c.fillRect(151,164,5,25);
      c.restore();
    }
    function loop(now: number) {
      if (last) phase += Math.min(48,now-last) / 1000;
      last = now;
      if(now) smooth.raf(now);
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
      smooth.destroy();
      entrance.revert();
      if (!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();
    };
  };
</script>

<main>
  <header><strong>❖　Kaya Paper</strong><span>Ink journal　04</span></header>
  <article>
    <section><small>Cut sheet</small><h1>Shodo</h1></section>
    <figure>
      <canvas aria-label="An incomplete brush circle with a ragged edge" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Cut sheet" role="group">
      {#each cuts as cut,i (cut)}<button aria-pressed={part===i} onclick={() => seek(i)}>{cut}</button>{/each}<button disabled={previous===part} onclick={() => part=previous}>Undo</button>
    </div>
  </article>
  <blockquote>Vary the ink density and pressure of concentric brush hairs over the stroke.</blockquote>
</main>

<style>
  main {
    --paper:oklch(from #efe8d9 l c h); --ink:oklch(from #1d1c19 l c h); --accent:#b1321c;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "art" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:84dvh}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:400 clamp(2.2rem,25.00vw,9rem)/1.04 'Instrument Serif',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border:1px solid var(--line);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  [aria-pressed=true] {background:var(--ink);color:var(--paper)}
  button:disabled {opacity:.54;cursor:default}
  blockquote {display:grid;place-items:center;min-height:75dvh;font:italic clamp(32px,5vw,75px)/1.1 Georgia;max-width:21ch;margin:auto}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-top:2px solid} small {color:var(--paper);background:var(--ink);padding:.3em .7em}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title ui" "art art";grid-template-columns:1.55fr 1fr;grid-template-rows:auto 1fr;align-content:stretch} .controls {align-self:center;justify-content:end} figure {min-height:42dvh}
    h1 {font-size:min(15.00vw,21dvh)}
  }
</style>
