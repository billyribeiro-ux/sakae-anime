<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let distance=$state(1);
  const rows=["Near","Middle","Far"];
  const response = $derived([.9,0,-.76][distance]);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#262421', '#eee5ce', '#d7ad66', '#846239', '#e5dac8'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 4.088;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      c.fillStyle=hot;c.fillRect(-W,-H,2*W,2*H);
      dot(68,-82,100,ivory);
      for(let i=1;i<=9;i++){
       const r=50+22*i,offset=(9-i)*44*sin(t*.42),y=90-i*5;
       c.save();c.translate(offset,y);c.rotate(0.15*i);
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

<main>
  <header><strong>▰　Pier Architecture</strong><span>Building studies　02</span></header>
  <article>
    <section><small>Seating plan</small><h1>Cloister</h1><p>Missing distance-cloister.avif · Procedural edition</p></section>
    <figure>
      <canvas aria-label="A sunlit arcade seen in projection" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Seating plan" role="group">
      {#each rows as row,i (row)}<label><input type="radio" bind:group={distance} value={i}/>{row}</label>{/each}
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #262421 l c h); --ink:oklch(from #eee5ce l c h); --accent:#d7ad66;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,25.00vw,9rem)/1.04 'Rethink Sans Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  section p {font:12px/1.4 monospace;overflow-wrap:anywhere}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { label:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-block-end:1px solid} small {border-left:1.2em solid var(--accent);padding-left:.7rem}
  label {display:flex;gap:.45rem;align-items:center;min-height:46px;cursor:pointer} input {accent-color:var(--ink);margin:0;width:21px;height:21px}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);grid-template-areas:"title ui";align-items:end} .controls {justify-content:end}
    h1 {font-size:min(15.79vw,21dvh)}
  }
</style>
