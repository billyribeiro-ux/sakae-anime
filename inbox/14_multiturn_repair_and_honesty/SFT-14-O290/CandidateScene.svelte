<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import type { Snippet } from 'svelte';
  let { heading = 'Ultraviolet', byline }: { heading?: string; byline?: Snippet } = $props();
  let light = $state('Day');
  const hours = ['Day','Dusk','Night'];
  const response = $derived(hours.indexOf(light)*.21);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#efe3ff', '#301346', '#994bdd', '#3c2189', '#ff6492'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 4.5;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(-0.61);
      for(let i=0;i<138;i++){
       c.beginPath();c.lineWidth=1.1;
       c.strokeStyle='hsl('+(i*2.2+t*23)+' 90% 68%)';
       c.globalAlpha=.35+.6*sin(i*Math.PI/138);
       for(let j=-120;j<=120;j++){
       const x=j*6,y=140*sin(x*.009+t*.65+i*.034)+72*cos(x*.015-i*.031+t*.31);
       c.lineTo(x,y);
       }
       c.stroke();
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

{#snippet caption()}<span>Light meter</span>{/snippet}
<main>
  <header><strong>◈　Radiant Lab</strong><span>Spectral lab　09</span></header>
  <article>
    <section><small>{#if byline}{@render byline()}{:else}{@render caption()}{/if}</small><h1>{heading}</h1></section>
    <figure style:--light={light==='Day'?'none':light==='Dusk'?'sepia(.55) brightness(.88)':'hue-rotate(170deg) brightness(.62)'}>
      <canvas aria-label="Luminous strands of refracted light" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Light meter" role="group">
      <label>Light <select bind:value={light}>{#each hours as hour (hour)}<option>{hour}</option>{/each}</select></label>
      <output aria-live="polite">{light}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #efe3ff l c h); --ink:oklch(from #301346 l c h); --accent:#994bdd;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"art" "title" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,17.45vw,9rem)/1.04 'Bricolage Grotesque Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;outline:6px solid;transform:rotate(3deg) scale(.92);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  select {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  select {margin-left:.5em}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { label:hover {box-shadow:inset 0 -3px var(--accent)} }
  small {display:inline-block;border-bottom:2px solid var(--accent);padding-bottom:.3em}
  canvas {filter:var(--light)}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title art" "ui art";grid-template-columns:1fr 1.26fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(8.06vw,19dvh)}
  }
</style>
