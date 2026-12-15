<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/space-grotesk';
  let crop = $state(0);
  const formats = ['Open','Square','Scope'];
  const response = $derived(crop*.2);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#d9e4ef', '#161d2d', '#6877a2', '#0c172f', '#ffffff'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 2.03;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+2.325)*43758.378)%1;
      c.beginPath();c.arc(0,0,255,0,7);c.clip();c.fillStyle=ink;c.fillRect(-260,-260,520,520);c.rotate(.39*t);
      c.lineCap='round';
      for(let i=0;i<510;i++){
        let x=(rand(i)*2-1)*W,y=(rand(i+7)*2-1)*H;
        c.beginPath();c.moveTo(x,y);
        for(let j=0;j<8;j++){
          const a=sin(x*.013+t*.24)+cos(y*.016-t*.4)+.4*cos((x+y)*.025);
          x+=6*cos(a);y+=6*sin(a);c.lineTo(x,y);
        }
        c.strokeStyle=i%4===0?hot:ivory;c.lineWidth=rand(i+2)*2.7+.46;c.globalAlpha=.31+.8*rand(i+6);c.stroke();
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
  <header><strong>◐　Silvered Office</strong><span>Lens　/　08</span></header>
  <article>
    <section><small>Framing guide</small><h1>Rapids</h1></section>
    <figure style:--matte={['0','10% 21%','27% 3%'][crop]} style:--guide={crop?'1px':'0px'}>
      <canvas aria-label="A shoal following a curl field" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Framing guide">
      <button onclick={() => crop=(crop+1)%3}>Crop guide　→</button>
      <output aria-live="polite">{formats[crop]}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #d9e4ef l c h); --ink:oklch(from #161d2d l c h);
    --a:#6877a2; --b:#0c172f; --c:#ffffff; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 ui-monospace,monospace;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:600 clamp(2.35rem,24.0vw,8rem)/1.04 'Space Grotesk Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; transform:rotate(-4deg) scale(.91);outline:8px solid var(--ink);box-shadow:0 28px 44px #0004 }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:28px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  figure::before { content:""; position:absolute; z-index:1; inset:var(--matte); border:var(--guide) solid var(--ink); box-shadow:0 0 0 100vmax #0006 }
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
