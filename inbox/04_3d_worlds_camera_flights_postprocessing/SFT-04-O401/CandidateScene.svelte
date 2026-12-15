<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import type { Attachment } from 'svelte/attachments';
  import * as T from 'three';
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const surface=node.getContext('webgl2',{antialias:true});
    if(!surface){node.style.opacity='0';return}
    const gl=surface;
    const view=new T.WebGLRenderer({canvas:node,context:gl,antialias:true});
    const world=new T.Scene(), lens=new T.PerspectiveCamera(64,1,.1,180);
    world.background=new T.Color('#222529');
    world.fog=new T.FogExp2('#222529',0.018);
    const key=new T.DirectionalLight('#fff7e7',3.8), edge=new T.DirectionalLight('#fce3a6',4.3);
    key.position.set(-4,8,5); edge.position.set(5,3,-5);
    world.add(key,edge,new T.HemisphereLight('#f1f3ff','#63757f',1.45));
    const clay=new T.MeshStandardMaterial({metalness:0.32,roughness:0.49,side:T.DoubleSide});
    const palette=['#d59341','#aa6d44','#fce3a6','#63757f'].map(h=>new T.Color(h));
    const count=138, pose=new T.Object3D();
    const forms=[new T.BoxGeometry()].map(shape=>{
      const part=new T.InstancedMesh(shape,clay,count);
      part.frustumCulled=false;
      world.add(part);
      return part;
    });
    const {sin,cos}=Math;
    let fit=1;
    function draw(time:number,zoom:number) {
      const t=time+0.430;
      lens.position.set(1.35*sin(t*.46),-.28+.65*cos(t*.52),7.2+1.3*cos(t*.41)).multiplyScalar((1-.32*zoom)/fit);
      lens.lookAt(0,0,-11);
      world.rotation.y=0;
      for (const part of forms) part.count=0;
      for (let i=0;i<count;i++) {
        const row=Math.floor(i/6), panel=i%6,z=5-row*1.36;
        const width=3+.75*cos(.44*row+.63*t);
        pose.position.set(panel<2?(panel?width:-width):0,panel<2?0:panel===2?3.2:panel===3?-3.13:2.9,z);
        pose.scale.set(panel<2?.4:panel===5?1:width*2+.4,panel<2?6.4:panel===4?.06:.42,panel===3?1.31:panel===4?.58:.45);
        pose.rotation.z=panel===3?0:.04*sin(row*.45+t);
        const pigment=panel<3?row%3?0:1:panel===4?2:3;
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
  <canvas {@attach scene} aria-label="a procession of brass arches over a tiled floor"></canvas>
  <header><small>The long hall</small><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Close view</button></header><h1>ARCHIVOLT</h1>
</main>

<style>
  main {--stock:#222529;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;z-index:-2}
  main {background:radial-gradient(ellipse at 64% 63%,#fce3a6,#d59341 17%,#63757f 35%,#222529 64%)}
  main::before {content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(to top,#12131bee,transparent 34%,transparent 76%,#12131bbb)}
  h1 {margin:0;font:650 min(12.48vw,13dvh)/1 'Rethink Sans Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:2px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  header {display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid; padding-bottom:10px}
  h1 {position:absolute;bottom:4%;left:5%}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(12.48vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
