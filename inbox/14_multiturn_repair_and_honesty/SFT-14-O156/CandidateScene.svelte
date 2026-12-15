<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/rethink-sans';
  import type { Snippet } from 'svelte';
  let { heading = 'Shower', byline }: { heading?: string; byline?: Snippet } = $props();
  let angle = $state(0);
  function turn(d: number) { angle = Math.max(-45, Math.min(45,angle+d)); }
  const response = $derived(angle/32);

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
      const v = response, t = phase + v * 1.7 + 1.208;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(angle*Math.PI/180);
      const rand = (i:number) => Math.abs(sin(i*78.321+4.836)*43758.378)%1;
      for(let jig=0;jig<2;jig++){
       c.save();
       c.translate(jig?113:-105,jig?96:-112);c.rotate(jig*.44);c.scale(.61,.61);
       c.beginPath();c.rect(-294,-294,588,588);c.clip();
       const clock=t+jig*1.35;
       {
         const t=clock;
         c.rotate(1.78);
         for(let i=0;i<255;i++){
          const x=(rand(i)-.5)*W*3,y=(rand(i+338)*1600+t*(80+rand(i)*320))%1600-800;
          const g=c.createLinearGradient(0,y,0,y+168);
          g.addColorStop(0,bg+'00');g.addColorStop(.87,cold);g.addColorStop(1,hot);
          c.fillStyle=g;c.globalAlpha=.3+.7*rand(i+4);c.fillRect(x,y,2+(i%9),168);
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

{#snippet label()}<span>Optical alignment</span>{/snippet}
<main>
  <header><strong>◩　Portico Gallery</strong><span>Plan　/　16</span></header>
  <article>
    <section><small>{#if byline}{@render byline()}{:else}{@render label()}{/if}</small><h1>{heading}</h1></section>
    <figure>
      <canvas aria-label="A rain of luminous vertical streaks" {@attach animate}></canvas>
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
  button:disabled { opacity:.55; cursor:default }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  main { position:relative; isolation:isolate }
  figure { position:absolute; inset:0; z-index:-2 }
  main::before { content:''; position:absolute; inset:0; z-index:-1; background:linear-gradient(var(--paper),transparent 22% 46%,var(--paper) 85%) }
  article { grid-template-areas:"title" "controls"; align-content:end; padding-block:6dvh }
  section { text-shadow:0 1px 24px var(--paper) }
  header {border-block-start:6px solid} section {border-block-end:1px solid var(--rule);padding-block-end:.8em}
  @media (min-width:768px) { main { padding:4dvh 5vw }  }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }

    article { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr); grid-template-areas:"title controls"; align-items:end; padding-block:3dvh } .tools { justify-content:end }
    h1 { font-size:min(14.9vw,20dvh) }
  }
</style>
