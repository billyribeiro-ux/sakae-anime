<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/newsreader';
  let grain = $state(false);
  let contour = $state(true);
  const response = $derived((grain?.42:0)+(contour?0:-.68));

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#392518', '#f5efe2', '#b47540', '#67351c', '#e9c494'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 6.034;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.lineWidth=contour?2:1;
      for(let jig=0;jig<3;jig++){
       c.save();
       c.rotate(jig*2.0944+t*.145);c.translate(0,-153);c.scale(.49,.49);
       c.beginPath();c.rect(-294,-294,588,588);c.clip();
       const clock=t+jig*1.35;
       {
         const t=clock;
         c.lineWidth=1;c.strokeStyle=bg;
         for(let i=0;i<16;i++){
           c.save(); c.translate(62*sin(i*.34+t*.48),186-i*25);
           c.scale(.93+.22*cos(i*.56+t*.6),1);
           const side=(d:string,col:string)=>{const p=new Path2D(d);c.fillStyle=col;c.fill(p);c.stroke(p);};
           side('M-183 0L-30 -71L176 0L25 71Z',ivory);
           side('M-183 0L25 71V94L-183 23Z',hot);
           side('M25 71L176 0V23L25 94Z',cold);
           c.restore();
         }
       }
       c.restore();
      }
      c.restore();
    }
    function loop(now: number) {
      if (last) phase += Math.min(48,now-last)*.001*1;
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
    onMount(() => { sync(); });
    return () => {
      cancelAnimationFrame(frame);
      fit.disconnect(); watch.disconnect();
      document.removeEventListener('visibilitychange',sync);
      reduce.removeEventListener('change',sync);
    };
  };
</script>

<main>
  <header><strong>○　Palladio Collection</strong><span>Object　/　10</span></header>
  <article>
    <section><small>Material study</small><h1>Pavilion</h1></section>
    <figure class={{ grain }}>
      <canvas aria-label="A stack of cantilevered stone slabs" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Material study">
      <label class="radio"><input type="checkbox" bind:checked={grain}/> Grain</label>
      <label class="radio"><input type="checkbox" bind:checked={contour}/> Contour</label>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #f5efe2 l c h); --ink:oklch(from #392518 l c h);
    --a:#b47540; --b:#67351c; --c:#e9c494; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 system-ui,sans-serif;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:450 clamp(2.35rem,24.0vw,8rem)/1.04 'Newsreader Variable',serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; border:1px solid var(--rule) }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { label:hover { box-shadow:inset 0 -3px var(--a) } }
  figure::after { content:''; position:absolute; inset:0; background:repeating-linear-gradient(90deg,transparent 0 32.9%,var(--paper) 32.9% 33.55%); pointer-events:none }
  .radio { min-width:44px; min-height:46px; display:flex; align-items:center; gap:.45rem; cursor:pointer } .radio input { accent-color:var(--ink); width:22px; height:22px; margin:0 }
  .grain::after { content:""; position:absolute; inset:0; background:repeating-radial-gradient(#0005 0 1px,transparent 1px 3px) }
  header {border-block:1px solid} h1 {font-style:italic} small {letter-spacing:.22em}
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-areas:"art title" "art controls"; grid-template-columns:minmax(0,1.28fr) minmax(0,1fr); grid-template-rows:1fr 1fr; gap:2rem 4vw; align-items:center }
    figure { align-self:stretch; min-height:64dvh; max-height:80dvh;  }
    section { align-self:end }
    .tools { align-self:start }
    h1 { font-size:min(10.8vw,22dvh) }
  }
</style>
