<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import type {Attachment} from 'svelte/attachments';
  let reset = () => {};
  const stage: Attachment<HTMLCanvasElement> = canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    const c = context;
    const paper='#210f36', ink='#fceeff', key='#fdaaee';
    const {sin, cos} = Math;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let t=0, last=0, frame=0, visible=false;
    let x=500, y=300, pressed=false;
    c.setTransform(1.5,0,0,1.5,0,0);
    let spin=1;
    const swarm=Array.from({length:500},(_,j)=>{
      const angle=j*2.39996, radius=Math.sqrt((j+.5)/500)*265;
      return {x:500+radius*cos(angle),y:300+radius*sin(angle),vx:-120*sin(angle),vy:120*cos(angle),r:2+j%8};
    });
    reset=()=>{
      spin*=-1;
      for(const p of swarm){p.vx*=-1;p.vy*=-1}
      refresh();
    };
    function draw(now:number) {
      const dt = last ? Math.min((now-last)/1000,.034) : 1/60;
      last=now;
      t+=dt;
      c.fillStyle=paper;
      c.fillRect(0,0,1000,600);
      c.globalCompositeOperation="screen";
      for(const [j,p] of swarm.entries()){
        const dx=x-p.x, dy=y-p.y;
        const d=Math.hypot(dx,dy)+.1;
        const k=(pressed?-110:100)+50*sin(t+j*.1);
        const radial=(d-k)*4;
        const tangent=spin*165;
        p.vx+=((dx*radial+dy*tangent)/d-1.87*p.vx)*dt;
        p.vy+=((dy*radial-dx*tangent)/d-1.87*p.vy)*dt;
        p.x+=p.vx*dt;p.y+=p.vy*dt;
        const g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*3);
        g.addColorStop(0,j%2?ink:key);g.addColorStop(1,'transparent');
        c.fillStyle=g;c.fillRect(p.x-p.r*3,p.y-p.r*3,p.r*6,p.r*6);
      }
      c.globalCompositeOperation='source-over';
      if (visible && !document.hidden && !media.matches) frame=requestAnimationFrame(draw);
    }
    function refresh(){
      cancelAnimationFrame(frame);
      last=0;
      draw(0);
    }
    function track(event:PointerEvent) {
      const box=canvas.getBoundingClientRect();
      x=1000*(event.clientX-box.left)/box.width;
      y=600*(event.clientY-box.top)/box.height;
      if (media.matches) refresh();
    }
    function down(event:PointerEvent){
      pressed=true;
      canvas.setPointerCapture(event.pointerId);
      track(event);
    }
    function release(){pressed=false}
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()});
    observer.observe(canvas);
    media.addEventListener('change',refresh);
    document.addEventListener('visibilitychange',refresh);
    canvas.addEventListener('pointerdown',down);
    canvas.addEventListener('pointermove',track);
    canvas.addEventListener('lostpointercapture',release);
    return () => {
      observer.disconnect();
      media.removeEventListener('change',refresh);
      document.removeEventListener('visibilitychange',refresh);
      canvas.removeEventListener('pointerdown',down);
      canvas.removeEventListener('pointermove',track);
      canvas.removeEventListener('lostpointercapture',release);
      cancelAnimationFrame(frame);

    };
  };
</script>

<main>
  <aside>16　—　Phosphor TV</aside>
  <canvas width="1500" height="900" aria-label="Vortex. Drag to tighten the orbit." {@attach stage}></canvas>
  <section><h1>Vortex</h1><p>Drag to tighten the orbit.</p><button onclick={()=>reset()}>Reverse spin</button></section>
</main>

<style>
  main {
    --paper:#210f36; --ink:#fceeff; --key:#fdaaee; --on:#2c103a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{padding:clamp(20px,4vw,74px);display:grid;align-content:center;gap:clamp(22px,3.3vw,56px)}
  canvas{display:block;width:100%;min-width:0;height:auto;aspect-ratio:5/3;touch-action:none;cursor:crosshair}
  button{background:var(--key);color:var(--on);white-space:nowrap;border-radius:0}
  p{margin:0}
  @media(min-width:768px){main{padding-inline:5vw}}
  main{text-align:center}
  section{display:grid;gap:1rem;justify-items:center}
  canvas{border-radius:50%;border:1px solid var(--key)}
  h1{font-size:clamp(3.9rem,10vw,10rem);font-style:italic}
  @media(min-width:900px){main{grid-template-columns:2fr 1fr;align-items:center}aside{grid-column:1/-1}h1{font-size:6.1vw}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
