<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/archivo';
  import type { Cue9 } from './expandedSpec62.ts';
  let expanded = $state(false);
  const cuesForPrint = $derived<Cue9[]>([{id:1,label:'Process notes',amount:expanded ? .6 : 0}]);
  const response = $derived(cuesForPrint[0].amount);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#191b22', '#f3efdf', '#fe411c', '#273acc', '#fdb72d'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 6.116;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const ramp = c.createLinearGradient(-178,-138,185,202);
      ramp.addColorStop(0,cold);ramp.addColorStop(.29,hot);ramp.addColorStop(.47,ivory);
      ramp.addColorStop(.62,hot);ramp.addColorStop(.85,cold);ramp.addColorStop(1,ivory);
      for(let jig=0;jig<2;jig++){
       c.save();
       c.translate(jig?113:-105,jig?96:-112);c.rotate(jig*.44);c.scale(.61,.61);
       c.beginPath();c.rect(-294,-294,588,588);c.clip();
       const clock=t+jig*1.35;
       {
         const t=clock;
         for(let i=0;i<62;i++){
           c.lineWidth=i%9===0?3:.9;c.strokeStyle=i%9===0?ink:ramp;
           c.beginPath();
           for(let j=0;j<=180;j++){
             const a=j*Math.PI/90,r=16+i*4+sin(a*5+t+i*.052)*i*.45+cos(a*9-t*.4)*i*.15;
             c.lineTo(r*cos(a)+sin(i*.08)*44,r*sin(a)*.82);
           }
           c.closePath();c.stroke();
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
  <header><strong>◆　Raster Room</strong><span>Offset　/　07</span></header>
  <article>
    <section><small>{#each cuesForPrint as cue (cue.id)}{cue.label}{/each}</small><h1>Ridge</h1></section>
    <figure>
      <canvas aria-label="A relief map carved in fine ink" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Process notes">
      <button aria-expanded={expanded} onclick={() => expanded=!expanded}>{expanded ? '−　Hide notes' : '＋　Process notes'}</button>{#if expanded}<p>Sum angular harmonics and cap the radius of each closed contour. Place two staggered impressions on a diagonal.</p>{/if}
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #f3efdf l c h); --ink:oklch(from #191b22 l c h);
    --a:#fe411c; --b:#273acc; --c:#fdb72d; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 system-ui,sans-serif;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:870 clamp(2.35rem,24.0vw,8rem)/1.04 'Archivo Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; transform:rotate(-4deg) scale(.91);outline:8px solid var(--ink);box-shadow:0 28px 44px #0004 }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:3px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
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
    h1 { font-size:min(12.2vw,22dvh) }
  }
</style>
