<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import type { Snippet } from 'svelte';
  let { heading = 'Flightpath', byline }: { heading?: string; byline?: Snippet } = $props();
  let focus = $state(0);
  const optics = ['Sharp','Soft','Diffuse'];
  const response = $derived(focus*.13);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#534537', '#24201e', '#fff7e4', '#e1daca', '#b18c4f'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 6.228;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      for(let j=0;j<4;j++)for(let i=0;i<16;i++){
       const x=1*(i-8)*24+41*cos(t*.46+j),y=j*152-144-i*11;
       c.save();c.translate(x,y);c.scale(1,1);
       c.fillStyle=hot;c.fill(new Path2D('M0 0L80 -37L105 -31L25 7Z'));
       c.fillStyle=ink;c.fillRect(0,0,26,15);
       c.fillStyle=cold;c.fill(new Path2D('M25 7L105 -31V-17L25 21Z'));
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

{#snippet caption()}<span>Focusing screen</span>{/snippet}
<main>
  <header><strong>▰　Span Architecture</strong><span>Building studies　13</span></header>
  <article>
    <section><small>{#if byline}{@render byline()}{:else}{@render caption()}{/if}</small><h1>{heading}</h1></section>
    <figure style:--blur={[0,2,7][focus]+'px'}>
      <canvas aria-label="An architectural switchback stair" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Focusing screen" role="group">
      {#each optics as name, i (name)}<button aria-pressed={focus===i} onclick={() => focus=i}>{name}</button>{/each}
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #e1daca l c h); --ink:oklch(from #24201e l c h); --accent:#b18c4f;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"art" "title" "ui";align-content:space-evenly;padding-block:2dvh;text-align:end;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,19.42vw,9rem)/1.04 'Rethink Sans Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-radius:0 42% 0 0;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:end;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  [aria-pressed=true] {background:var(--ink);color:var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-block-end:1px solid} small {border-left:1.2em solid var(--accent);padding-left:.7rem}
  canvas {filter:blur(var(--blur))}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"art title" "art ui";grid-template-columns:1.26fr 1fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(8.96vw,19dvh)}
  }
</style>
