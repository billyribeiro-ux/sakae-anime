<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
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
    world.background=new T.Color('#0b1522');
    world.fog=new T.FogExp2('#0b1522',0.018);
    const key=new T.DirectionalLight('#fff7e7',3.8), edge=new T.DirectionalLight('#f3fafe',4.3);
    key.position.set(-4,8,5); edge.position.set(5,3,-5);
    world.add(key,edge,new T.HemisphereLight('#f1f3ff','#233c58',1.45));
    const clay=new T.MeshStandardMaterial({metalness:0.54,roughness:0.26,side:T.DoubleSide});
    const palette=['#1c74ef','#ea752d','#f3fafe','#233c58'].map(h=>new T.Color(h));
    const count=20, pose=new T.Object3D();
    const forms=[new T.TorusGeometry(1,.035,8,64), new T.SphereGeometry(1,20,16)].map(shape=>{
      const part=new T.InstancedMesh(shape,clay,count);
      part.frustumCulled=false;
      world.add(part);
      return part;
    });
    const {sin,cos}=Math;
    let fit=1;
    function draw(time:number,zoom:number) {
      const t=time+0.643;
      lens.position.set(4,1,9).multiplyScalar((1-.32*zoom)/fit);
      lens.lookAt(0,0,0);
      world.rotation.y=.22*t;
      for (const part of forms) part.count=0;
      for (let i=0;i<count;i++) {
        const u=i/(count-1);
        const piece=i%2,j=Math.floor(i/2),v=j*.29;
        const radius=.92+j*.23, phase=2.2*j+t*(.6+u*.45);
        pose.rotation.set(1.1*sin(v),v,.42*j);
        pose.position.set(0,0,0);
        if (piece) pose.position.set(radius*cos(phase),radius*sin(phase),0).applyEuler(pose.rotation);
        pose.scale.setScalar(piece?(j%3?.21:.37):radius);
        const pigment=piece?1:j%3?0:2;
        pose.updateMatrix();
        const batch=forms[piece], slot=batch.count++;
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
      fit=Math.max(.48,Math.min(1,w*1.25/h));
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
  <header><h1>Transit</h1><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Close view</button></header>
  <div><canvas {@attach scene} aria-label="a constellation of enamel satellites tracing intersecting ellipses"></canvas></div><small>Low orbit</small>
</main>

<style>
  main {--stock:#12131b;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;}
  div {position:relative;min-height:0;min-width:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#f3fafe,#1c74ef 17%,#233c58 35%,#0b1522 64%)}
  
  h1 {margin:0;font:650 min(17.68vw,13dvh)/1 'Jetbrains Mono Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:2px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  main {display:grid;grid-template-rows:auto 1fr auto;gap:3dvh}
  header {display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}
  div {border-radius:3px} small{text-align:right}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(11.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} div {border-radius:3dvh}}
</style>
