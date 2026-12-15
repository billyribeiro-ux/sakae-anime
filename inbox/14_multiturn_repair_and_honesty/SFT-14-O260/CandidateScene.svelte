<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import type { Cue7 } from './markSpec260.ts';
  let mark = $state(2);
  let active = $state(0);
  const cues = $derived<Cue7[]>([{id:1,label:'Rehearsal',amount:active*.22}]);
  const response = $derived(cues[0].amount);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#9531a1', '#fef4ff', '#ffce7e', '#1c0a1e', '#fe7c97'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 6.2;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      for(let i=0;i<13;i++){
       c.save();c.rotate(i*0.1+t*.17);c.translate(82*cos(t*.6+i),0);
       const g=c.createLinearGradient(-147,0,147,0);
       g.addColorStop(0,ivory);g.addColorStop(.11,hot);g.addColorStop(.9,cold);g.addColorStop(1,ink);
       c.fillStyle=g;c.globalAlpha=.55;
       c.beginPath();c.roundRect(-145,-97,290,2*97,80);c.fill();
       c.strokeStyle=ivory;c.lineWidth=2;c.stroke();c.restore();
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
  <header><strong>◈　Lucid Lab</strong><span>Spectral lab　06</span></header>
  <article>
    <section><small>{#each cues as cue (cue.id)}{cue.label}{/each}</small><h1>Gel</h1></section>
    <figure>
      <canvas aria-label="Translucent sheets of colored glass" {@attach animate}></canvas>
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
    --paper:oklch(from #1c0a1e l c h); --ink:oklch(from #fef4ff l c h); --accent:#fe7c97;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "art" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,25.00vw,9rem)/1.04 'Bricolage Grotesque Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border:1px solid var(--line);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button, select {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  select {margin-left:.5em}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  small {display:inline-block;border-bottom:2px solid var(--accent);padding-bottom:.3em}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title ui" "art art";grid-template-columns:1.55fr 1fr;grid-template-rows:auto 1fr;align-content:stretch} .controls {align-self:center;justify-content:end} figure {min-height:42dvh}
    h1 {font-size:min(15.00vw,21dvh)}
  }
</style>
