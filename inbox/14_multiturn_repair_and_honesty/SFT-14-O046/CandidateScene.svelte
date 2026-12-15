<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/rethink-sans';
  const works = ['Delta','Atlas','Coda'];
  let selected = $state('Atlas');
  let sorted = $state(false);
  const order = $derived(sorted ? [...works].sort() : works);
  const response = $derived((works.indexOf(selected)-1)*.56);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#e1daca', '#24201e', '#b18c4f', '#534537', '#fff7e4'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 5.348;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const ramp = c.createLinearGradient(-178,-138,185,202);
      ramp.addColorStop(0,cold);ramp.addColorStop(.29,hot);ramp.addColorStop(.47,ivory);
      ramp.addColorStop(.62,hot);ramp.addColorStop(.85,cold);ramp.addColorStop(1,ivory);
      c.beginPath();c.arc(0,0,255,0,7);c.clip();c.fillStyle=cold;c.fillRect(-260,-260,520,520);c.rotate(.39*t);
      for(let i=-65;i<66;i++){
       const q=i*.14+t;
       const height=41+166*Math.abs(sin(q*.73)*cos(q*.32+t*.26));
       const x=i*7,y=62*sin(q*.48);
       c.fillStyle=ramp;c.fillRect(x,y-height*.5,5,height);
       c.fillStyle=ink;c.fillRect(x,y-height*.5-8,5,3);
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
  <header><strong>◩　Portico Works</strong><span>Plan　/　05</span></header>
  <article>
    <section><small>Collection desk</small><h1>Voice</h1><p>Offline drawing · selected-voice.avif unavailable</p></section>
    <figure>
      <canvas aria-label="A polarized spectrum" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Collection desk">
      <button onclick={() => sorted=!sorted}>{sorted ? 'Reset' : 'A–Z'}</button>{#each order as work (work)}<button aria-pressed={work===selected} onclick={() => selected=work}>{work}</button>{/each}
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #e1daca l c h); --ink:oklch(from #24201e l c h);
    --a:#b18c4f; --b:#534537; --c:#fff7e4; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 ui-monospace,monospace;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem;  }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:600 clamp(2.35rem,24.0vw,8rem)/1.04 'Rethink Sans Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip;   }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:3px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  button[aria-pressed=true] { color:var(--paper); background:var(--ink) }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  main { position:relative; isolation:isolate }
  figure { position:absolute; inset:0; z-index:-2 }
  main::before { content:''; position:absolute; inset:0; z-index:-1; background:linear-gradient(var(--paper),transparent 22% 46%,var(--paper) 85%) }
  article { grid-template-areas:"title" "controls"; align-content:end; padding-block:6dvh }
  section { text-shadow:0 1px 24px var(--paper) }
  .tools {gap:.35rem} button {padding-inline:.65em}
  header {border-block:1px solid} h1 {font-style:italic} small {letter-spacing:.22em}
  @media (min-width:768px) { main { padding:4dvh 5vw }  }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }

    article { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr); grid-template-areas:"title controls"; align-items:end; padding-block:3dvh } .tools { justify-content:end }
    h1 { font-size:min(16.0vw,20dvh) }
  }
</style>
