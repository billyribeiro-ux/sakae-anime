<script lang="ts">
  import '@fontsource-variable/archivo';
  import type {Attachment} from 'svelte/attachments';
  let reset = () => {};
  const stage: Attachment<HTMLCanvasElement> = canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    const c = context;
    const paper='#2425ce', ink='#fdf9dc', key='#e4fb51', glow='#fe785b';
    const {sin, cos} = Math;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let t=0, last=0, frame=0, visible=false;
    let x=500, y=300, pressed=false;
    c.setTransform(1.5,0,0,1.5,0,0);
    const bobs=Array.from({length:14},(_,j)=>({q:1.04*cos(j*.22),omega:0,length:295+62*sin(j)}));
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
        c.save();c.translate(205+j*47,85);c.rotate(b.q);
        c.strokeStyle=ink;c.lineWidth=4;
        c.beginPath();c.moveTo(0,0);c.lineTo(0,b.length);c.stroke();
        c.fillStyle=[ink,key,glow][j%3];c.fillRect(-46,b.length-24,92,48);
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
  <aside>24　—　Ribband Song</aside>
  <canvas width="1500" height="900" aria-label="Hammer. Drag to change the torque." {@attach stage}></canvas>
  <section><h1>Hammer</h1><p>Drag to change the torque.</p><button onclick={()=>reset()}>Synchronize</button></section>
</main>

<style>
  main {
    --paper:#2425ce; --ink:#fdf9dc; --key:#e4fb51; --on:#0f121a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{padding:clamp(20px,4vw,74px);display:grid;align-content:center;gap:clamp(22px,3.3vw,56px)}
  canvas{display:block;width:100%;min-width:0;height:auto;aspect-ratio:5/3;touch-action:none;cursor:crosshair}
  button{background:var(--key);color:var(--on);white-space:nowrap;border-radius:50px}
  p{margin:0}
  @media(min-width:768px){main{padding-inline:5vw}}
  main{text-align:center}
  section{display:grid;gap:1rem;justify-items:center}
  canvas{border-radius:50%;border:1px solid var(--key)}
  h1{font-size:clamp(3.9rem,10vw,10rem);font-style:italic}
  @media(min-width:900px){main{grid-template-columns:2fr 1fr;align-items:center}aside{grid-column:1/-1}h1{font-size:6.1vw}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
