<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource/instrument-serif/latin-400.css';
  let saved = $state(false);
  const response = $derived(saved ? .57 : 0);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#60615c', '#1d1c19', '#d7ba84', '#efe8d9', '#b1321c'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 4.526;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+3.937)*43758.378)%1;
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      for(let jig=0;jig<3;jig++){
       c.save();
       c.rotate(jig*2.0944+t*.145);c.translate(0,-153);c.scale(.49,.49);
       c.beginPath();c.rect(-294,-294,588,588);c.clip();
       const clock=t+jig*1.35;
       {
         const t=clock;
         for(let i=0;i<3300;i++){
          const a=i*2.39996,d=(rand(i+93)+t*.13)%1;
          const r=80+200*d*d*(.75+.29*cos(7*a+t));
          dot(r*cos(a+.3*d),r*sin(a+.3*d),.6+2.7*rand(i+6),i%6?hot:ink,1-d);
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
  <header><strong>◉　Ash Reed Assembly</strong><span>Leaf　/　13</span></header>
  <article>
    <section><small>Viewing room</small><h1>Furnace</h1></section>
    <figure>
      <canvas aria-label="A corona of drifting sparks" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Viewing room">
      <button aria-pressed={saved} onclick={() => saved=!saved}>{saved ? '✓　In selection' : '＋　Select work'}</button>
      <output aria-live="polite">{saved ? '1 selected' : '0 selected'}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #efe8d9 l c h); --ink:oklch(from #1d1c19 l c h);
    --a:#b1321c; --b:#60615c; --c:#d7ba84; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:radial-gradient(circle at 68% 50%,color-mix(in oklch,var(--paper),var(--b) 14%),var(--paper) 66%); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 system-ui,sans-serif;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"title" "art" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:center; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:400 clamp(2.35rem,24.0vw,8rem)/1.04 'Instrument Serif',serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; border-radius:49% 49% 8px 8px / 29% 29% 8px 8px }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:center; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:3px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  button[aria-pressed=true] { color:var(--paper); background:var(--ink) }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  header {border-block-start:6px solid} section {border-block-end:1px solid var(--rule);padding-block-end:.8em}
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
