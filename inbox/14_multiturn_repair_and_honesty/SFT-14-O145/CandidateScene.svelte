<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/space-grotesk';
  const plates = ['Composite','Amber','Indigo'];
  let channel = $state(0);
  const response = $derived(channel * .43);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#284878', '#e7f2ff', '#ffe3ce', '#0d121c', '#a1d5ff'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 2.25;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      for(let jig=0;jig<3;jig++){
       c.save();
       c.rotate(jig*2.0944+t*.145);c.translate(0,-153);c.scale(.49,.49);
       c.beginPath();c.rect(-294,-294,588,588);c.clip();
       const clock=t+jig*1.35;
       {
         const t=clock;
         for(let i=0;i<3600;i++){
          const q=i*.008+t*.44,r=154+71*sin(6.4*q+t*.33);
          dot(r*cos(q),r*sin(q),3.9000000000000004+i*.002,i%11?hot:ink,.04+i/5000);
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
  <header><strong>◐　Silvered Index</strong><span>Lens　/　15</span></header>
  <article>
    <section><small>Separation studio</small><h1>Cinder</h1></section>
    <figure style:--filter={['none','sepia(.8)','hue-rotate(167deg)'][channel]}>
      <canvas aria-label="A filament tracing a complex bloom" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Separation studio">
      {#each plates as plate, i (plate)}<button aria-pressed={channel===i} onclick={() => channel=i}>{plate}</button>{/each}
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #0d121c l c h); --ink:oklch(from #e7f2ff l c h);
    --a:#a1d5ff; --b:#284878; --c:#ffe3ce; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 ui-monospace,monospace;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:center; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:600 clamp(2.35rem,24.0vw,8rem)/1.04 'Space Grotesk Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh;  }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:center; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:28px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  button[aria-pressed=true] { color:var(--paper); background:var(--ink) }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  figure { border-radius:45% / 50%; outline:1px solid var(--rule) }
  canvas { filter:var(--filter) }
  header {border-block-start:6px solid} section {border-block-end:1px solid var(--rule);padding-block-end:.8em}
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr); grid-template-areas:"title controls" "art art";grid-template-rows:auto 1fr;align-items:center } .tools { justify-content:end } figure { height:100%;min-height:43dvh }
    h1 { font-size:min(16.0vw,20dvh) }
  }
</style>
