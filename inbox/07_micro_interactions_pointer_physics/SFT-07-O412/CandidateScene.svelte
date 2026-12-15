<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import type {Attachment} from 'svelte/attachments';
  let reset = () => {};
  const stage: Attachment<HTMLCanvasElement> = canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    const c = context;
    const paper='#252320', ink='#eadfcd', key='#e7b870', accent='#46433b';
    const {sin} = Math;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let t=0, last=0, frame=0, visible=false;
    let x=500, y=300, pressed=false;
    c.setTransform(1.5,0,0,1.5,0,0);
    const springs=Array.from({length:24},(_,j)=>({q:0,v:240*sin(j)}));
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
        const a=370;
        const f=Math.exp(-((x-(a+20*j))**2)/8600);
        const target=direction*(155*sin(t*1.7+j*0.32)+f*(y-300)*(pressed?1:.4));
        s.v+=(target-s.q)*dt*89;
        s.v*=Math.exp(-dt*7);
        s.q=media.matches?target:s.q+s.v*dt;
        c.save();c.translate(185,504);c.rotate(-1.38+j*.054+.00135*s.q);
        c.fillStyle=j%2?key:accent;c.strokeStyle=ink;
        c.fillRect(0,-13,530+7*j,24);c.strokeRect(0,-13,530+7*j,24);c.restore();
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
  <header>Morrow Build　/　12</header>
  <h1>Fan</h1>
  <canvas width="1500" height="900" aria-label="Fan. Drag to bend the fan." {@attach stage}></canvas>
  <footer><p>Drag to bend the fan.</p><button onclick={()=>reset()}>Reverse pulse</button></footer>
</main>

<style>
  main {
    --paper:#252320; --ink:#eadfcd; --key:#e7b870; --on:#28221b; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Rethink Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{padding:clamp(20px,4vw,74px);display:grid;align-content:center;gap:clamp(22px,3.3vw,56px)}
  canvas{display:block;width:100%;min-width:0;height:auto;aspect-ratio:5/3;touch-action:none;cursor:crosshair}
  button{background:var(--key);color:var(--on);white-space:nowrap;border-radius:5rem}
  p{margin:0}
  @media(min-width:768px){main{padding-inline:5vw}}
  header{letter-spacing:.13em;text-transform:uppercase;font-size:.82em}
  footer{display:flex;justify-content:space-between;align-items:center;gap:.75rem}
  canvas{border-block:1px solid var(--line)}
  h1{font-size:clamp(3.6rem,11vw,11rem)}
  @media(min-width:900px){main{grid-template-columns:1fr 1.7fr;align-items:center}header{grid-column:1/-1}canvas{grid-row:2/4;grid-column:2}footer{flex-wrap:wrap}h1{font-size:6.4vw}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
