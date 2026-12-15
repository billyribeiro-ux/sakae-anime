<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import type { Attachment } from 'svelte/attachments';
  import * as T from 'three';
  const pigment=['#1c74ef','#ea752d','#f3fafe','#233c58'];
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const surface=node.getContext('webgl2',{antialias:true});
    if(!surface){node.style.opacity='0';return}
    const gl=surface;
    const renderer=new T.WebGLRenderer({canvas:node,context:gl});
    const stage=new T.Scene(),eye=new T.PerspectiveCamera(40,1,.1,100);
    stage.background=new T.Color('#0b1522');
    const softbox=new T.DirectionalLight('#fff1db',3.9), rim=new T.DirectionalLight('#f3fafe',3.5);
    softbox.position.set(3,7,5);rim.position.set(-4,1,-2);
    stage.add(softbox,rim,new T.HemisphereLight('#fff','#695441',1.1));
    const width=80, height=48;
    const skin=new T.PlaneGeometry(1,1,width,height);
    const vertices=skin.getAttribute('position');
    const colors=new Float32Array(vertices.count*3);
    const dyes=pigment.map(s=>new T.Color(s));
    const {cos,sin,PI}=Math;
    for(let i=0;i<vertices.count;i++){
      const a=i%(width+1)/width,b=Math.floor(i/(width+1))/height;
      dyes[b<.32?0:b<.69?1:a>.75?3:2].toArray(colors,i*3);
    }
    skin.setAttribute('color',new T.BufferAttribute(colors,3));
    const glaze=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,metalness:.06,roughness:.56,wireframe:true});
    const model=new T.Mesh(skin,glaze);
    model.frustumCulled=false;
    stage.add(model);
    const look=new T.Vector3();
    function draw(t:number,zoom:number){
      for(let i=0;i<vertices.count;i++){
        const u=i%(width+1)/width,v=Math.floor(i/(width+1))/height;
        const x=u*9-4.5,z=v*7-3.5,r=Math.hypot(x,z);
        const h=1.6*cos(3*r-1.6*t)/(1+.54*r)+sin(.7*x+t*.6);
        vertices.setXYZ(i,x,h,z);
      }
      vertices.needsUpdate=true;
      skin.computeVertexNormals();
      eye.position.set(7.8,4,7).lerp(look.set(.4,10.8,.8),zoom).divideScalar(Math.min(1,eye.aspect*1.21));
      eye.lookAt(0,0,0);
      renderer.render(stage,eye);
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
      const density=Math.min(devicePixelRatio,1.6,1400/Math.max(w,h));
      renderer.setSize(w*density,h*density,false);
      eye.aspect=w/h;eye.updateProjectionMatrix();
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
      skin.dispose();glaze.dispose();renderer.dispose();renderer.forceContextLoss();
    };
  };
</script>

<main>
  <figure><canvas {@attach scene} aria-label="a mesh of concentric seismic fronts crossing a ridge"></canvas></figure>
  <header><h1>Echoes</h1><small>Topography</small></header><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Overhead</button>
</main>

<style>
  main {--stock:#0b1522;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;z-index:-2}
  figure {position:absolute;inset:0;z-index:-2;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#f3fafe,#1c74ef 17%,#233c58 35%,#0b1522 64%)}
  main::before {content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(to bottom,#12131bee,transparent 34%,transparent 76%,#12131bbb)}
  h1 {margin:0;font:650 min(20.00vw,13dvh)/1 'Jetbrains Mono Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  header {display:grid;gap:2dvh}
  button {position:absolute;bottom:4%;right:5%}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(14.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
