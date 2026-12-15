<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/space-grotesk';
  import { page } from '$app/state';
  import { selectedSpec } from '#lib/candidate/selectedSpec189.ts';
  const still = $derived(page.url.searchParams.get(selectedSpec.printKey)==='mono');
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
    const [bg,ink,hot,cold,ivory] = ['#dce2db', '#182136', '#1f50ad', '#798997', '#e53c1f'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 4.362;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+5.859)*43758.378)%1;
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
  <header><strong>⌖　Apogee Studies</strong><span>Orbit　/　19</span></header>
  <article>
    <section><small>{selectedSpec.label}</small><h1>Quays</h1></section>
    <figure class={{ still }}>
      <canvas aria-label="A luminous skyline reflected in a river" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Collection desk">
      <button onclick={() => sorted=!sorted}>{sorted ? 'Reset' : 'A–Z'}</button>{#each order as work (work)}<button aria-pressed={work===selected} onclick={() => selected=work}>{work}</button>{/each}
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #dce2db l c h); --ink:oklch(from #182136 l c h);
    --a:#1f50ad; --b:#798997; --c:#e53c1f; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 ui-monospace,monospace;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem;  }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:end; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:600 clamp(2.35rem,24.0vw,8rem)/1.04 'Space Grotesk Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip;   }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:end; flex-wrap:wrap }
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
  .still { filter:grayscale(1) }
  header {color:var(--paper);background:var(--ink);padding-inline:1em} h1 {font-weight:400}
  @media (min-width:768px) { main { padding:4dvh 5vw }  }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }

    article { grid-template-columns:minmax(0,1fr) minmax(0,1.5fr); grid-template-areas:"controls title"; align-items:end }
    h1 { font-size:min(16.0vw,20dvh) }
  }
</style>
