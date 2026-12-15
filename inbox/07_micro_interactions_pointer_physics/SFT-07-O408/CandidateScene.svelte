<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import Matter from 'matter-js';
  import type {Attachment} from 'svelte/attachments';
  let reset = () => {};
  const stage: Attachment<HTMLCanvasElement> = canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    const c = context;
    const paper='#d2d9d2', ink='#131b1d', key='#164351', accent='#c84e32', glow='#f1eed1';
    const {sin, cos, PI} = Math;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let t=0, last=0, frame=0, visible=false;
    let x=500, y=300, pressed=false;
    c.setTransform(1.5,0,0,1.5,0,0);
    const {Engine, Bodies, Body, Composite} = Matter;
    const engine=Engine.create();
    const r=26;
    const rails:number[][]=[];
    const walls=[[500,626,1050,52,0],[500,-26,1050,52,0],[-26,300,52,600,0],[1026,300,52,600,0],...rails];
    const pinned=walls.map(([X,Y,w,h,angle])=>Bodies.rectangle(X,Y,w,h,{isStatic:true,angle}));
    const beads=Array.from({length:16},(_,j)=>{
      const X=86+j*55, Y=146+71*sin(j*.3);
      const options={restitution:0.68,frictionAir:.007,angle:.14*sin(j*77)};
      return Bodies.circle(X,Y,r,options);
    });
    Composite.add(engine.world,[...beads,...pinned]);
    beads.forEach((body,j)=>{
      if (j) Matter.Composite.add(engine.world,Matter.Constraint.create({bodyA:beads[j-1],bodyB:body,length:56,stiffness:.9}));
      if(j===0||j===beads.length-1) Matter.Composite.add(engine.world,Matter.Constraint.create({pointA:{x:j?922:74,y:80},bodyB:body,length:63}));
    });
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
      for(const joint of engine.world.constraints){
        const a=joint.bodyA?.position ?? joint.pointA, b=joint.bodyB?.position ?? joint.pointB;
        c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.strokeStyle=ink;c.lineWidth=3;c.stroke();
      }
      for(const [j,body] of [...beads,...pinned.slice(4)].entries()){
        c.beginPath();
        body.vertices.forEach(p=>c.lineTo(p.x,p.y));
        c.closePath();c.fillStyle=body.isStatic?ink:[key,ink,accent,glow][j%4];c.fill();
        if(body.isStatic) continue;
        c.save();c.translate(body.position.x,body.position.y);c.rotate(body.angle);
        c.fillStyle=paper;c.beginPath();c.arc(-6,-9,7,0,PI*2);c.fill();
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
  <header><small>Material lab 08</small><h1>Rosary</h1></header>
  <canvas width="1500" height="900" aria-label="Rosary. Hold near the chain to nudge it." {@attach stage}></canvas>
  <aside><b>Sora Thread</b><p>Hold near the chain to nudge it.</p><button onclick={()=>reset()}>Swing</button></aside>
</main>

<style>
  main {
    --paper:#d2d9d2; --ink:#131b1d; --key:#164351; --on:#f2f2e6; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{padding:clamp(20px,4vw,74px);display:grid;align-content:center;gap:clamp(22px,3.3vw,56px)}
  canvas{display:block;width:100%;min-width:0;height:auto;aspect-ratio:5/3;touch-action:none;cursor:crosshair}
  button{background:var(--key);color:var(--on);white-space:nowrap;border-radius:.4rem}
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
