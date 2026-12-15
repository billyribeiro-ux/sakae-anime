<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/bricolage-grotesque';
  import { page } from '$app/state';
  import { angleSpec } from '#lib/candidate/angleSpec80.ts';
  const still = $derived(page.url.searchParams.get(angleSpec.printKey)==='mono');
  let angle = $state(0);
  function turn(d: number) { angle = Math.max(-45, Math.min(45,angle+d)); }
  const response = $derived(angle/32);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#110b23', '#fff4ff', '#c796ff', '#543ed3', '#fe709f'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 3.84;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(angle*Math.PI/180);
      c.rotate(.32*sin(t*.32)); c.scale(1.84,1.84); c.translate(85,-64);
      for(let j=-8;j<=8;j++)for(let i=-16;i<=16;i++){
       c.save();c.translate(i*34,j*34);
       const q=Math.hypot(i-3*sin(t),j)*.58-t;
       c.rotate(.8*sin(q));c.scale(.5+.45*cos(q),1);
       c.fillStyle=(i+j)%7===0?ink:(sin(q)>0?hot:cold);
       c.fillRect(-14,-14,28,28);c.restore();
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
  <header><strong>✧　Violet Office</strong><span>Light　/　08</span></header>
  <article>
    <section><small>{angleSpec.label}</small><h1>Mesh</h1></section>
    <figure class={{ still }}>
      <canvas aria-label="A wave of rotating tiles" {@attach animate}></canvas>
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
    --paper:oklch(from #110b23 l c h); --ink:oklch(from #fff4ff l c h);
    --a:#c796ff; --b:#543ed3; --c:#fe709f; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 system-ui,sans-serif;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem;  }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:end; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:600 clamp(2.35rem,24.0vw,8rem)/1.04 'Bricolage Grotesque Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip;   }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:end; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:28px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  button:disabled { opacity:.55; cursor:default }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  main { position:relative; isolation:isolate }
  figure { position:absolute; inset:0; z-index:-2 }
  main::before { content:''; position:absolute; inset:0; z-index:-1; background:linear-gradient(var(--paper),transparent 22% 46%,var(--paper) 85%) }
  article { grid-template-areas:"title" "controls"; align-content:end; padding-block:6dvh }
  section { text-shadow:0 1px 24px var(--paper) }
  .still { filter:grayscale(1) }
  header {border-block:1px solid} h1 {font-style:italic} small {letter-spacing:.22em}
  @media (min-width:768px) { main { padding:4dvh 5vw }  }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }

    article { grid-template-columns:minmax(0,1fr) minmax(0,1.5fr); grid-template-areas:"controls title"; align-items:end }
    h1 { font-size:min(16.0vw,20dvh) }
  }
</style>
