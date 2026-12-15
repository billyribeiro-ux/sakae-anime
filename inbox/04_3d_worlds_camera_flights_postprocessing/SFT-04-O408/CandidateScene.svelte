<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type { Attachment } from 'svelte/attachments';
  import * as T from 'three';
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const surface=node.getContext('webgl2',{antialias:true});
    if(!surface){node.style.opacity='0';return}
    const gl=surface;
    const view=new T.WebGLRenderer({canvas:node,context:gl,antialias:true});
    const world=new T.Scene(), lens=new T.PerspectiveCamera(42,1,.1,180);
    world.background=new T.Color('#140d27');
    world.fog=new T.FogExp2('#140d27',0.018);
    const key=new T.DirectionalLight('#fff7e7',3.8), edge=new T.DirectionalLight('#f1dbe3',4.3);
    key.position.set(-4,8,5); edge.position.set(5,3,-5);
    world.add(key,edge,new T.HemisphereLight('#f1f3ff','#5e4296',1.45));
    const clay=new T.MeshStandardMaterial({metalness:0.7,roughness:0.26,side:T.DoubleSide});
    const palette=['#b4a7ee','#f6a588','#f1dbe3','#5e4296'].map(h=>new T.Color(h));
    const count=500, pose=new T.Object3D();
    const forms=[new T.BoxGeometry()].map(shape=>{
      const part=new T.InstancedMesh(shape,clay,count);
      part.frustumCulled=false;
      world.add(part);
      return part;
    });
    const {PI,sin,cos}=Math;
    let fit=1;
    function draw(time:number,zoom:number) {
      const t=time+0.927;
      lens.position.set(6,5,6).multiplyScalar((1-.32*zoom)/fit);
      lens.lookAt(0,0,0);
      world.rotation.y=.41*t;
      for (const part of forms) part.count=0;
      for (let i=0;i<count;i++) {
        const u=i/(count-1);
        const theta=u*2*PI, radius=2.3+.27*cos(4*theta+t);
        pose.position.set(radius*sin(theta),.56*sin(3*theta+t),radius*cos(theta));
        pose.rotation.set(theta*.5+.55*t,theta,.28*cos(3*theta+t),'YXZ');
        pose.scale.set(.036,2.22,.064);
        const pigment=u<.12?1:i%8?0:2;
        pose.updateMatrix();
        const batch=forms[0], slot=batch.count++;
        batch.setMatrixAt(slot,pose.matrix);
        batch.setColorAt(slot,palette[pigment]);
      }
      for(const part of forms) {
        part.instanceMatrix.needsUpdate=true;
        if (part.instanceColor) part.instanceColor.needsUpdate=true;
      }
      view.render(world,lens);
    }
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    let active = false, frame = 0, before = 0, seconds = 0, zoom = 0, target = 0;
    function tick(now: number) {
      const dt = before ? Math.min(.05,(now-before)/1000) : 0;
      before = now;
      seconds += dt;
      zoom += (target-zoom)*(quiet.matches ? 1 : 1-Math.exp(-6*dt));
      draw(seconds,zoom);
      if (!quiet.matches) frame=requestAnimationFrame(tick);
    }
    function wake() {
      cancelAnimationFrame(frame);
      before=0;
      if (active && !document.hidden && !gl.isContextLost()) tick(0);
    }
    function measure() {
      const w=node.clientWidth,h=node.clientHeight;
      if (!w || !h) return;
      const density=Math.min(devicePixelRatio,1.6,1320/Math.max(w,h));
      view.setSize(w*density,h*density,false);
      fit=Math.max(.48,Math.min(1,w/h));
      lens.aspect=w/h; lens.updateProjectionMatrix();
      wake();
    }
    const ro = new ResizeObserver(measure);
    const io = new IntersectionObserver(([entry])=>{active=entry.isIntersecting;wake()});
    const events = new AbortController(), options={signal:events.signal};
    quiet.addEventListener('change',wake,options);
    document.addEventListener('visibilitychange',wake,options);
    node.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);node.style.opacity='0'},options);
    move = value=>{target=Number(value);wake()};
    measure(); ro.observe(node); io.observe(node);
    return ()=>{
      cancelAnimationFrame(frame); events.abort(); ro.disconnect(); io.disconnect();
      move=()=>{};
      for (const p of forms) {p.geometry.dispose();p.dispose()}
      clay.dispose();view.dispose();view.forceContextLoss();
    };
  };
</script>

<main>
  <header><small>Woven surface</small><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Close view</button></header>
  <figure><canvas {@attach scene} aria-label="a liquid satin ribbon whose pleats wind through a loop"></canvas><figcaption><h1>SILK ROAD</h1></figcaption></figure>
</main>

<style>
  main {--stock:#12131b;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;}
  figure {position:relative;min-height:0;min-width:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#f1dbe3,#b4a7ee 17%,#5e4296 35%,#140d27 64%)}
  
  h1 {margin:0;font:650 min(12.48vw,13dvh)/1 'Space Grotesk Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  main {display:grid;grid-template-rows:auto 1fr;gap:2dvh}
  header {display:flex;justify-content:space-between;align-items:center}
  figcaption {position:absolute;bottom:0;left:0;background:var(--stock);padding:2dvh 3vw 0 0}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(12.48vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
