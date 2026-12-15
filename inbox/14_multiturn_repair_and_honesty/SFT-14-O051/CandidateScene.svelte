<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource/instrument-serif/latin-400.css';
  let angle = $state(0);
  function turn(d: number) { angle = Math.max(-45, Math.min(45,angle+d)); }
  const response = $derived(angle/32);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#081616', '#ffeeb9', '#dd782a', '#11544a', '#ffda83'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 0.878;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.rotate(angle*Math.PI/180);
      const faces=Array.from({length:4+3},(_,i)=>i*2*Math.PI/(4+3)+t*.26);
      for(const a of faces.sort((a,b)=>sin(a)-sin(b))){
       const b=a+2*Math.PI/faces.length;
       for(const side of [-1,1]){
        c.fillStyle=sin(a)>.52?(side===1?cold:hot):sin(a)>.05?ivory:cold;
        c.beginPath();c.moveTo(63*sin(t*.3),side*246);
        c.lineTo(204*cos(a),70*sin(a)); c.lineTo(204*cos(b),70*sin(b));c.closePath();c.fill();
        c.strokeStyle=bg;c.lineWidth=2;c.stroke();
       }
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
  <header><strong>◒　Nightjar Archive</strong><span>Negative　/　06</span></header>
  <article>
    <section><small>Optical alignment</small><h1>Prism</h1></section>
    <figure>
      <canvas aria-label="A rotating polyhedron" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Optical alignment">
      <button aria-label="Turn left" disabled={angle===-45} onclick={() => turn(-5)}>↶</button>
      <output aria-live="polite">{angle}°</output>
      <button aria-label="Turn right" disabled={angle===45} onclick={() => turn(5)}>↷</button>
    </div>
  </article>
</main>

<style>
  @layer exhibition {
  main {
    --paper:oklch(from #081616 l c h); --ink:oklch(from #ffeeb9 l c h);
    --a:#dd782a; --b:#11544a; --c:#ffda83; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 ui-monospace,monospace;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:400 clamp(2.35rem,24.0vw,8rem)/1.04 'Instrument Serif',serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; border:1px solid var(--rule) }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:28px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  button:disabled { opacity:.55; cursor:default }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  figure::after { content:''; position:absolute; inset:0; background:repeating-linear-gradient(90deg,transparent 0 32.9%,var(--paper) 32.9% 33.55%); pointer-events:none }
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-areas:"art title" "art controls"; grid-template-columns:minmax(0,1.28fr) minmax(0,1fr); grid-template-rows:1fr 1fr; gap:2rem 4vw; align-items:center }
    figure { align-self:stretch; min-height:64dvh; max-height:80dvh;  }
    section { align-self:end }
    .tools { align-self:start }
    h1 { font-size:min(14.0vw,22dvh) }
  }
  }
</style>
