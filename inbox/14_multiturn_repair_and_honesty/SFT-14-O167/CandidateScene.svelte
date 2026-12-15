<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource/instrument-serif/latin-400.css';
  let expanded = $state(false);
  const response = $derived(expanded ? .6 : 0);

  import Lenis from 'lenis';
  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#e3e5df', '#142526', '#314c55', '#799195', '#de5539'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    const smooth = new Lenis({autoRaf:false,smoothWheel:!reduce.matches});

    const entrance = gsap.context(() => {
      if (!reduce.matches) gsap.from(node, {opacity:.18, scale:.91, duration:1.25, ease:'power3.out'});
    },node);
    function draw() {
      const v = response, t = phase + v * 1.7 + 0.166;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.translate(0,-Math.min(1,smooth.progress)*112);
      const rand = (i:number) => Math.abs(sin(i*78.321+5.177)*43758.378)%1;
      c.beginPath();c.arc(0,0,255,0,7);c.clip();c.fillStyle=ink;c.fillRect(-260,-260,520,520);c.rotate(.39*t);
      c.lineCap='round';
      for(let i=0;i<970;i++){
        let x=(rand(i)*2-1)*304,y=(rand(i+7)*2-1)*304;
        c.beginPath();c.moveTo(x,y);
        for(let j=0;j<8;j++){
          const a=sin(x*.013+t*.24)+cos(y*.016-t*.4)+.4*cos((x+y)*.025);
          x+=6*cos(a);y+=6*sin(a);c.lineTo(x,y);
        }
        c.strokeStyle=i%9?bg:ivory;c.lineWidth=rand(i+2)*3.6+.81;c.globalAlpha=.54+.44*rand(i+6);c.stroke();
      }
      c.restore();
    }
    function loop(now: number) {
      if (last) phase += Math.min(48,now-last)*.001*1;
      last = now;
      if(now) smooth.raf(now);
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
      smooth.destroy();
      entrance.revert();
      if (!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();
    };
  };
</script>

<main>
  <header><strong>◉　Ash Reed Lab</strong><span>Leaf　/　17</span></header>
  <article>
    <section><small>Process notes</small><h1>Plume</h1></section>
    <figure>
      <canvas aria-label="A shoal following a curl field" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Process notes">
      <button aria-expanded={expanded} onclick={() => expanded=!expanded}>{expanded ? '−　Hide notes' : '＋　Process notes'}</button>{#if expanded}<p>Bend each short streamline according to the local phase gradient. Rotate the scene behind a round aperture.</p>{/if}
    </div>
  </article>
  <div class="chapter">Bend each short streamline according to the local phase gradient. Rotate the scene behind a round aperture.</div>
</main>

<style>
  main {
    --paper:oklch(from #e3e5df l c h); --ink:oklch(from #142526 l c h);
    --a:#314c55; --b:#799195; --c:#de5539; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 system-ui,sans-serif;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"title" "art" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:400 clamp(2.35rem,24.0vw,8rem)/1.04 'Instrument Serif',serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; border-block:1px solid var(--ink) }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:3px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  header { border-bottom:4px solid }
  article { min-height:84dvh }
  .chapter { display:grid; place-items:center; min-height:73dvh; font:clamp(2rem,5vw,6rem)/1.13 Georgia,serif; max-width:22ch; margin:auto }
  header {color:var(--paper);background:var(--ink);padding-inline:1em} h1 {font-weight:400}
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr); grid-template-areas:"title controls" "art art";grid-template-rows:auto 1fr;align-items:center } .tools { justify-content:end } figure { height:100%;min-height:43dvh }
    h1 { font-size:min(16.0vw,20dvh) }
  }
</style>
