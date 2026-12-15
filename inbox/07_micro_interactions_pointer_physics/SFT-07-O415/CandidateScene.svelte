<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import type {Attachment} from 'svelte/attachments';
  let reset = () => {};
  const stage: Attachment<HTMLCanvasElement> = canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    const c = context;
    const paper='#dee3eb', ink='#19223a', key='#35386e', accent='#8f94aa', glow='#514eef';
    const {sin} = Math;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let t=0, last=0, frame=0, visible=false;
    let x=500, y=300, pressed=false;
    c.setTransform(1.5,0,0,1.5,0,0);
    const springs=Array.from({length:52},(_,j)=>({q:0,v:240*sin(j)}));
    let direction=1;
    reset=()=>{
      direction*=-1;
      for(const s of springs) s.v+=1100*direction;
      refresh();
    };
    function draw(now:number) {
      const dt = last ? Math.min((now-last)/1000,.034) : 1/60;
      last=now;
      t+=dt;
      c.fillStyle=paper;
      c.fillRect(0,0,1000,600);
      for(const [j,s] of springs.entries()){
        const a=80+j*16;
        const f=Math.exp(-((x-a)**2)/16700);
        const target=direction*(138*sin(t*2.5999999999999996+j*0.27)+f*(y-300)*(pressed?1:.4));
        s.v+=(target-s.q)*dt*152;
        s.v*=Math.exp(-dt*10);
        s.q=media.matches?target:s.q+s.v*dt;
        c.save();c.translate(a,300);c.rotate(s.q*.004);
        const g=c.createLinearGradient(0,-230,0,230);
        g.addColorStop(0,key);g.addColorStop(.25,ink);g.addColorStop(.64,accent);g.addColorStop(.87,glow);g.addColorStop(1,key);
        c.fillStyle=g;c.fillRect(-6,-230,12,460);c.restore();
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
  <header><strong>Glossa Optik</strong>　Field notes</header>
  <figure><canvas width="1500" height="900" aria-label="Strain. Drag to bend the ribs." {@attach stage}></canvas><figcaption>15　/　Strain</figcaption></figure>
  <article><h1>Strain</h1><p>Drag to bend the ribs.</p><button onclick={()=>reset()}>Reverse pulse</button></article>
</main>

<style>
  main {
    --paper:#dee3eb; --ink:#19223a; --key:#35386e; --on:#f3f7ff; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{padding:clamp(20px,4vw,74px);display:grid;align-content:center;gap:clamp(22px,3.3vw,56px)}
  canvas{display:block;width:100%;min-width:0;height:auto;aspect-ratio:5/3;touch-action:none;cursor:crosshair}
  button{background:var(--key);color:var(--on);white-space:nowrap;border-radius:.1em}
  p{margin:0}
  @media(min-width:768px){main{padding-inline:5vw}}
  figure{margin:0}
  figcaption{font:500 .82em monospace;letter-spacing:.12em;margin-top:1rem}
  article{display:grid;gap:1rem;justify-items:start}
  canvas{outline:2px solid var(--key);outline-offset:5px}
  h1{font-size:clamp(3.6rem,10vw,10rem)}
  @media(min-width:900px){article{display:flex;align-items:center;justify-content:space-between}figure{width:min(100%,94dvh);margin:auto}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
