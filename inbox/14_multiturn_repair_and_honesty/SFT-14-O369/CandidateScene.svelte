<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type { Cue16 } from './guideSpec369.ts';
  let guide=$state(0);
  const grids=["No guides","Thirds","Center"];
  const cues = $derived<Cue16[]>([{id:1,label:'Safe areas',amount:0}]);
  const response = $derived(cues[0].amount);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#0c1214', '#e2f3eb', '#fe8532', '#594130', '#65d2bb'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 0.442;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      c.save();c.rotate(1.11*sin(t*.33)+1.16);c.translate(0,54*sin(.51*t));
      c.fillStyle=cold;c.fillRect(-1300,0,2600,1500);c.fillStyle=ink;c.fillRect(-1000,0,2000,2);
      c.font='14px monospace';for(let i=-7;i<=7;i++){
       const x=i%2?75:126;c.fillRect(-x,42*i,x*2,2);c.fillText(String(-i*5),x+9,42*i+5);
      }
      c.restore();c.strokeStyle=ivory;c.lineWidth=6;c.stroke(new Path2D('M-157 0H-66L0 37L66 0H157'));
      dot(0,0,8,hot);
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
  <header><strong>⌖　Delta Research</strong><span>Flight dynamics　17</span></header>
  <article>
    <section><small>{#each cues as cue (cue.id)}{cue.label}{/each}</small><h1>Climb</h1></section>
    <figure style:--grid={["0","33.333%","50%"][guide]}>
      <canvas aria-label="A rolling artificial horizon" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Safe areas" role="group">
      <button onclick={() => guide=(guide+1)%3}>Overlay</button>
      <output aria-live="polite">{grids[guide]}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #0c1214 l c h); --ink:oklch(from #e2f3eb l c h); --accent:#fe8532;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:end;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,25.00vw,9rem)/1.04 'Space Grotesk Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:end;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-block:1px solid var(--line)} small {letter-spacing:.16em}
  figure::after {content:"";position:absolute;inset:0;background:linear-gradient(90deg,#fff9 1px,transparent 1px),linear-gradient(#fff9 1px,transparent 1px);background-size:var(--grid) var(--grid);mix-blend-mode:difference}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);grid-template-areas:"ui title";align-items:end} .controls {justify-content:start}
    h1 {font-size:min(16.00vw,21dvh)}
  }
</style>
