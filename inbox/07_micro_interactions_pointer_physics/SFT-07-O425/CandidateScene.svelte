<script lang="ts">
  import '@fontsource-variable/newsreader';
  import type {Attachment} from 'svelte/attachments';
  let reset = () => {};
  const stage: Attachment<HTMLCanvasElement> = canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    const c = context;
    const paper='#fcf5eb', ink='#2d2331', accent='#e1bf9f', glow='#967650';
    const {sin, cos, PI} = Math;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let t=0, last=0, frame=0, visible=false;
    let x=500, y=300, pressed=false;
    c.setTransform(1.5,0,0,1.5,0,0);
    const bobs=Array.from({length:11},(_,j)=>({q:1.04*cos(j*.22),omega:0,length:190+15*j}));
    reset=()=>{
      for(const b of bobs){b.q=-1.1;b.omega=0}
      refresh();
    };
    function draw(now:number) {
      const dt = last ? Math.min((now-last)/1000,.034) : 1/60;
      last=now;
      t+=dt;
      c.fillStyle=paper;
      c.fillRect(0,0,1000,600);
      for(const [j,b] of bobs.entries()){
        const drive=pressed?Math.atan2(500-x,y-65):.13*sin(t*2+j*.34);
        b.omega+=(-1830*sin(b.q)/b.length-.24*b.omega+6*drive)*dt;
        b.q=media.matches&&pressed?drive:b.q+b.omega*dt;
        c.save();c.translate(246+49*j,68);c.rotate(b.q);
        c.strokeStyle=ink;c.lineWidth=5;
        c.beginPath();c.moveTo(0,0);c.lineTo(0,b.length);c.stroke();
        const g=c.createLinearGradient(-35,0,35,0);
        g.addColorStop(0,glow);g.addColorStop(.45,ink);g.addColorStop(1,accent);
        c.fillStyle=g;c.beginPath();c.ellipse(0,b.length,33,64,.32,0,PI*2);c.fill();
        c.restore();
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
  <nav>Maris Hotel <span>Field notes 25</span></nav>
  <h1>Lilt</h1>
  <div><canvas width="1500" height="900" aria-label="Lilt. Drag to change the torque." {@attach stage}></canvas></div>
  <section><p>Drag to change the torque.</p><button onclick={()=>reset()}>Synchronize</button></section>
</main>

<style>
  main {
    --paper:#fcf5eb; --ink:#2d2331; --key:#593367; --on:#fbf2dd; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{padding:clamp(20px,4vw,74px);display:grid;align-content:center;gap:clamp(22px,3.3vw,56px)}
  canvas{display:block;width:100%;min-width:0;height:auto;aspect-ratio:5/3;touch-action:none;cursor:crosshair}
  button{background:var(--key);color:var(--on);white-space:nowrap;border-radius:.1em}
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
