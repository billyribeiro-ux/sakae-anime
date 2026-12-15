<script lang="ts">
  import '@fontsource-variable/unbounded';
  import type { Attachment } from 'svelte/attachments';
  import * as T from 'three';
  const route=[[8,5,8],[0,3,11],[-8,6,8],[-10,4,-4],[3,8,-9],[9,9,-2]].map(([x,y,z])=>new T.Vector3(x,y,z));
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const track=new T.CatmullRomCurve3(route,true);
    const surface=node.getContext('webgl2',{antialias:true});
    if(!surface){node.style.opacity='0';return}
    const gl=surface;
    const r=new T.WebGLRenderer({canvas:node,context:gl});
    r.shadowMap.enabled=true;
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.1,120);
    scene.background=new T.Color('#181715');
    scene.fog=new T.Fog('#181715',14,42);
    const sun=new T.DirectionalLight('#ffffde',3.2);
    sun.castShadow=true;
    Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,far:40});
    sun.shadow.normalBias=.023;
    sun.shadow.mapSize.set(1024,1024);
    scene.add(sun,new T.HemisphereLight('#f0f4ff','#41393c',1.58));
    const matte=['#f9e336','#f2400e','#f7eed7','#41393c','#181715'].map(color=>new T.MeshStandardMaterial({color}));
    const shapes=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,24),new T.SphereGeometry(.5,16,12),new T.ConeGeometry(.5,1,6)];
    function place(shape:number,dye:number,x:number,y:number,z:number,w:number,h:number,d:number){
      const prop=new T.Mesh(shapes[shape],matte[dye]);
      prop.position.set(x,y,z);prop.scale.set(w,h,d);
      prop.castShadow=prop.receiveShadow=true;
      scene.add(prop);
      return prop;
    }
    place(0,4,0,-.14,0,45,.28,45);
    for (const x of [-2,2]){
      place(0,3,x,2,0,.63,4,2.8);
      place(1,2,x,2,1.7,.36,4,.36);
    }
    place(0,0,0,4.2,0,5,.62,3.93);
    for(let i=-5;i<=5;i++)place(1,3,0,.57,.6*i,.54,3.4,.54).rotation.z=Math.PI/2;
    const tool=place(0,1,0,2.55,0,3.28,.94,2.96);
    const post=place(1,2,0,3.3,0,1.48,2.31,1.48);
    const overhead=new T.Vector3(.3,14.8,1.2);
    function draw(t:number,zoom:number){
      track.getPointAt((.029*t)%1,camera.position);
      camera.position.lerp(overhead,zoom).divideScalar(Math.min(1,camera.aspect*1.35));
      camera.lookAt(0,2,0);
      sun.position.set(6*Math.cos(.33*t),8,5+Math.sin(.4*t));
      tool.position.y=2.14+.78*Math.cos(2*t);post.position.y=tool.position.y+1;
      r.render(scene,camera);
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
      const density=Math.min(devicePixelRatio,1.6,1180/Math.max(w,h));
      r.setSize(w*density,h*density,false);camera.aspect=w/h;camera.updateProjectionMatrix();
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
      for(const asset of [...shapes,...matte]) asset.dispose();
      sun.shadow.dispose();r.dispose();r.forceContextLoss();
    };
  };
</script>

<main>
  <canvas {@attach scene} aria-label="a mechanical press with a moving platen and exposed rollers"></canvas>
  <section><small>Press shop</small><h1>SMITHY</h1></section><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Plan view</button>
</main>

<style>
  main {--stock:#181715;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;z-index:-2}
  main {background:radial-gradient(ellipse at 64% 63%,#f7eed7,#f9e336 17%,#41393c 35%,#181715 64%)}
  main::before {content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(to top,#12131bee,transparent 34%,transparent 76%,#12131bbb)}
  h1 {margin:0;font:700 min(14.48vw,13dvh)/1 'Unbounded Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  section {text-align:center;display:grid;gap:1.5dvh}
  button {position:absolute;bottom:5%;left:50%;transform:translateX(-50%)}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(14.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
