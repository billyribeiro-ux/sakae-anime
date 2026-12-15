<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/newsreader';
  import { page } from '$app/state';
  import { actSpec } from '#lib/candidate/actSpec143.ts';
  const still = $derived(page.url.searchParams.get(actSpec.printKey)==='mono');
  let act = $state(0);
  const names = ['Overture','Interval','Finale'];
  const response = $derived(act*.39);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#faf5ee', '#202423', '#8aa395', '#3b4946', '#c79369'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 5.294;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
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
         dot(0,0,214,cold,.17);
         for(let i=0;i<2400;i++){
          const y=1-i/1200,r=Math.sqrt(1-y*y),a=i*2.399963+t*.32;
          const z=r*cos(a);
          const land=sin(a*5+2*y)+sin(17*y+cos(a*3))+cos(13*a+2*sin(y*22));
          if(land>-.28||i%11===0)dot(212*r*sin(a),212*y,3.36+3.4*Math.max(0,z),land>1.3?ivory:hot,z<0?.18:.98);
         }
         c.strokeStyle=ink;c.lineWidth=1.3;c.beginPath();c.ellipse(0,0,292,58,1.44,0,7);c.stroke();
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
  <header><strong>○　Palladio Index</strong><span>Object　/　15</span></header>
  <article>
    <section><small>{actSpec.label}</small><h1>Equator</h1></section>
    <figure class={{ still }}>
      <canvas aria-label="A globe of navigational beacons" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Chapter player">
      <output aria-live="polite">0{act+1}　{names[act]}</output>
      <button onclick={() => act=(act+1)%3}>{act===2?'Replay':'Next act'}　→</button>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #faf5ee l c h); --ink:oklch(from #202423 l c h);
    --a:#8aa395; --b:#3b4946; --c:#c79369; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 system-ui,sans-serif;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"title" "art" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:450 clamp(2.35rem,24.0vw,8rem)/1.04 'Newsreader Variable',serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; border-block:1px solid var(--ink) }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:28px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  header { border-bottom:4px solid }
  .still { filter:grayscale(1) }
  header {color:var(--paper);background:var(--ink);padding-inline:1em} h1 {font-weight:400}
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr); grid-template-areas:"title controls" "art art";grid-template-rows:auto 1fr;align-items:center } .tools { justify-content:end } figure { height:100%;min-height:43dvh }
    h1 { font-size:min(14.7vw,20dvh) }
  }
</style>
