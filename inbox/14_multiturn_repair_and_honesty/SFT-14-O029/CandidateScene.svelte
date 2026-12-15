<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/space-grotesk';
  import type { Snippet } from 'svelte';
  let { heading = 'Rain', byline }: { heading?: string; byline?: Snippet } = $props();
  let act = $state(0);
  const names = ['Overture','Interval','Finale'];
  const response = $derived(act*.39);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#dcf6ff', '#071321', '#5debf2', '#176199', '#ff8542'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 2.962;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+0.899)*43758.378)%1;
      for(let jig=0;jig<3;jig++){
       c.save();
       c.translate((jig-1)*186,0); c.scale(.61,.92);
       c.beginPath();c.rect(-294,-294,588,588);c.clip();
       const clock=t+jig*1.35;
       {
         const t=clock;
         c.rotate(0.8);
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

{#snippet label()}<span>Chapter player</span>{/snippet}
<main>
  <header><strong>⌖　Apogee House</strong><span>Orbit　/　03</span></header>
  <article>
    <section><small>{#if byline}{@render byline()}{:else}{@render label()}{/if}</small><h1>{heading}</h1></section>
    <figure>
      <canvas aria-label="A rain of luminous vertical streaks" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Chapter player">
      <output aria-live="polite">0{act+1}　{names[act]}</output>
      <button onclick={() => act=(act+1)%3}>{act===2?'Replay':'Next act'}　→</button>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #071321 l c h); --ink:oklch(from #dcf6ff l c h);
    --a:#5debf2; --b:#176199; --c:#ff8542; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 ui-monospace,monospace;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"title" "art" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:600 clamp(2.35rem,24.0vw,8rem)/1.04 'Space Grotesk Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; border-block:1px solid var(--rule) }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:3px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  header {border-block:1px solid} h1 {font-style:italic} small {letter-spacing:.22em}
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-areas:"title art" "controls art"; grid-template-columns:minmax(0,1fr) minmax(0,1.28fr); grid-template-rows:1fr 1fr; gap:2rem 4vw; align-items:center }
    figure { align-self:stretch; min-height:64dvh; max-height:80dvh;  }
    section { align-self:end }
    .tools { align-self:start }
    h1 { font-size:min(14.0vw,22dvh) }
  }
</style>
