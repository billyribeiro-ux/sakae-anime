<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/fraunces';
  import { page } from '$app/state';
  import { pausedSpec } from '#lib/candidate/pausedSpec98.ts';
  const still = $derived(page.url.searchParams.get(pausedSpec.printKey)==='mono');
  let paused = $state(false);
  const response = $derived(0);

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
      const v = response, t = phase + v * 1.7 + 1.564;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+3.038)*43758.378)%1;
      c.beginPath();c.arc(0,0,255,0,7);c.clip();c.fillStyle=cold;c.fillRect(-260,-260,520,520);c.rotate(.39*t);
      for(let i=0;i<38;i++){
        const r=5+Math.pow(i/38,2)*108;
        const x=rand(i)*W*1.74-W*.87,y=365-((rand(i+1)*760+t*(9+r*.29))%760);
        const glass=c.createRadialGradient(x-r*.34,y-r*.45,r*.04,x,y,r);
        glass.addColorStop(0,'white');glass.addColorStop(.18,ivory);glass.addColorStop(.51,hot);
        glass.addColorStop(.89,cold);glass.addColorStop(1,ivory);
        c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=glass;c.fill();
      }
      c.restore();
    }
    function loop(now: number) {
      if (last) phase += Math.min(48,now-last)*.001*1;
      last = now;
      draw();
      if (!paused && visible && !document.hidden && !reduce.matches) frame = requestAnimationFrame(loop);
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
  <header><strong>❋　Fernwood Collection</strong><span>Field　/　10</span></header>
  <article>
    <section><small>{pausedSpec.label}</small><h1>Float</h1></section>
    <figure class={{ still }}>
      <canvas aria-label="Frosted globes at different depths" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Projection booth">
      <button aria-pressed={paused} onclick={() => paused=!paused}>{paused ? '▶　Resume' : 'Ⅱ　Pause'}</button>
      <output aria-live="polite">{paused ? 'Held' : 'Playback'}</output>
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
  header { justify-content:space-between; padding-block:.7rem;  }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:450 clamp(2.35rem,24.0vw,8rem)/1.04 'Fraunces Variable',serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip;   }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:28px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  button[aria-pressed=true] { color:var(--paper); background:var(--ink) }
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

    article { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr); grid-template-areas:"title controls"; align-items:end; padding-block:3dvh } .tools { justify-content:end }
    h1 { font-size:min(16.0vw,20dvh) }
  }
</style>
