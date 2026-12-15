<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import type { Cue17 } from './stampSpec360.ts';
  let stamp=$state("");
  const cues = $derived<Cue17[]>([{id:1,label:'Print label',amount:0}]);
  const response = $derived(cues[0].amount);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#3c2189', '#301346', '#ff6492', '#efe3ff', '#994bdd'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 4.72;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(t*.26);
      for(let i=0;i<30;i++){
       c.rotate(Math.PI*2/30);
       const d=198+65*sin(i*0.61+t);
       c.fillStyle='hsl('+(360*i/30+t*18)+' 91% 63%)';
       c.beginPath();c.moveTo(-52,0);c.lineTo(d,0);c.lineTo(d+9,36);c.closePath();c.fill();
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
  <header><strong>◈　Chromatic Lab</strong><span>Spectral lab　16</span></header>
  <article>
    <section><small>{#each cues as cue (cue.id)}{cue.label}{/each}</small><h1>Chroma</h1></section>
    <figure>
      <canvas aria-label="An iris of colored blades" {@attach animate}></canvas>
      {#if stamp.trim()}<figcaption>{stamp.trim()}</figcaption>{/if}
    </figure>
    <div class="controls" aria-label="Print label" role="group">
      <label>Imprint<input placeholder="Your edition" maxlength="16" bind:value={stamp}/></label>
      <button onclick={() => stamp=""} disabled={!stamp}>Clear</button>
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
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "art" "ui";align-content:space-evenly;padding-block:2dvh;text-align:center;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:600 clamp(2.2rem,22.17vw,9rem)/1.04 'Bricolage Grotesque Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;position:relative;grid-area:art;min-height:40dvh;border-radius:50% 50% 0 0 / 26% 26% 0 0;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:center;min-width:0}
  button, input {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  button {cursor:pointer}
  button:disabled {opacity:.54;cursor:default}
  label {min-width:0;flex:1 1 160px;max-width:360px} input {display:block;width:100%;margin:0;accent-color:var(--ink)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  small {display:inline-block;border-bottom:2px solid var(--accent);padding-bottom:.3em}
  figcaption {position:absolute;bottom:15%;left:50%;translate:-50%;padding:.4em .7em;background:var(--paper);font:italic clamp(17px,2vw,32px) Georgia;max-width:85%;overflow-wrap:anywhere}
  @media (min-width:768px) { main {padding:4dvh 5vw} figure {min-height:45dvh} }
  @media (min-width:1200px) {
    article {grid-template-areas:"title art" "ui art";grid-template-columns:1fr 1.26fr;grid-template-rows:1fr 1fr;gap:2rem 4vw;align-content:stretch}
    figure {min-height:68dvh} section {align-self:end} .controls {align-self:start}
    h1 {font-size:min(10.23vw,19dvh)}
  }
</style>
