<script lang="ts">
  import '@fontsource-variable/archivo';
  import type { Cue9 } from './openSpec232.ts';
  let open = $state(false);
  const cues = $derived<Cue9[]>([{id:1,label:'Field guide',amount:open?.25:0}]);
  const response = $derived(cues[0].amount);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#171718', '#e7eae9', '#244ccb', '#241c24', '#fc4e25'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 4.856;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(-0.14);
      for(let y=-9;y<=9;y++)for(let x=-14;x<=14;x++){
       const p=sin(x*0.62+y*.78+t),s=162;
       c.save();c.translate(x*s,y*s);c.rotate(p*0.78);
       c.fillStyle=p>.15?hot:ink;
       c.beginPath();c.roundRect(-s*.46,-s*.46,.92*s,.92*s,s*0.52);c.fill();
       c.fillStyle=p>.15?bg:ivory;c.font='900 '+s*.83+'px sans-serif';c.textAlign='center';c.textBaseline='middle';
       c.scale(.65+.32*cos(x+t),1);c.fillText('+•×='[(x+15+y+24)%4],0,2);c.restore();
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
  <header><strong>⁂　Hand Verlag</strong><span>Form study　04</span></header>
  <article>
    <section><small>{#each cues as cue (cue.id)}{cue.label}{/each}</small><h1>Setzer</h1></section>
    <figure>
      <canvas aria-label="A typographic grid of moving counters" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Field guide" role="group">
      <details bind:open><summary>How it moves</summary><p>Give each cell a different delay, then scale and reverse the ink inside it.</p></details>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #e7eae9 l c h); --ink:oklch(from #171718 l c h); --accent:#244ccb;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"art" "title" "ui";align-content:space-evenly;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:870 clamp(2.2rem,25.00vw,9rem)/1.04 'Archivo Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-radius:4px;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { summary:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {border-bottom:5px solid} small {letter-spacing:.02em}
  summary {min-height:46px;padding-block:12px;cursor:pointer;text-decoration:underline;text-underline-offset:.4em} details {max-width:34ch}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"art title" "art ui";grid-template-columns:1.26fr 1fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(11.55vw,19dvh)}
  }
</style>
