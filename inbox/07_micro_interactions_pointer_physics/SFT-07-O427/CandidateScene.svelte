<script lang="ts">
  import '@fontsource-variable/inter';
  import type {Attachment} from 'svelte/attachments';
  let reset = () => {};
  const stage: Attachment<HTMLCanvasElement> = canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    const c = context;
    const paper='#f8f8f4', ink='#07172b', key='#1943b6';
    const {sin, PI} = Math;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let t=0, last=0, frame=0, visible=false;
    let x=500, y=300, pressed=false;
    c.setTransform(1.5,0,0,1.5,0,0);
    const fibers=Array.from({length:1},(_,k)=>Array.from({length:23},(_,j)=>{
      const a=50+j*900/22, b=170+k;
      return {x:a,y:b,px:a,py:b+8*sin(j*.6+k)};
    }));
    reset=()=>{
      for(const strand of fibers) for(const p of strand) p.py=p.y+18;
      refresh();
    };
    function draw(now:number) {
      const dt = last ? Math.min((now-last)/1000,.034) : 1/60;
      last=now;
      t+=dt;
      c.fillStyle=paper;
      c.fillRect(0,0,1000,600);
      for(const [k,strand] of fibers.entries()){
        const end=strand.length-1;
        for(let j=1;j<end;j++){
          const p=strand[j], dx=(p.x-p.px)*.972,dy=(p.y-p.py)*.972;
          p.px=p.x;p.py=p.y;
          p.x+=dx;
          p.y+=dy+dt*dt*(860+960*sin(k*.5+t*2+j*.2));
          if (pressed && Math.abs(j-end*(x-50)/900)<.6) p.y=y;
        }
        for(let pass=0;pass<6;pass++)for(let j=0;j<end;j++){
          const a=strand[j], b=strand[j+1], dx=b.x-a.x,dy=b.y-a.y;
          const correction=.5*(1-914/end/Math.max(.01,Math.hypot(dx,dy)));
          if(j>0){a.x+=dx*correction;a.y+=dy*correction}
          if(j+1<end){b.x-=dx*correction;b.y-=dy*correction}
        }
        c.strokeStyle=key;c.lineWidth=23;
        c.beginPath();for(const p of strand)c.lineTo(p.x,p.y);c.stroke();
        for(const p of strand){c.fillStyle=ink;c.beginPath();c.arc(p.x,p.y,18,0,PI*2);c.fill()}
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
  <aside>27　—　Lima Rush</aside>
  <canvas width="1500" height="900" aria-label="Bungee. Drag a strand to change its tension." {@attach stage}></canvas>
  <section><h1>Bungee</h1><p>Drag a strand to change its tension.</p><button onclick={()=>reset()}>Pluck</button></section>
</main>

<style>
  main {
    --paper:#f8f8f4; --ink:#07172b; --key:#1943b6; --on:#fff9e5; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Inter Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{padding:clamp(20px,4vw,74px);display:grid;align-content:center;gap:clamp(22px,3.3vw,56px)}
  canvas{display:block;width:100%;min-width:0;height:auto;aspect-ratio:5/3;touch-action:none;cursor:crosshair}
  button{background:var(--key);color:var(--on);white-space:nowrap;border-radius:5rem}
  p{margin:0}
  @media(min-width:768px){main{padding-inline:5vw}}
  main{text-align:center}
  section{display:grid;gap:1rem;justify-items:center}
  canvas{border-radius:50%;border:1px solid var(--key)}
  h1{font-size:clamp(3.9rem,10vw,10rem);font-style:italic}
  @media(min-width:900px){main{grid-template-columns:2fr 1fr;align-items:center}aside{grid-column:1/-1}h1{font-size:6.1vw}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
