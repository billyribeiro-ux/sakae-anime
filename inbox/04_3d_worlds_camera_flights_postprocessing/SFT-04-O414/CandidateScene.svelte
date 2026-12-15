<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-500.css';
  import type { Attachment } from 'svelte/attachments';
  import { CatmullRomCurve3, Mesh, TubeGeometry, Vector3, Scene, DirectionalLight, HemisphereLight, PerspectiveCamera, MeshStandardMaterial, WebGLRenderer, Color } from 'three';
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const surface=node.getContext('webgl2',{antialias:true});
    if(!surface){node.style.opacity='0';return}
    const gl=surface;
    const pigment=['#c1b398','#ee6238','#efe9d9','#5f7a73'];
    const stage=new Scene(), camera=new PerspectiveCamera(43,1,.12,38);
    const renderer=new WebGLRenderer({canvas:node,context:gl});
    stage.background=new Color('#232930');
    const sun=new DirectionalLight('#fff9eb',3.4);
    sun.position.set(4,6,3);
    stage.add(sun,new HemisphereLight('#fff4ef','#c1b398',1.31));
    const {PI,sin,cos}=Math;
    const strands=Array.from({length:38},(_,k)=>{
      const f=k/37;
      const nodes=Array.from({length:145},(_,j)=>{
        const u=j/144,x=u*2*PI;
        const r=2.1+.3*cos(2*x)+f*.4;
        return new Vector3(r*sin(x),r*cos(x-.5*f),1.9*cos(3*x)+.4*f);
      });
      const spline=new CatmullRomCurve3(nodes);
      const tube=new TubeGeometry(spline,180,.028,8,false);
      const dye=pigment[k%4];
      const thread=new Mesh(tube,new MeshStandardMaterial({color:dye,metalness:.37,roughness:.26,emissive:dye,emissiveIntensity:.07}));
      stage.add(thread);
      return thread;
    });
    
    function draw(t:number,zoom:number) {
      camera.position.set(1.8,1.4,10.7).multiplyScalar(1/Math.min(1,camera.aspect*1.18));
      camera.lookAt(0,0,0);
      sun.position.z=4*cos(t*.87);
      strands.forEach((strand,i)=>{
        const v=i/(strands.length-1);
        strand.rotation.set(.46*sin(.52*t),.4+.32*cos(t*.4),.3);
        strand.rotation.z+=zoom*2.5*(v-.5);
      });
      renderer.render(stage,camera);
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
      const density=Math.min(devicePixelRatio,1.6,1360/Math.max(w,h));
      renderer.setSize(w*density,h*density,false);
      
      camera.aspect=w/h;camera.updateProjectionMatrix();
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
      for(const strand of strands){strand.material.dispose();strand.geometry.dispose()}
      
      renderer.dispose();renderer.forceContextLoss();
    };
  };
</script>

<main>
  <figure><canvas {@attach scene} aria-label="a pair of looping ink strokes poised over parchment"></canvas></figure>
  <article><small>Calligraphy</small><h1>Brush</h1><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Unwind</button></article>
</main>

<style>
  main {--stock:#12131b;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;}
  figure {position:relative;min-height:0;min-width:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#efe9d9,#c1b398 17%,#5f7a73 35%,#232930 64%)}
  
  h1 {margin:0;font:500 min(20.00vw,13dvh)/1 'Cormorant Garamond',serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  main {display:grid;grid-template-rows:1fr auto;gap:4dvh}
  figure {border-radius:50% 50% 2px 2px}
  article {display:grid;gap:2dvh; justify-items:start}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(7.04vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} main {grid-template-rows:1fr;grid-template-columns:1.3fr 1fr;gap:5vw} article {align-self:center}}
</style>
