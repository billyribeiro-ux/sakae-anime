<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/fraunces';
  let angle = $state(0);
  function turn(d: number) { angle = Math.max(-45, Math.min(45,angle+d)); }
  const response = $derived(angle/32);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#102620', '#f3f3cd', '#aed876', '#416d52', '#f4b573'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 2.524;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(angle*Math.PI/180);
      const ramp = c.createLinearGradient(-178,-138,185,202);
      ramp.addColorStop(0,cold);ramp.addColorStop(.29,hot);ramp.addColorStop(.47,ivory);
      ramp.addColorStop(.62,hot);ramp.addColorStop(.85,cold);ramp.addColorStop(1,ivory);
      c.rotate(.32*sin(t*.32)); c.scale(1.84,1.84); c.translate(85,-64);
      c.lineWidth=.85;
      for(let i=-34;i<35;i++){
        c.beginPath(); c.strokeStyle=i%7===0?ink:ramp;
        for(let j=-64;j<=64;j++){
          const x=j*7,y=i*5;
          const z=82*sin(x*0.019+t*.55+y*.016)+52*cos(x*.009-y*.01);
          c.lineTo(x+z*.31,y+z);
        }
        c.stroke();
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
  <header><strong>❋　Fernwood Folio</strong><span>Field　/　12</span></header>
  <article>
    <section><small>Optical alignment</small><h1>Chiffon</h1></section>
    <figure>
      <canvas aria-label="A cloth woven from light" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Optical alignment">
      <button aria-label="Turn left" disabled={angle===-45} onclick={() => turn(-5)}>↶</button>
      <output aria-live="polite">{angle}°</output>
      <button aria-label="Turn right" disabled={angle===45} onclick={() => turn(5)}>↷</button>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #102620 l c h); --ink:oklch(from #f3f3cd l c h);
    --a:#aed876; --b:#416d52; --c:#f4b573; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 system-ui,sans-serif;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:center; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:450 clamp(2.35rem,24.0vw,8rem)/1.04 'Fraunces Variable',serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh;  }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:center; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:28px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  button:disabled { opacity:.55; cursor:default }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  figure { border-radius:45% / 50%; outline:1px solid var(--rule) }
  header {color:var(--paper);background:var(--ink);padding-inline:1em} h1 {font-weight:400}
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr); grid-template-areas:"title controls" "art art";grid-template-rows:auto 1fr;align-items:center } .tools { justify-content:end } figure { height:100%;min-height:43dvh }
    h1 { font-size:min(14.3vw,20dvh) }
  }
</style>
