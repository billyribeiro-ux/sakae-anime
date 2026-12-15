<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type {Attachment} from 'svelte/attachments';
  let reset = () => {};
  const stage: Attachment<HTMLCanvasElement> = canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    const c = context;
    const paper='#102f29', ink='#f4f0cb', key='#c7e66d', accent='#317869', glow='#f9b281';
    const {sin, cos, PI} = Math;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let t=0, last=0, frame=0, visible=false;
    let x=500, y=300, pressed=false;
    c.setTransform(1.5,0,0,1.5,0,0);
    let spin=1;
    const swarm=Array.from({length:158},(_,j)=>{
      const angle=j*2.39996, radius=Math.sqrt((j+.5)/158)*265;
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
      for(let k=0;k<14;k++){
        c.save();c.translate(x,y);c.rotate(k*.449+t*.1);c.fillStyle=accent;
        c.beginPath();c.ellipse(0,-115,31,142,0,0,PI*2);c.fill();c.restore();
      }
      for(const [j,p] of swarm.entries()){
        const dx=x-p.x, dy=y-p.y;
        const d=Math.hypot(dx,dy)+.1;
        const k=(pressed?-149:100)+50*sin(t+j*.1);
        const radial=(d-k)*4;
        const tangent=spin*243;
        p.vx+=((dx*radial+dy*tangent)/d-1.87*p.vx)*dt;
        p.vy+=((dy*radial-dx*tangent)/d-1.87*p.vy)*dt;
        p.x+=p.vx*dt;p.y+=p.vy*dt;
        c.fillStyle=j%4?ink:glow;c.beginPath();c.arc(p.x,p.y,p.r*1.4,0,PI*2);c.fill();
        c.strokeStyle=key;c.lineWidth=2;c.beginPath();c.arc(p.x,p.y,p.r*2,0,PI*2);c.stroke();
      }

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
  <header><small>Playroom 19</small><h1>Pollen</h1></header>
  <canvas width="1500" height="900" aria-label="Pollen. Drag to tighten the orbit." {@attach stage}></canvas>
  <aside><b>Olea East</b><p>Drag to tighten the orbit.</p><button onclick={()=>reset()}>Reverse spin</button></aside>
</main>

<style>
  main {
    --paper:#102f29; --ink:#f4f0cb; --key:#c7e66d; --on:#203125; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{padding:clamp(20px,4vw,74px);display:grid;align-content:center;gap:clamp(22px,3.3vw,56px)}
  canvas{display:block;width:100%;min-width:0;height:auto;aspect-ratio:5/3;touch-action:none;cursor:crosshair}
  button{background:var(--key);color:var(--on);white-space:nowrap;border-radius:50px}
  p{margin:0}
  @media(min-width:768px){main{padding-inline:5vw}}
  header{display:grid;gap:.8rem}
  small{font:600 1em monospace;text-transform:uppercase;letter-spacing:.2em}
  aside{display:grid;gap:1rem;justify-items:start}
  canvas{background:var(--paper)}
  main{background:var(--soft)}
  @media(min-width:900px){main{grid-template-columns:1.55fr 1fr;align-items:center}canvas{grid-column:1;grid-row:1/3}h1{font-size:6.1vw}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
