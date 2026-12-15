<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/space-grotesk';
  import { page } from '$app/state';
  import { exposureSpec } from '#lib/candidate/exposureSpec125.ts';
  const still = $derived(page.url.searchParams.get(exposureSpec.printKey)==='mono');
  let exposure = $state(0);
  const gain = $derived(2 ** (exposure / 2));
  const response = $derived(gain - 1);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#150f1d', '#ffe9fe', '#fab7ff', '#744eb5', '#e1f7ff'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 1.29;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+3.875)*43758.378)%1;
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      for(let jig=0;jig<3;jig++){
       c.save();
       c.translate((jig-1)*186,0); c.scale(.61,.92);
       c.beginPath();c.rect(-294,-294,588,588);c.clip();
       const clock=t+jig*1.35;
       {
         const t=clock;
         const glow=c.createRadialGradient(27,-58,0,27,-58,402);
         glow.addColorStop(0,ivory);glow.addColorStop(.3,hot);glow.addColorStop(1,bg);
         c.fillStyle=glow;c.fillRect(-W,-H,W*2,H*2);
         dot(28,-88,85,ivory);
         for(let j=0;j<3;j++)for(let i=-32;i<32;i++){
           const x=i*24+j*9,h=18+rand(101+i+j*74)*(80+Math.abs(x)*.65)/(1+j*.5);
           c.fillStyle=j?bg:cold;c.fillRect(x,72-h,25,h);
           for(let y=71-h;y<64;y+=9)if(rand(y+i)>.53){c.fillStyle=ivory;c.fillRect(x+6,y,3,2);}
         }
         c.fillStyle=bg;c.fillRect(-W,72,W*2,H);
         for(let i=0;i<300;i++){c.fillStyle=i%4?hot:ivory;c.globalAlpha=rand(i)*.8;
           c.fillRect((rand(i+3)-.5)*(120+i*.8)+sin(i+t)*9,74+i,rand(i)*41,1.3);}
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
  <header><strong>◐　Silvered Assembly</strong><span>Lens　/　13</span></header>
  <article>
    <section><small>{exposureSpec.label}</small><h1>Harbor</h1></section>
    <figure style:--exposure={gain} class={{ still }}>
      <canvas aria-label="A luminous skyline reflected in a river" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Exposure desk">
      <label>Exposure <output aria-live="polite">{exposure > 0 ? '+' : ''}{exposure.toFixed(1)} EV</output><input type="range" min="-2" max="2" step=".1" bind:value={exposure} /></label>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #150f1d l c h); --ink:oklch(from #ffe9fe l c h);
    --a:#fab7ff; --b:#744eb5; --c:#e1f7ff; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:radial-gradient(circle at 68% 50%,color-mix(in oklch,var(--paper),var(--b) 14%),var(--paper) 66%); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 ui-monospace,monospace;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"title" "art" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:center; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:600 clamp(2.35rem,24.0vw,8rem)/1.04 'Space Grotesk Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; border-radius:49% 49% 8px 8px / 29% 29% 8px 8px }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:center; flex-wrap:wrap }
  input { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:28px; padding:0 .9em; font:inherit }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  input[type=range] { padding:0; margin:0; cursor:ew-resize }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { label:hover { box-shadow:inset 0 -3px var(--a) } }
  label { flex:1 1 148px; max-width:360px; min-width:0 }
  input { display:block; width:100%; accent-color:var(--ink) }
  canvas { filter:brightness(var(--exposure)) }
  .still { filter:grayscale(1) }
  small {background:var(--ink); color:var(--paper); display:inline-block; padding:.4em .8em} header {border-bottom:none} h1 {letter-spacing:-.065em}
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-areas:"title art" "controls art"; grid-template-columns:minmax(0,1fr) minmax(0,1.28fr); grid-template-rows:1fr 1fr; gap:2rem 4vw; align-items:center }
    figure { align-self:stretch; min-height:64dvh; max-height:80dvh;  }
    section { align-self:end }
    .tools { align-self:start }
    h1 { font-size:min(11.5vw,22dvh) }
  }
</style>
