<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type { Attachment } from 'svelte/attachments';
  import * as T from 'three';
  const route=[[6,9,9],[10,6,-2],[-5,10,-8],[-8,6,6]].map(([x,y,z])=>new T.Vector3(x,y,z));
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
    scene.background=new T.Color('#e4dfbb');
    scene.fog=new T.Fog('#e4dfbb',14,42);
    const sun=new T.DirectionalLight('#ffffde',3.2);
    sun.castShadow=true;
    Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,far:40});
    sun.shadow.normalBias=.023;
    sun.shadow.mapSize.set(1024,1024);
    scene.add(sun,new T.HemisphereLight('#f0f4ff','#64692e',1.58));
    const matte=['#0f573d','#a9b347','#e58352','#64692e','#e4dfbb'].map(color=>new T.MeshStandardMaterial({color}));
    const shapes=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,24),new T.SphereGeometry(.5,16,12),new T.ConeGeometry(.5,1,6)];
    function place(shape:number,dye:number,x:number,y:number,z:number,w:number,h:number,d:number){
      const prop=new T.Mesh(shapes[shape],matte[dye]);
      prop.position.set(x,y,z);prop.scale.set(w,h,d);
      prop.castShadow=prop.receiveShadow=true;
      scene.add(prop);
      return prop;
    }
    place(0,4,0,-.14,0,45,.28,45);
    for(let j=0;j<15;j++){
      const z=j*.6-4.2,x=Math.sin(z);
      place(0,3,x,.07,z,1.1,.12,.62);
      for(let k of [-1,1]){
        const h=1.2+.96*Math.cos(j*71+k),p=x+k*(1.2+Math.sin(5*j)*.19);
        place(1,1,p,.36,z,.16,.7,.16);
        place(3,k===1?0:1,p,.53+h/2,z,.99,h,.99);
        place(3,0,p+k*1.25,.75,z+.16,1.14,1.5,1.14);
      }
    }
    const skiff=place(0,2,0,.24,0,.3,.24,.69);
    const overhead=new T.Vector3(.3,14.8,1.2);
    function draw(t:number,zoom:number){
      track.getPointAt((.029*t)%1,camera.position);
      camera.position.lerp(overhead,zoom).divideScalar(Math.min(1,camera.aspect*1.35));
      camera.lookAt(0,.4,0);
      sun.position.set(6*Math.cos(.33*t),8,5+Math.sin(.4*t));
      skiff.position.z=3.6*Math.sin(.53*t);skiff.position.x=Math.sin(skiff.position.z);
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
  <header><small>Field notes</small><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Plan view</button></header>
  <figure><canvas {@attach scene} aria-label="a pocket conifer forest cut by a winding river"></canvas><figcaption><h1>Vale</h1></figcaption></figure>
</main>

<style>
  main {--stock:#f7f4e9;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#191815;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;}
  figure {position:relative;min-height:0;min-width:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#e58352,#0f573d 17%,#64692e 35%,#e4dfbb 64%)}
  
  h1 {margin:0;font:500 min(20.00vw,13dvh)/1 'Fraunces Variable',serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#191815;color:#f7f4e9}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  main {display:grid;grid-template-rows:auto 1fr;gap:2dvh}
  header {display:flex;justify-content:space-between;align-items:center}
  figcaption {position:absolute;bottom:0;left:0;background:var(--stock);padding:2dvh 3vw 0 0}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(14.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
