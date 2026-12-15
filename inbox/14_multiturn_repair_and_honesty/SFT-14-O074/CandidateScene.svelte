<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/archivo';
  import type { Snippet } from 'svelte';
  let { heading = 'Nautilus', byline }: { heading?: string; byline?: Snippet } = $props();
  let grain = $state(false);
  let contour = $state(true);
  const response = $derived((grain?.42:0)+(contour?0:-.68));

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#f9f3ed', '#191b19', '#fd4729', '#742216', '#dccaba'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 0.412;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.lineWidth=contour?2:1;
      const ramp = c.createLinearGradient(-178,-138,185,202);
      ramp.addColorStop(0,cold);ramp.addColorStop(.29,hot);ramp.addColorStop(.47,ivory);
      ramp.addColorStop(.62,hot);ramp.addColorStop(.85,cold);ramp.addColorStop(1,ivory);
      c.rotate(.32*sin(t*.32)); c.scale(1.84,1.84); c.translate(85,-64);
      for(let i=0;i<128;i++){
       c.save();c.rotate(i*0.36+.17*sin(t*.6));const scale=.963**i;c.scale(scale,scale);
       c.fillStyle=ramp;c.lineWidth=2;c.strokeStyle=bg;c.beginPath();
       c.ellipse(142,0,113,79,.25*sin(i*.22+t),0,7);c.fill();c.stroke();c.restore();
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

{#snippet label()}<span>Material study</span>{/snippet}
<main>
  <header><strong>✳　Knuckle Office</strong><span>Track　/　08</span></header>
  <article>
    <section><small>{#if byline}{@render byline()}{:else}{@render label()}{/if}</small><h1>{heading}</h1></section>
    <figure class={{ grain }}>
      <canvas aria-label="A spiral shell formed by curved ribs" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Material study">
      <label class="radio"><input type="checkbox" bind:checked={grain}/> Grain</label>
      <label class="radio"><input type="checkbox" bind:checked={contour}/> Contour</label>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #191b19 l c h); --ink:oklch(from #f9f3ed l c h);
    --a:#fd4729; --b:#742216; --c:#dccaba; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:linear-gradient(145deg,var(--paper),color-mix(in oklch,var(--paper),var(--a) 13%)); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 system-ui,sans-serif;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:center; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:870 clamp(2.35rem,19.9vw,8rem)/1.04 'Archivo Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; aspect-ratio:1; width:min(100%,49dvh); justify-self:center; border-radius:50%;box-shadow:0 1rem 3rem #0002 }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:center; flex-wrap:wrap }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { label:hover { box-shadow:inset 0 -3px var(--a) } }
  .radio { min-width:44px; min-height:46px; display:flex; align-items:center; gap:.45rem; cursor:pointer } .radio input { accent-color:var(--ink); width:22px; height:22px; margin:0 }
  .grain::after { content:""; position:absolute; inset:0; background:repeating-radial-gradient(#0005 0 1px,transparent 1px 3px) }
  header {border-block:1px solid} h1 {font-style:italic} small {letter-spacing:.22em}
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-areas:"art title" "art controls"; grid-template-columns:minmax(0,1.28fr) minmax(0,1fr); grid-template-rows:1fr 1fr; gap:2rem 4vw; align-items:center }
    figure { align-self:stretch; min-height:64dvh; max-height:80dvh; aspect-ratio:1; align-self:center; min-height:0; width:min(100%,73dvh); justify-self:center }
    section { align-self:end }
    .tools { align-self:start }
    h1 { font-size:min(8.5vw,22dvh) }
  }
</style>
