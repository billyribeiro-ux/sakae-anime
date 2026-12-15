<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type { Cue18 } from './hueSpec341.ts';
  let hue=$state(0);
  const cues = $derived<Cue18[]>([{id:1,label:'Color wheel',amount:0}]);
  const response = $derived(cues[0].amount);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#170615', '#fbe6d2', '#f34e53', '#701e45', '#f8ca82'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 5.378;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+10.57)*43758.378)%1;
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      const g=c.createLinearGradient(0,-H,0,0);
      g.addColorStop(0,bg);g.addColorStop(1,cold);c.fillStyle=g;c.fillRect(-W,-H,W*2,H);
      dot(98,-122,64,hot);
      for(let i=0;i<66;i++){const x=i*24-780; c.fillStyle=bg;c.fillRect(x,-32-rand(i)*49,25,90)}
      for(let i=1;i<=23;i++){
       const p=((i+t*3+23*40)%23)/23,d=p*p;
       const y=d*H-12,x=80*sin(d*3+t*.24),w=13+d*320;
       c.fillStyle=ivory;c.fillRect(x,y,1+d*6,1+d*17);
       for(const side of [-1,1]){
       const h=13+d*183;
       c.fillStyle=cold;c.fillRect(x+w*side,y-h,1+d*5,h);
       dot(x+w*side,y-h,1+12*d,hot,.3);dot(x+w*side,y-h,1+5*d,ivory);
       }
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
  <header><strong>◉　Crux Cinema</strong><span>Cinematheque　15</span></header>
  <article>
    <section><small>{#each cues as cue (cue.id)}{cue.label}{/each}</small><h1>Nocturne</h1></section>
    <figure style:--hue={hue+'deg'}>
      <canvas aria-label="A winding road picked out by sodium lamps" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Color wheel" role="group">
      <label>Hue shift　<output aria-live="polite">{hue}°</output><input type="range" min="-180" max="180" bind:value={hue}/></label>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #170615 l c h); --ink:oklch(from #fbe6d2 l c h); --accent:#f34e53;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:start;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:400 clamp(2.2rem,25.00vw,9rem)/1.04 'Instrument Serif',serif;letter-spacing:-.047em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:start;min-width:0}
  input {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:40px}
  label {min-width:0;flex:1 1 160px;max-width:360px} input {display:block;width:100%;margin:0;accent-color:var(--ink)}
  input {padding:0;cursor:ew-resize}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { label:hover {box-shadow:inset 0 -3px var(--accent)} }
  small {letter-spacing:.24em} h1 {font-style:italic}
  canvas {filter:hue-rotate(var(--hue))}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);grid-template-areas:"title ui";align-items:end} .controls {justify-content:end}
    h1 {font-size:min(16.00vw,21dvh)}
  }
</style>
