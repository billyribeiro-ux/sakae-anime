<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import Matter from 'matter-js';
  import type {Attachment} from 'svelte/attachments';
  let reset = () => {};
  const stage: Attachment<HTMLCanvasElement> = canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    const c = context;
    const paper='#dee3eb', ink='#19223a', key='#35386e', accent='#8f94aa', glow='#514eef';
    const {sin, cos} = Math;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let t=0, last=0, frame=0, visible=false;
    let x=500, y=300, pressed=false;
    c.setTransform(1.5,0,0,1.5,0,0);
    const {Engine, Bodies, Body, Composite} = Matter;
    const engine=Engine.create();
    const r=18;
    const rails:number[][]=[[607,490,330,18,.33]];
    const walls=[[500,626,1050,52,0],[500,-26,1050,52,0],[-26,300,52,600,0],[1026,300,52,600,0],...rails];
    const pinned=walls.map(([X,Y,w,h,angle])=>Bodies.rectangle(X,Y,w,h,{isStatic:true,angle}));
    const beads=Array.from({length:45},(_,j)=>{
      const X=125+j%11*72, Y=40+Math.floor(j/11)*55;
      const options={restitution:0.91,frictionAir:.007,angle:.14*sin(j*77)};
      return Bodies.circle(X,Y,r,options);
    });
    Composite.add(engine.world,[...beads,...pinned]);

    function scatter(){
      beads.forEach((body,j)=>Body.setVelocity(body,{x:7*sin(17*j+t),y:-8-3*cos(j+t)}));
      if (media.matches) for (let k=0;k<9;k++) Engine.update(engine,1000/60);
      refresh();
    }
    reset=scatter;
    beads.forEach((body,j)=>Body.setVelocity(body,{x:6*sin(j*34),y:4*cos(j*7)}));

    function draw(now:number) {
      const dt = last ? Math.min((now-last)/1000,.034) : 1/60;
      last=now;
      t+=dt;
      c.fillStyle=paper;
      c.fillRect(0,0,1000,600);
      if (!media.matches || pressed) {
        for(const body of beads){
          const dx=body.position.x-x, dy=body.position.y-y;
          const distance=Math.hypot(dx,dy);
          if (distance<200 && distance<(pressed?200:120)) {
            const force=.00006*body.mass*(1-distance/200);
            Body.applyForce(body,body.position,{x:dx*force,y:dy*force});
          }
        }
        Engine.update(engine,Math.min(1000*dt,1000/60));
      }

      for(const [j,body] of [...beads,...pinned.slice(4)].entries()){
        c.beginPath();
        body.vertices.forEach(p=>c.lineTo(p.x,p.y));
        c.closePath();c.fillStyle=body.isStatic?ink:[key,ink,accent,glow][j%4];c.fill();
        if(body.isStatic) continue;
        c.save();c.translate(body.position.x,body.position.y);c.rotate(body.angle);
        const g=c.createRadialGradient(-7,-8,1,0,0,r);
        g.addColorStop(0,ink);g.addColorStop(.4,key);g.addColorStop(.7,accent);g.addColorStop(1,glow);
        c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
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
      if (media.matches && pressed) refresh();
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
      Composite.clear(engine.world,false); Engine.clear(engine);
    };
  };
</script>

<main>
  <header><small>Field notes 05</small><h1>Mercury</h1></header>
  <canvas width="1500" height="900" aria-label="Mercury. Move the pointer to repel the droplets." {@attach stage}></canvas>
  <aside><b>Melt Lens</b><p>Move the pointer to repel the droplets.</p><button onclick={()=>reset()}>Launch</button></aside>
</main>

<style>
  main {
    --paper:#dee3eb; --ink:#19223a; --key:#35386e; --on:#f3f7ff; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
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
  header{display:grid;gap:.8rem}
  small{font:600 1em monospace;text-transform:uppercase;letter-spacing:.2em}
  aside{display:grid;gap:1rem;justify-items:start}
  canvas{background:var(--paper)}
  main{background:var(--soft)}
  @media(min-width:900px){main{grid-template-columns:1.55fr 1fr;align-items:center}canvas{grid-column:1;grid-row:1/3}h1{font-size:6.1vw}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
