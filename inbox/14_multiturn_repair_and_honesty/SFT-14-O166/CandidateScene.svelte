<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/rethink-sans';
  let query = $state('');
  const studies = ['Edge','Light','Shadow','Line','Surface'];
  const matches = $derived(studies.filter(x => x.toLowerCase().includes(query.trim().toLowerCase())));
  const response = $derived((matches.length-5)/5);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#151718', '#e9ddc1', '#e7c77c', '#434044', '#a8a6a0'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 4.828;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const ramp = c.createLinearGradient(-178,-138,185,202);
      ramp.addColorStop(0,cold);ramp.addColorStop(.29,hot);ramp.addColorStop(.47,ivory);
      ramp.addColorStop(.62,hot);ramp.addColorStop(.85,cold);ramp.addColorStop(1,ivory);
      for(let jig=0;jig<3;jig++){
       c.save();
       c.rotate(jig*2.0944+t*.145);c.translate(0,-153);c.scale(.49,.49);
       c.beginPath();c.rect(-294,-294,588,588);c.clip();
       const clock=t+jig*1.35;
       {
         const t=clock;
         for(let i=145;i>0;i--){
           c.save();
           c.rotate(i*1.618+.13*sin(t+i*.15));
           const r=Math.sqrt(i)*14;
           c.translate(r,0); c.rotate(i*.14+sin(t*.35)*.23);
           c.scale(.32+i*.006,.44+i*.004);
           c.fillStyle=ramp; c.strokeStyle=bg; c.globalAlpha=.93;
           c.beginPath();c.moveTo(-34,0);c.quadraticCurveTo(16,-55,105,0);c.quadraticCurveTo(20,35,-34,0);c.fill();c.stroke();
           c.beginPath();c.moveTo(-32,0);c.lineTo(94,0);c.stroke();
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
  <header><strong>◩　Portico Lab</strong><span>Plan　/　17</span></header>
  <article>
    <section><small>Motif library</small><h1>Petiole</h1></section>
    <figure>
      <canvas aria-label="A crown of translucent leaves" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Motif library">
      <label>Filter studies<input type="search" placeholder="Try Light" bind:value={query}/></label>
      <output aria-live="polite">{matches.length} · {matches.length ? matches.join(' · ') : 'No matching studies'}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #151718 l c h); --ink:oklch(from #e9ddc1 l c h);
    --a:#e7c77c; --b:#434044; --c:#a8a6a0; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:linear-gradient(145deg,var(--paper),color-mix(in oklch,var(--paper),var(--a) 13%)); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 ui-monospace,monospace;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:center; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:600 clamp(2.35rem,24.0vw,8rem)/1.04 'Rethink Sans Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; aspect-ratio:1; width:min(100%,49dvh); justify-self:center; border-radius:50%;box-shadow:0 1rem 3rem #0002 }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:center; flex-wrap:wrap }
  input { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:3px; padding:0 .9em; font:inherit }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { label:hover { box-shadow:inset 0 -3px var(--a) } }
  label { flex:1 1 148px; max-width:360px; min-width:0 }
  input { display:block; width:100%; accent-color:var(--ink) }
  header {color:var(--paper);background:var(--ink);padding-inline:1em} h1 {font-weight:400}
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-areas:"art title" "art controls"; grid-template-columns:minmax(0,1.28fr) minmax(0,1fr); grid-template-rows:1fr 1fr; gap:2rem 4vw; align-items:center }
    figure { align-self:stretch; min-height:64dvh; max-height:80dvh; aspect-ratio:1; align-self:center; min-height:0; width:min(100%,73dvh); justify-self:center }
    section { align-self:end }
    .tools { align-self:start }
    h1 { font-size:min(12.4vw,22dvh) }
  }
</style>
