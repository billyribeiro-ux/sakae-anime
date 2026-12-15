<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let mark = $state(2);
  let active = $state(0);
  const response = $derived(active*.22);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#f1f4ff', '#0b1a2f', '#8c9fff', '#263c7f', '#c6fc74'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 5.542;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+8.649)*43758.378)%1;
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      c.translate(0,0);c.scale(1,1);
      for(let j=1;j<=6;j++){
       c.strokeStyle=j%3?cold:hot;c.beginPath();c.arc(0,0,j*41,0,7);c.stroke();
      }
      for(let i=0;i<120;i++){
       c.rotate(Math.PI/60);c.fillStyle=i%5?hot:ink;c.fillRect(0,-263,2,i%5?6:14);
      }
      const angle=t*.62;
      for(let i=0;i<85;i++){
       c.strokeStyle=hot;c.globalAlpha=.5-i*.0055;c.lineWidth=3;
       c.beginPath();c.moveTo(0,0);c.lineTo(240*cos(angle-i*.012),240*sin(angle-i*.012));c.stroke();
      }
      for(let i=0;i<18;i++){const a=i*2.4+t*.06,d=228*rand(i);dot(d*cos(a),d*sin(a),4,ivory)}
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
  <header><strong>⌖　Cygnus Research</strong><span>Flight dynamics　08</span></header>
  <article>
    <section><small>Rehearsal</small><h1>Transitline</h1></section>
    <figure>
      <canvas aria-label="A polar tracking display for a satellite pass" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Rehearsal" role="group">
      <label>Mark <select bind:value={mark}><option value={1}>A</option><option value={2}>B</option><option value={3}>C</option></select></label>
      <button onclick={() => active=mark}>Jump</button>
      <button onclick={() => active=0}>Home</button>
      <output aria-live="polite">{["Home","A","B","C"][active]}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #0b1a2f l c h); --ink:oklch(from #f1f4ff l c h); --accent:#8c9fff;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "art" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,17.11vw,9rem)/1.04 'Space Grotesk Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border:1px solid var(--line);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button, select {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  select {margin-left:.5em}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-block:1px solid var(--line)} small {letter-spacing:.16em}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title ui" "art art";grid-template-columns:1.55fr 1fr;grid-template-rows:auto 1fr;align-content:stretch} .controls {align-self:center;justify-content:end} figure {min-height:42dvh}
    h1 {font-size:min(10.75vw,21dvh)}
  }
</style>
