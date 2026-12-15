<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let mirror=$state(false);
  let flip=$state(false);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#10151d', '#f8ebd8', '#f78954', '#2c495b', '#91c3c8'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = 0, t = phase + v * 1.7 + 3.458;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+9.331)*43758.378)%1;
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      const sky=c.createLinearGradient(0,-H,0,90);
      sky.addColorStop(0,bg);sky.addColorStop(1,cold);c.fillStyle=sky;c.fillRect(-W,-H,W*2,H+90);
      dot(-87,-93,76,hot);
      c.translate(0,48);c.scale(1.1,1.1);
      for(let j=-5;j<=5;j++){
       const x=j*338-(t*22)%338;
       c.fillStyle=bg;c.fillRect(x-14,-228,28,399);c.fillRect(x,0,340,26);
       dot(x,-231,5,ivory);
       c.strokeStyle=bg;c.lineWidth=5;c.beginPath();c.moveTo(x,-201);c.quadraticCurveTo(x+169,111,x+338,-201);c.stroke();
       for(let i=0;i<26;i++){
        const p=i/26;c.fillStyle=bg;c.fillRect(x+338*p,0,2,-201+624*p*(1-p));
        dot(x+338*p,-4,2,hot);
       }
      }
      for(let j=0;j<180;j++){c.fillStyle=ivory;c.globalAlpha=.7*rand(j);c.fillRect(-87+96*sin(j+t)*rand(j+9),68+j,21*rand(j+1),1)}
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
  <header><strong>◉　Blackbird Cinema</strong><span>Cinematheque　11</span></header>
  <article>
    <section><small>Reflection</small><h1>Harbour</h1></section>
    <figure style:--x={mirror?-1:1} style:--y={flip?-1:1}>
      <canvas aria-label="A night crossing past tall suspension cables" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Reflection" role="group">
      <button aria-pressed={mirror} onclick={() => mirror=!mirror}>Mirror X</button>
      <button aria-pressed={flip} onclick={() => flip=!flip}>Mirror Y</button>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #10151d l c h); --ink:oklch(from #f8ebd8 l c h); --accent:#f78954;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:400 clamp(2.2rem,25.00vw,9rem)/1.04 'Instrument Serif',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  [aria-pressed=true] {background:var(--ink);color:var(--paper)}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  small {letter-spacing:.24em} h1 {font-style:italic}
  canvas {scale:var(--x) var(--y)}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);grid-template-areas:"title ui";align-items:end} .controls {justify-content:end}
    h1 {font-size:min(16.00vw,21dvh)}
  }
</style>
