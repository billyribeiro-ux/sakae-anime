<script lang="ts">
  import '@fontsource-variable/archivo';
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
    world.background=new T.Color('#dfded6');
    world.fog=new T.FogExp2('#dfded6',0.009);
    const key=new T.DirectionalLight('#fff7e7',3.8), edge=new T.DirectionalLight('#1b1b24',4.3);
    key.position.set(-4,8,5); edge.position.set(5,3,-5);
    world.add(key,edge,new T.HemisphereLight('#f1f3ff','#20319a',1.45));
    const clay=new T.MeshStandardMaterial({metalness:0.32,roughness:0.49,side:T.DoubleSide});
    const palette=['#e53922','#eeac22','#1b1b24','#20319a'].map(h=>new T.Color(h));
    const count=841, pose=new T.Object3D();
    const forms=[new T.BoxGeometry()].map(shape=>{
      const part=new T.InstancedMesh(shape,clay,count);
      part.frustumCulled=false;
      world.add(part);
      return part;
    });
    const {sin,cos}=Math;
    let fit=1;
    function draw(time:number,zoom:number) {
      const t=time+0.572;
      lens.position.set(7,8,7).multiplyScalar((1-.32*zoom)/fit);
      lens.lookAt(0,0,0);
      world.rotation.y=.23*sin(t*.45);
      for (const part of forms) part.count=0;
      for (let i=0;i<count;i++) {
        const u=i/(count-1);
        const x=(i%29-14)*.24,z=(Math.floor(i/29)-14)*.24;
        const h=1.55+.8*sin(1.9*x+t)*cos(z*1.47)+.65*cos(2*z+.72*t+u);
        pose.position.set(x,h/2-.7,z);
        pose.scale.set(.226,h,.226);
        const pigment=h>2.38?0:h>1.7?1:h<1.26?2:3;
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
  <div><canvas {@attach scene} aria-label="an undulating canyon of colored extrusions"></canvas></div>
  <footer><h1>CADENCE</h1><span><small>Acoustic architecture</small><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Close view</button></span></footer>
</main>

<style>
  main {--stock:#dfded6;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#191815;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;z-index:-2}
  div {position:absolute;inset:0;z-index:-2;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#1b1b24,#e53922 17%,#20319a 35%,#dfded6 64%)}
  main::before {content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(to top,#f7f4e9ee,transparent 34%,transparent 76%,#f7f4e9bb)}
  h1 {margin:0;font:650 min(16.04vw,13dvh)/1 'Archivo Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#191815;color:#f7f4e9}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  footer {display:flex;align-items:end;justify-content:space-between;gap:3dvh;flex-wrap:wrap;position:absolute;inset:auto 5% 5%}
  span {display:flex;align-items:center;gap:2vw}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(14.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
