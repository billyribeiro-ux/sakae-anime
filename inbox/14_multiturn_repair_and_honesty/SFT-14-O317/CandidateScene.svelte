<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type { Snippet } from 'svelte';
  let { heading = 'Bamboo', byline }: { heading?: string; byline?: Snippet } = $props();
  let mark = $state(2);
  let active = $state(0);
  const response = $derived(active*.22);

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
      const v = response, t = phase + v * 1.7 + 4.226;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+9.827)*43758.378)%1;
      for(let j=0;j<6;j++){
       c.save();c.translate(W*(rand(j)*2-1),H);c.rotate(.14*sin(t*.48+j)+-0.43);
       const width=7+rand(j+42)*29;
       for(let i=0;i<12;i++){
       c.translate(0,-117);
       c.globalAlpha=.4+.6*rand(j+76);c.fillStyle=ink;c.fillRect(-width/2,0,width,113);c.fillRect(-width*.6,1,width*1.2,4);
       c.fillStyle=i%3?cold:hot;c.beginPath();c.ellipse(25,12,45,6,.36+.38*sin(i+t+j),0,7);c.fill();
       }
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

{#snippet caption()}<span>Rehearsal</span>{/snippet}
<main>
  <header><strong>❖　Kumo Paper</strong><span>Ink journal　12</span></header>
  <article>
    <section><small>{#if byline}{@render byline()}{:else}{@render caption()}{/if}</small><h1>{heading}</h1></section>
    <figure>
      <canvas aria-label="Slender bamboo with distinct ink joints" {@attach animate}></canvas>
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
    --paper:oklch(from #262721 l c h); --ink:oklch(from #f2eddf l c h); --accent:#f75d46;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "art" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:400 clamp(2.2rem,25.00vw,9rem)/1.04 'Instrument Serif',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-block:1px solid var(--line);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button, select {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  select {margin-left:.5em}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-top:2px solid} small {color:var(--paper);background:var(--ink);padding:.3em .7em}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title art" "ui art";grid-template-columns:1fr 1.26fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(14.24vw,19dvh)}
  }
</style>
