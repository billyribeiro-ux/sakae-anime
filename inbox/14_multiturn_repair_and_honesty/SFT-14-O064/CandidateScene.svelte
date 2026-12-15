<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/archivo';
  let offset = $state(0);
  const response = $derived(offset/32);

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
      const v = response, t = phase + v * 1.7 + 3.072;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      c.translate(offset*3,0);
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      for(let jig=0;jig<4;jig++){
       c.save();
       c.translate((jig%2-.5)*299,(Math.floor(jig/2)-.5)*299); c.scale(.47,.47);
       c.beginPath();c.rect(-294,-294,588,588);c.clip();
       const clock=t+jig*1.35;
       {
         const t=clock;
         dot(0,0,214,cold,.17);
         for(let i=0;i<2400;i++){
          const y=1-i/1200,r=Math.sqrt(1-y*y),a=i*2.399963+t*.32;
          const z=r*cos(a);
          const land=sin(a*5+2*y)+sin(17*y+cos(a*3))+cos(13*a+2*sin(y*22));
          if(land>-.28||i%11===0)dot(212*r*sin(a),212*y,0.84+3.4*Math.max(0,z),land>1.3?ivory:hot,z<0?.18:.98);
         }
         c.strokeStyle=ink;c.lineWidth=1.3;c.beginPath();c.ellipse(0,0,292,58,0.36,0,7);c.stroke();
         dot(263*cos(t),-110*cos(t)+58*sin(t),7,ink);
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
  <header><strong>✳　Knuckle Room</strong><span>Track　/　07</span></header>
  <article>
    <section><small>Registration press</small><h1>Zenith</h1><p>Offline drawing · offset-zenith.tif unavailable</p></section>
    <figure>
      <canvas aria-label="A globe of navigational beacons" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Registration press">
      <label>Register <output aria-live="polite">{offset} px</output><input type="range" min="-24" max="24" bind:value={offset}/></label>
      <button onclick={() => offset=0}>Reset</button>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #191b19 l c h); --ink:oklch(from #f9f3ed l c h);
    --a:#fd4729; --b:#742216; --c:#dccaba; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 system-ui,sans-serif;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"title" "art" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:center; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:870 clamp(2.35rem,24.0vw,8rem)/1.04 'Archivo Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; border-radius:52% 52% 0 0 / 39% 39% 0 0;box-shadow:0 1rem 4rem #0003 }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:center; flex-wrap:wrap }
  button, input { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:3px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  input[type=range] { padding:0; margin:0; cursor:ew-resize }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  label { flex:1 1 148px; max-width:360px; min-width:0 }
  input { display:block; width:100%; accent-color:var(--ink) }
  header {border-block:1px solid} h1 {font-style:italic} small {letter-spacing:.22em}
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-areas:"art title" "art controls"; grid-template-columns:minmax(0,1.28fr) minmax(0,1fr); grid-template-rows:1fr 1fr; gap:2rem 4vw; align-items:center }
    figure { align-self:stretch; min-height:64dvh; max-height:80dvh;  }
    section { align-self:end }
    .tools { align-self:start }
    h1 { font-size:min(11.0vw,22dvh) }
  }
</style>
