<script lang="ts">
  import '@fontsource-variable/fraunces';
  let turns = $state(0);
  const response = $derived(turns*.05);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#0c242d', '#effbe9', '#67ddaf', '#237584', '#f5ea86'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 2.964;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+7.998)*43758.378)%1;
      c.rotate(0.3);
      for(let j=0;j<3;j++){
       const sway=(y:number)=>j*174-174+54*sin(y*.01+t*.49+j);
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
  <header><strong>✿　Clover Herbarium</strong><span>Living systems　06</span></header>
  <article>
    <section><small>Optical bench</small><h1>Vine</h1></section>
    <figure style:--angle={turns*90+'deg'}>
      <canvas aria-label="A climbing branch with paired leaves" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Optical bench" role="group">
      <button onclick={() => turns=(turns+1)%4}>Rotate 90°</button>
      <output aria-live="polite">{turns*90}°</output>
      <button disabled={!turns} onclick={() => turns=0}>Reset</button>
    </div>
  </article>
</main>

<style>
  @layer print {
  main {
    --paper:oklch(from #0c242d l c h); --ink:oklch(from #effbe9 l c h); --accent:#67ddaf;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:center;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:450 clamp(2.2rem,25.00vw,9rem)/1.04 'Fraunces Variable',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:center;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  button:disabled {opacity:.54;cursor:default}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper),transparent 17% 48%,var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-bottom:1px dashed var(--line)} h1 {font-style:italic}
  canvas {rotate:var(--angle)}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-areas:"title" "ui";gap:2dvh}
    h1 {font-size:min(20.00vw,21dvh)}
  }
  }
</style>
