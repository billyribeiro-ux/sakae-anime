<script lang="ts">
  import '@fontsource-variable/archivo';
  import Matter from 'matter-js';
  import type {Attachment} from 'svelte/attachments';
  let reset = () => {};
  const stage: Attachment<HTMLCanvasElement> = canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    const c = context;
    const paper='#1a1919', ink='#f6f4ec', key='#eef654', accent='#5e51e1', glow='#f35a33';
    const {sin, cos} = Math;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let t=0, last=0, frame=0, visible=false;
    let x=500, y=300, pressed=false;
    c.setTransform(1.5,0,0,1.5,0,0);
    const {Engine, Bodies, Body, Composite} = Matter;
    const engine=Engine.create();
    const r=42;
    const rails:number[][]=[];
    const walls=[[500,626,1050,52,0],[500,-26,1050,52,0],[-26,300,52,600,0],[1026,300,52,600,0],...rails];
    const pinned=walls.map(([X,Y,w,h,angle])=>Bodies.rectangle(X,Y,w,h,{isStatic:true,angle}));
    const beads=Array.from({length:21},(_,j)=>{
      const X=140+j%7*120, Y=65+Math.floor(j/7)*100;
      const options={restitution:0.66,frictionAir:.007,angle:.14*sin(j*77)};
      return Bodies.rectangle(X,Y,r*1.96,r*1.96,options);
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
          if (distance<200 && pressed) {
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
        c.fillStyle=paper;c.textAlign="center";c.font="900 63px sans-serif";
        c.fillText("ABCDEFGHIJKLMNOPQRSTUVWXYZ"[j],0,23);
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
  <nav>Carga Form <span>Material lab 03</span></nav>
  <h1>Blocks</h1>
  <div><canvas width="1500" height="900" aria-label="Blocks. Press among the letters to send them flying." {@attach stage}></canvas></div>
  <section><p>Press among the letters to send them flying.</p><button onclick={()=>reset()}>Remix</button></section>
</main>

<style>
  main {
    --paper:#1a1919; --ink:#f6f4ec; --key:#eef654; --on:#1a1616; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  button{background:var(--key);color:var(--on);white-space:nowrap;border-radius:.4rem}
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
