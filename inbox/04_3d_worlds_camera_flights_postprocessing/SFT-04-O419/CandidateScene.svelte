<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import type { Attachment } from 'svelte/attachments';
  import { CatmullRomCurve3, Mesh, TubeGeometry, Vector3, Scene, DirectionalLight, HemisphereLight, PerspectiveCamera, MeshStandardMaterial, WebGLRenderer, Color } from 'three';
  import { EffectComposer, EffectPass, RenderPass, BloomEffect } from 'postprocessing';
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const surface=node.getContext('webgl2',{antialias:true});
    if(!surface){node.style.opacity='0';return}
    const gl=surface;
    const pigment=['#137e78','#f78434','#b1f9de','#274956'];
    const stage=new Scene(), camera=new PerspectiveCamera(43,1,.12,38);
    const renderer=new WebGLRenderer({canvas:node,context:gl});
    stage.background=new Color('#172a2c');
    const sun=new DirectionalLight('#fff9eb',3.4);
    sun.position.set(4,6,3);
    stage.add(sun,new HemisphereLight('#fff4ef','#137e78',1.31));
    const {PI,sin,cos}=Math;
    const strands=Array.from({length:42},(_,k)=>{
      const f=k/41;
      const nodes=Array.from({length:145},(_,j)=>{
        const u=j/144,x=u*2*PI;
        const q=f*PI;
        return new Vector3(3*cos(x)*cos(q),2.85*sin(x),3*cos(x)*sin(q));
      });
      const spline=new CatmullRomCurve3(nodes);
      const tube=new TubeGeometry(spline,180,.017,8,false);
      const dye=pigment[k%4];
      const thread=new Mesh(tube,new MeshStandardMaterial({color:dye,metalness:.37,roughness:.26,emissive:dye,emissiveIntensity:.45}));
      stage.add(thread);
      return thread;
    });
    const screen=new EffectComposer(renderer);
    screen.addPass(new RenderPass(stage,camera));
    screen.addPass(new EffectPass(camera,new BloomEffect({luminanceThreshold:.4,intensity:.86,mipmapBlur:true})));
    function draw(t:number,zoom:number) {
      camera.position.set(1.8,1.4,10.7).multiplyScalar(1/Math.min(1,camera.aspect*1.18));
      camera.lookAt(0,0,0);
      sun.position.z=4*cos(t*.87);
      strands.forEach((strand,i)=>{
        const v=i/(strands.length-1);
        strand.rotation.set(.39+.6*cos(t*.33+v*2),.34*t,.6*sin(2*v+.48*t));
        strand.rotation.z+=zoom*2.5*(v-.5);
      });
      screen.render();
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
      const density=Math.min(devicePixelRatio,1.6,1080/Math.max(w,h));
      renderer.setSize(w*density,h*density,false);
      screen.setSize(w*density,h*density);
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
      screen.dispose();
      renderer.dispose();renderer.forceContextLoss();
    };
  };
</script>

<main>
  <div><canvas {@attach scene} aria-label="a cage of offset flight paths wrapping an imaginary globe"></canvas></div>
  <section><h1>Equator</h1><small>Orbital mesh</small></section><footer><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Unwind</button></footer>
</main>

<style>
  main {--stock:#172a2c;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;z-index:-2}
  div {position:absolute;inset:0;z-index:-2;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#b1f9de,#137e78 17%,#274956 35%,#172a2c 64%)}
  main::before {content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(to top,#12131bee,transparent 34%,transparent 76%,#12131bbb)}
  h1 {margin:0;font:650 min(17.68vw,13dvh)/1 'Jetbrains Mono Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:2px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  section {position:absolute;bottom:6%;right:5%;text-align:right}
  small {display:block;margin-top:2dvh}
  footer {text-align:right}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(14.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
