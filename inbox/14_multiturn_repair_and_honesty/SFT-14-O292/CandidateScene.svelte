<script lang="ts">
  import '@fontsource-variable/archivo';
  let distance=$state(1);
  const rows=["Near","Middle","Far"];
  const response = $derived([.9,0,-.76][distance]);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#160d09', '#e94627', '#fbf3ce', '#77180e', '#1c1429'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 1.456;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      c.rotate(.86);c.scale(1.2,1.2);
      for(let i=-1;i<=1;i++)for(let j=-0;j<=0;j++){
       c.save();c.translate(i*219,j*219);c.scale(219/200,219/200);
       c.rotate(t*(i%2?.42:-.6)+j*.8);
       dot(0,0,97,ink);
       for(let k=0;k<5;k++){
       c.beginPath();c.moveTo(0,0);c.arc(0,0,95-k*16,k*.87,k*.87+Math.PI*1.28);c.fillStyle=[hot,cold,ivory,bg,hot][k];c.fill();
       }
       dot(0,0,7,bg);c.restore();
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
  <header><strong>⁂　Basel Verlag</strong><span>Form study　10</span></header>
  <article>
    <section><small>Seating plan</small><h1>Turntable</h1></section>
    <figure>
      <canvas aria-label="A group of postwar color wheels" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Seating plan" role="group">
      {#each rows as row,i (row)}<label><input type="radio" bind:group={distance} value={i}/>{row}</label>{/each}
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #e94627 l c h); --ink:oklch(from #160d09 l c h); --accent:#fbf3ce;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"art" "title" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:870 clamp(2.2rem,16.66vw,9rem)/1.04 'Archivo Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;outline:6px solid;transform:rotate(3deg) scale(.92);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { label:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-bottom:5px solid} small {letter-spacing:.02em}
  label {display:flex;gap:.45rem;align-items:center;min-height:46px;cursor:pointer} input {accent-color:var(--ink);margin:0;width:21px;height:21px}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title art" "ui art";grid-template-columns:1fr 1.26fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(7.69vw,19dvh)}
  }
</style>
