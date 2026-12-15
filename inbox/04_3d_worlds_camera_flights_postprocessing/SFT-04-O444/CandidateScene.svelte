<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import type { Attachment } from 'svelte/attachments';
  import * as T from 'three';
  const route=[[-3,3,8],[6,3,7],[8,6,-5],[-4,4,-8],[-7,3,-1]].map(([x,y,z])=>new T.Vector3(x,y,z));
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const track=new T.CatmullRomCurve3(route,true);
    const surface=node.getContext('webgl2',{antialias:true});
    if(!surface){node.style.opacity='0';return}
    const gl=surface;
    const r=new T.WebGLRenderer({canvas:node,context:gl});
    r.shadowMap.enabled=true;
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(47,1,.1,120);
    scene.background=new T.Color('#102635');
    scene.fog=new T.Fog('#102635',14,42);
    const sun=new T.DirectionalLight('#ffffde',3.2);
    sun.castShadow=true;
    Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,far:40});
    sun.shadow.normalBias=.023;
    sun.shadow.mapSize.set(1024,1024);
    scene.add(sun,new T.HemisphereLight('#f0f4ff','#405c62',1.58));
    const matte=['#979c9a','#d38738','#fbe0bd','#405c62','#102635'].map(color=>new T.MeshStandardMaterial({color}));
    const shapes=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,24),new T.SphereGeometry(.5,16,12),new T.ConeGeometry(.5,1,6)];
    function place(shape:number,dye:number,x:number,y:number,z:number,w:number,h:number,d:number){
      const prop=new T.Mesh(shapes[shape],matte[dye]);
      prop.position.set(x,y,z);prop.scale.set(w,h,d);
      prop.castShadow=prop.receiveShadow=true;
      scene.add(prop);
      return prop;
    }
    place(0,4,0,-.14,0,45,.28,45);
    for(let k=-3;k<=3;k+=2){
      place(0,0,k,1.71,0,.45,3.42,2.1);
      place(0,1,k,3.34,0,.62,.29,2.52);
    }
    place(0,1,0,3.74,0,7,.55,.46);
    const gates=[-2,0,2].map(x=>place(0,3,x,1.46,0,1.56,2.93,.49));
    for(let i=-15;i<=15;i++)place(0,2,.21*i,.08,.7*Math.cos(41*i),.095,.13,5.2);
    const overhead=new T.Vector3(.3,14.8,1.2);
    function draw(t:number,zoom:number){
      track.getPointAt((.029*t)%1,camera.position);
      camera.position.lerp(overhead,zoom).divideScalar(Math.min(1,camera.aspect*1.35));
      camera.lookAt(0,1.65,0);
      sun.position.set(6*Math.cos(.33*t),8,5+Math.sin(.4*t));
      gates.forEach((g,j)=>{g.position.y=2.21+.67*Math.sin(t*1.5+j*2)})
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
  <header><h1>Sluice</h1><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Plan view</button></header>
  <div><canvas {@attach scene} aria-label="three flood gates lifted by a brass beam"></canvas></div><small>River works</small>
</main>

<style>
  main {--stock:#12131b;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;}
  div {position:relative;min-height:0;min-width:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#fbe0bd,#979c9a 17%,#405c62 35%,#102635 64%)}
  
  h1 {margin:0;font:650 min(18.72vw,13dvh)/1 'Rethink Sans Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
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
