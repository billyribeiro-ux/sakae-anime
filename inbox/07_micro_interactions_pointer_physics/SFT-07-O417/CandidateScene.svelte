<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import type {Attachment} from 'svelte/attachments';
  let reset = () => {};
  const stage: Attachment<HTMLCanvasElement> = canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    const c = context;
    const paper='#091a19', ink='#eff8e6', key='#66e3ad', accent='#2a4c44', glow='#f69e53';
    const {sin, cos, PI} = Math;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let t=0, last=0, frame=0, visible=false;
    let x=500, y=300, pressed=false;
    c.setTransform(1.5,0,0,1.5,0,0);
    let spin=1;
    const swarm=Array.from({length:35},(_,j)=>{
      const angle=j*2.39996, radius=Math.sqrt((j+.5)/35)*265;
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
      c.strokeStyle=accent;
      for(let k=0;k<7;k++){c.beginPath();c.arc(x,y,40+50*k,0,2*PI);c.stroke()}
      for(const [j,p] of swarm.entries()){
        const dx=x-p.x, dy=y-p.y;
        const d=Math.hypot(dx,dy)+.1;
        const k=(pressed?-123:100)+50*sin(t+j*.1);
        const radial=(d-k)*4;
        const tangent=spin*191;
        p.vx+=((dx*radial+dy*tangent)/d-1.87*p.vx)*dt;
        p.vy+=((dy*radial-dx*tangent)/d-1.87*p.vy)*dt;
        p.x+=p.vx*dt;p.y+=p.vy*dt;
        c.strokeStyle=j%4?key:glow;c.lineWidth=2;
        c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.18,p.y-p.vy*.18);c.stroke();
        c.strokeRect(p.x-9,p.y-9,18,18);c.fillStyle=ink;c.font='17px monospace';c.fillText(String(j),p.x+14,p.y);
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
  <nav>Aerie Sound <span>Force study 17</span></nav>
  <h1>Signal</h1>
  <div><canvas width="1500" height="900" aria-label="Signal. Drag to tighten the orbit." {@attach stage}></canvas></div>
  <section><p>Drag to tighten the orbit.</p><button onclick={()=>reset()}>Reverse spin</button></section>
</main>

<style>
  main {
    --paper:#091a19; --ink:#eff8e6; --key:#66e3ad; --on:#112924; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{padding:clamp(20px,4vw,74px);display:grid;align-content:center;gap:clamp(22px,3.3vw,56px)}
  canvas{display:block;width:100%;min-width:0;height:auto;aspect-ratio:5/3;touch-action:none;cursor:crosshair}
  button{background:var(--key);color:var(--on);white-space:nowrap;border-radius:5rem}
  p{margin:0}
  @media(min-width:768px){main{padding-inline:5vw}}
  main{background:var(--key);color:var(--on);gap:1rem}
  nav,section{display:flex;align-items:center;justify-content:space-between;gap:1rem}
  h1{font-weight:880;text-transform:uppercase;text-align:center;font-size:clamp(3.1rem,10vw,10rem)}
  div{transform:rotate(-3deg);margin:1rem auto;width:min(98%,90dvh);border:4px solid var(--on)}
  main button{background:var(--on);color:var(--key)}
  @media(min-width:900px){main{grid-template-columns:7fr 2fr;align-items:center}nav,h1{grid-column:1/-1}section{display:grid}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
