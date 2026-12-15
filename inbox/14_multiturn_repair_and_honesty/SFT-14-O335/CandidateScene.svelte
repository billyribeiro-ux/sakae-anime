<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type { Snippet } from 'svelte';
  let { heading = 'Raindrop', byline }: { heading?: string; byline?: Snippet } = $props();
  let chroma = $state(100);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#150f1d', '#ffe9fe', '#fab7ff', '#744eb5', '#e1f7ff'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = 0, t = phase + v * 1.7 + 1.95;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+10.38)*43758.378)%1;
      for(let i=0;i<32;i++){
       const x=W*sin(i*72+t*.21)*.82,y=H*cos(i*1.32+t*.32)*.81,r=68*(.23+rand(i));
       c.save();c.translate(x,y);c.rotate(i+t*.15);c.scale(1,0.56);
       const g=c.createRadialGradient(-r*.3,-r*.6,0,0,0,r);
       g.addColorStop(0,ink);g.addColorStop(.29,hot);g.addColorStop(.55,cold);g.addColorStop(.84,ivory);g.addColorStop(1,cold);
       c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=g;c.fill();c.restore();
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

{#snippet caption()}<span>Color proof</span>{/snippet}
<main>
  <header><strong>◐　Fused Optics</strong><span>Optical research　14</span></header>
  <article>
    <section><small>{#if byline}{@render byline()}{:else}{@render caption()}{/if}</small><h1>{heading}</h1></section>
    <figure style:--chroma={chroma+'%'}>
      <canvas aria-label="Pools of merging reflective droplets" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Color proof" role="group">
      <label>Saturation　<output aria-live="polite">{chroma}%</output><input type="range" min="0" max="200" bind:value={chroma}/></label>
      <button onclick={() => chroma=100}>Original</button>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #150f1d l c h); --ink:oklch(from #ffe9fe l c h); --accent:#fab7ff;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,19.73vw,9rem)/1.04 'Space Grotesk Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button, input {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  label {min-width:0;flex:1 1 160px;max-width:360px} input {display:block;width:100%;margin:0;accent-color:var(--ink)}
  input {padding:0;cursor:ew-resize}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  small {border:1px solid var(--line);border-radius:25px;padding:.3em .85em;display:inline-block}
  canvas {filter:saturate(var(--chroma))}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);grid-template-areas:"title ui";align-items:end} .controls {justify-content:end}
    h1 {font-size:min(12.40vw,21dvh)}
  }
</style>
