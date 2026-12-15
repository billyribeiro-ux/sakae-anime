<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource/instrument-serif/latin-400.css';
  let rate = $state(1);
  const speeds = [.5,1,1.5,2];
  const response = $derived(0);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#262721', '#f2eddf', '#f75d46', '#865042', '#dcd7b9'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 2.826;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+4.867)*43758.378)%1;
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      for(let jig=0;jig<2;jig++){
       c.save();
       c.translate(jig?113:-105,jig?96:-112);c.rotate(jig*.44);c.scale(.61,.61);
       c.beginPath();c.rect(-294,-294,588,588);c.clip();
       const clock=t+jig*1.35;
       {
         const t=clock;
         const a=76*sin(t*.27);
         const sky=c.createRadialGradient(a,-39,2,a,-39,412);
         sky.addColorStop(0,ivory);sky.addColorStop(.44,hot);sky.addColorStop(.86,cold);sky.addColorStop(1,bg);
         c.fillStyle=sky;c.fillRect(-W,-H,2*W,46+H);
         dot(a,-83,126,ivory);
         for(let i=0;i<1100;i++){
          c.fillStyle=i%7?hot:ink;c.globalAlpha=.4*rand(i+50);
          c.fillRect((rand(i)-.5)*(300+2*i)+sin(t+i)*13+a,46+i*.29,rand(i+58)*53,1.4);
         }
       }
       c.restore();
      }
      c.restore();
    }
    function loop(now: number) {
      const speed = rate;
      if (last) phase += Math.min(48,now-last)*.001*speed;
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
  <header><strong>◉　Ash Reed Gallery</strong><span>Leaf　/　16</span></header>
  <article>
    <section><small>Motion score</small><h1>Moonrise</h1></section>
    <figure>
      <canvas aria-label="A ghost moon over broken water" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Motion score">
      <label>Tempo <select bind:value={rate}>{#each speeds as speed (speed)}<option value={speed}>{speed}×</option>{/each}</select></label>
      <output aria-live="polite">{Math.round(60*rate)} BPM</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #262721 l c h); --ink:oklch(from #f2eddf l c h);
    --a:#f75d46; --b:#865042; --c:#dcd7b9; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 system-ui,sans-serif;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem;  }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:400 clamp(2.35rem,24.0vw,8rem)/1.04 'Instrument Serif',serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip;   }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  select { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:3px; padding:0 .9em; font:inherit }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { label:hover { box-shadow:inset 0 -3px var(--a) } }
  main { position:relative; isolation:isolate }
  figure { position:absolute; inset:0; z-index:-2 }
  main::before { content:''; position:absolute; inset:0; z-index:-1; background:linear-gradient(var(--paper),transparent 22% 46%,var(--paper) 85%) }
  article { grid-template-areas:"title" "controls"; align-content:end; padding-block:6dvh }
  section { text-shadow:0 1px 24px var(--paper) }
  select { margin-inline-start:.5rem; cursor:pointer }
  header {border-block-start:6px solid} section {border-block-end:1px solid var(--rule);padding-block-end:.8em}
  @media (min-width:768px) { main { padding:4dvh 5vw }  }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }

    article { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr); grid-template-areas:"title controls"; align-items:end; padding-block:3dvh } .tools { justify-content:end }
    h1 { font-size:min(16.0vw,20dvh) }
  }
</style>
