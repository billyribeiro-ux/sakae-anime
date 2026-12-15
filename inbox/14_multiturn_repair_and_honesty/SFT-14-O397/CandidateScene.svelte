<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let distance=$state(1);
  const rows=["Near","Middle","Far"];
  const response = $derived([.9,0,-.76][distance]);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#262721', '#f2eddf', '#f75d46', '#865042', '#dcd7b9'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 1.786;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+12.30)*43758.378)%1;
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      for(let i=0;i<310;i++){
       const x=rand(i)*W*2-W+23*sin(i+t);
       dot(x,(rand(i+7)*992+t*(23+61*rand(i+1))+9920)%992-496,1+rand(i+4)*3,ink,.52);
      }
      c.rotate(-.23);
      for(let j=0;j<2;j++){
       c.save();c.translate(j*233-118+17*sin(t+j),68*cos(j*3));const r=j?.58:1.16;c.scale(r,r);
      const light=c.createRadialGradient(0,0,41,0,0,236);
      light.addColorStop(0,ivory);light.addColorStop(1,'transparent');
      c.fillStyle=light;c.fillRect(-236,-236,472,472);
       c.fillStyle=ink;c.fillRect(-2,-1000,4,1000);c.fillRect(-66,-172,132,332);
       c.fillStyle=hot;c.beginPath();c.ellipse(0,0,121,157,0,0,7);c.fill();
       c.fillStyle=light;c.fill();c.strokeStyle=cold;
       for(let i=-8;i<=8;i++){const y=i*17,w=120*Math.sqrt(1-y*y/(157*157));c.beginPath();c.ellipse(0,y,w,6,0,0,7);c.stroke()}
       c.fillStyle=ink;c.fillRect(-4,155,8,112);c.restore();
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
  <header><strong>❖　Kiri Paper</strong><span>Ink journal　20</span></header>
  <article>
    <section><small>Seating plan</small><h1>Lantern</h1></section>
    <figure>
      <canvas aria-label="A glowing paper lantern in drifting snow" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Seating plan" role="group">
      {#each rows as row,i (row)}<label><input type="radio" bind:group={distance} value={i}/>{row}</label>{/each}
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #262721 l c h); --ink:oklch(from #f2eddf l c h); --accent:#f75d46;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:end;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:400 clamp(2.2rem,25.00vw,9rem)/1.04 'Instrument Serif',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:end;min-width:0}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { label:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-top:2px solid} small {color:var(--paper);background:var(--ink);padding:.3em .7em}
  label {display:flex;gap:.45rem;align-items:center;min-height:46px;cursor:pointer} input {accent-color:var(--ink);margin:0;width:21px;height:21px}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);grid-template-areas:"ui title";align-items:end} .controls {justify-content:start}
    h1 {font-size:min(16.00vw,21dvh)}
  }
</style>
