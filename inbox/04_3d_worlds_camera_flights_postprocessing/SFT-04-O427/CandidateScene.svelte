<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import type { Attachment } from 'svelte/attachments';
  import * as T from 'three';
  const pigment=['#979c9a','#d38738','#fbe0bd','#405c62'];
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const surface=node.getContext('webgl2',{antialias:true});
    if(!surface){node.style.opacity='0';return}
    const gl=surface;
    const renderer=new T.WebGLRenderer({canvas:node,context:gl});
    const stage=new T.Scene(),eye=new T.PerspectiveCamera(40,1,.1,100);
    stage.background=new T.Color('#102635');
    const softbox=new T.DirectionalLight('#fff1db',3.9), rim=new T.DirectionalLight('#fbe0bd',3.5);
    softbox.position.set(3,7,5);rim.position.set(-4,1,-2);
    stage.add(softbox,rim,new T.HemisphereLight('#fff','#695441',1.1));
    const width=120, height=78;
    const skin=new T.PlaneGeometry(1,1,width,height);
    const vertices=skin.getAttribute('position');
    const colors=new Float32Array(vertices.count*3);
    const dyes=pigment.map(s=>new T.Color(s));
    const {cos,sin,PI}=Math;
    for(let i=0;i<vertices.count;i++){
      const a=i%(width+1)/width,b=Math.floor(i/(width+1))/height;
      dyes[(Math.floor(b*14)+Math.floor(a*3))%4].toArray(colors,i*3);
    }
    skin.setAttribute('color',new T.BufferAttribute(colors,3));
    const glaze=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,metalness:.06,roughness:.56,wireframe:false});
    const model=new T.Mesh(skin,glaze);
    model.frustumCulled=false;
    stage.add(model);
    const look=new T.Vector3();
    function draw(t:number,zoom:number){
      for(let i=0;i<vertices.count;i++){
        const u=i%(width+1)/width,v=Math.floor(i/(width+1))/height;
        const x=u*2-1,z=2*v-1;
        const y=x*z*(1.8+1.1*cos(t))+.1*sin(20*PI*u);
        vertices.setXYZ(i,x*3.6,y,z*3.1);
      }
      vertices.needsUpdate=true;
      skin.computeVertexNormals();
      eye.position.set(5*cos(.42*t),4.2,9).lerp(look.set(.4,10.8,.8),zoom).divideScalar(Math.min(1,eye.aspect*1.21));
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
  <small>Canopy plans</small><div><canvas {@attach scene} aria-label="a standing saddle roof pulled up at its four corners"></canvas></div>
  <footer><h1>TRELLIS</h1><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Overhead</button></footer>
</main>

<style>
  main {--stock:#12131b;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;}
  div {position:relative;min-height:0;min-width:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#fbe0bd,#979c9a 17%,#405c62 35%,#102635 64%)}
  
  h1 {margin:0;font:650 min(16.04vw,13dvh)/1 'Rethink Sans Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:2px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  main {display:grid;grid-template-rows:auto 1fr auto;gap:3dvh}
  footer {display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.5dvh}
  div {clip-path:polygon(0 0,100% 0,100% 90%,94% 100%,0 100%)}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(10.43vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} main {padding-inline:9vw}}
</style>
