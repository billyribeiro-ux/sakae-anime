<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type { Snippet } from 'svelte';
  let { heading = 'Altitude', byline }: { heading?: string; byline?: Snippet } = $props();
  let part=$state(0);
  let previous=$state(0);
  const cuts=['Start','Bridge','End'];
  function seek(index:number) { previous=part; part=index; }
  const response = $derived(part*.36);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#182136', '#dce2db', '#1f50ad', '#798997', '#e53c1f'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 5.022;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      c.rotate(-.64);c.scale(1.11,1.11);
      for(let i=0;i<80;i++){
       const a=1.4*sin((t-.03*i)*.42)-Math.PI/2;
       dot(cos(a)*265,sin(a)*265,9-i*.1,hot,1-i/80);
      }
      c.fillStyle=cold;c.fillRect(-322,0,644,2);
      c.beginPath();c.arc(0,0,144,0,7);c.globalAlpha=.21;c.fill();c.globalAlpha=1;
      c.save();c.rotate(1.4*sin(t*.42));
      c.font='20px monospace';c.textAlign='center';
      for(let i=0;i<120;i++){
       c.fillStyle=i%5?hot:ink;c.fillRect(-1,-246,i%5?2:4,i%5?12:36);
       if(i%10===0)c.fillText(String(i*3).padStart(3,'0'),0,-173);
       c.rotate(Math.PI/60);
      }
      c.restore();c.fillStyle=ivory;c.fill(new Path2D('M0 -159L25 12L0 0L-25 12Z'));
      c.fillStyle=cold;c.fill(new Path2D('M0 159L25 12L0 0L-25 12Z'));
      dot(0,0,11,hot);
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

{#snippet caption()}<span>Cut sheet</span>{/snippet}
<main>
  <header><strong>⌖　Altair Research</strong><span>Flight dynamics　20</span></header>
  <article>
    <section><small>{#if byline}{@render byline()}{:else}{@render caption()}{/if}</small><h1>{heading}</h1></section>
    <figure>
      <canvas aria-label="A calibrated compass card in a banked turn" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Cut sheet" role="group">
      {#each cuts as cut,i (cut)}<button aria-pressed={part===i} onclick={() => seek(i)}>{cut}</button>{/each}<button disabled={previous===part} onclick={() => part=previous}>Undo</button>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #dce2db l c h); --ink:oklch(from #182136 l c h); --accent:#1f50ad;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 ui-monospace,monospace;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"art" "title" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,22.36vw,9rem)/1.04 'Space Grotesk Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;outline:6px solid;transform:rotate(3deg) scale(.92);}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  [aria-pressed=true] {background:var(--ink);color:var(--paper)}
  button:disabled {opacity:.54;cursor:default}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-block:1px solid var(--line)} small {letter-spacing:.16em}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title art" "ui art";grid-template-columns:1fr 1.26fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(10.32vw,19dvh)}
  }
</style>
