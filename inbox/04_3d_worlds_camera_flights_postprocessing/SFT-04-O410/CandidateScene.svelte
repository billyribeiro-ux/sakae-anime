<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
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
    world.background=new T.Color('#17071a');
    world.fog=new T.FogExp2('#17071a',0.018);
    const key=new T.DirectionalLight('#fff7e7',3.8), edge=new T.DirectionalLight('#ffe386',4.3);
    key.position.set(-4,8,5); edge.position.set(5,3,-5);
    world.add(key,edge,new T.HemisphereLight('#f1f3ff','#532b70',1.45));
    const clay=new T.MeshStandardMaterial({metalness:0.32,roughness:0.49,side:T.DoubleSide});
    const palette=['#fb376a','#5d3dff','#ffe386','#532b70'].map(h=>new T.Color(h));
    const count=64, pose=new T.Object3D();
    const forms=[new T.TorusGeometry(1,.035,8,64)].map(shape=>{
      const part=new T.InstancedMesh(shape,clay,count);
      part.frustumCulled=false;
      world.add(part);
      return part;
    });
    const {PI,sin,cos}=Math;
    let fit=1;
    function draw(time:number,zoom:number) {
      const t=time+1.069;
      lens.position.set(6,3,9).multiplyScalar((1-.32*zoom)/fit);
      lens.lookAt(0,0,0);
      world.rotation.y=.34*t;
      for (const part of forms) part.count=0;
      for (let i=0;i<count;i++) {
        const u=i/(count-1);
        const r=2.65*Math.sqrt(Math.max(.001,1-(2*u-1)**2));
        pose.position.set(.36*cos(6*u+t),5*u-2.5,0);
        pose.scale.set(r,r*(1+.35*sin(u*7+t)),.3);
        pose.rotation.set(PI/2+.48*cos(t*.69+u*5),u*PI,.21*sin(t+u*3));
        const pigment=i%9===0?2:i<34?0:1;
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
  <small>Afterimage</small><div><canvas {@attach scene} aria-label="a levitating sphere made of chromatic wires"></canvas></div>
  <footer><h1>RIPPLE</h1><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Close view</button></footer>
</main>

<style>
  main {--stock:#12131b;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;}
  div {position:relative;min-height:0;min-width:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#ffe386,#fb376a 17%,#532b70 35%,#17071a 64%)}
  
  h1 {margin:0;font:650 min(18.72vw,13dvh)/1 'Bricolage Grotesque Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:2px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  main {display:grid;grid-template-rows:auto 1fr auto;gap:3dvh}
  footer {display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.5dvh}
  div {clip-path:polygon(0 0,100% 0,100% 90%,94% 100%,0 100%)}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(11.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} main {padding-inline:9vw}}
</style>
