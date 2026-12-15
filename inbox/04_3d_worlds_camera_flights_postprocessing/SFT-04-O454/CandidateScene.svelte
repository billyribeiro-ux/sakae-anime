<script lang="ts">
  import '@fontsource-variable/newsreader';
  import type { Attachment } from 'svelte/attachments';
  import {Points,BufferGeometry,BufferAttribute,ShaderMaterial,WebGLRenderer,Scene,PerspectiveCamera,Color,Vector2} from 'three';
  const vertex=`uniform float time,drift,weight;
    uniform vec2 cursor;
    varying float tint;
    void main(){
      float t=time,u=position.x,v=position.y,a=6.283185*u,b=6.283185*v;
      vec3 seed=position-.5;
      float k=floor(u*34.),h=k*2.39996,phi=acos(k/17.-.969);
      float r=2.25+.21*sin(t+k);
      vec3 p=r*vec3(cos(h)*sin(phi),cos(phi),sin(h)*sin(phi));
      p+=.44*vec3(cos(b)*sin(position.z*3.14),sin(b)*sin(position.z*3.14),cos(position.z*3.14));
      vec2 delta=p.xy-cursor;
      p.xy+=.42*delta*exp(-dot(delta,delta)*.46);
      p=mix(p,seed*6.,drift);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(weight*(1.+position.z)/max(1.,-eye.z),1.,17.);
      tint=fract(k*.314);
    }`;
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const surface=node.getContext('webgl2');
    if(!surface){node.style.opacity='0';return}
    const gl=surface;
    const view=new WebGLRenderer({canvas:node,context:gl});
    const lens=new PerspectiveCamera(45,1,.1,60),sky=new Scene();
    sky.background=new Color('#efe2cd');
    const seeds=new BufferGeometry(), pixels=new Float32Array(3*18500);
    let state=466;
    for(let i=0;i<pixels.length;i++){
      state=(Math.imul(1664525,state)+1013904223)>>>0;
      pixels[i]=state/4294967296;
    }
    seeds.setAttribute('position',new BufferAttribute(pixels,3));
    const u={time:{value:0},drift:{value:0},weight:{value:1},cursor:{value:new Vector2(7,7)},
      low:{value:new Color('#d9a975')},peak:{value:new Color('#41241f')},high:{value:new Color('#fff5df')}};
    const dust=new ShaderMaterial({
      uniforms:u,vertexShader:vertex,transparent:true,depthWrite:false,
      fragmentShader:`uniform vec3 low,peak,high;
        varying float tint;
        void main(){
          float alpha=1.-smoothstep(.14,.5,length(gl_PointCoord-.5));
          vec3 dye=mix(low,peak,smoothstep(.1,.85,tint));
          gl_FragColor=vec4(mix(dye,high,smoothstep(.82,1.,tint)),alpha*.86);
          #include <colorspace_fragment>
        }`
    });
    const system=new Points(seeds,dust);
    system.frustumCulled=false;
    sky.add(system);
    function draw(t:number,zoom:number){
      u.time.value=t;u.drift.value=zoom;
      system.rotation.y=.49*Math.sin(t*.52);
      view.render(sky,lens);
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
      const density=Math.min(devicePixelRatio,1.6,1440/Math.max(w,h));
      view.setSize(w*density,h*density,false);
      lens.aspect=w/h;
      lens.position.set(0.,0.,10.).divideScalar(Math.min(1,w/h));
      lens.lookAt(0,0,0);
      lens.updateProjectionMatrix();
      u.weight.value=6*density*Math.max(h,w)/115;
      wake();
    }
    const ro = new ResizeObserver(measure);
    const io = new IntersectionObserver(([entry])=>{active=entry.isIntersecting;wake()});
    const events = new AbortController(), options={signal:events.signal};
    node.addEventListener('pointermove',e=>{
      if(!quiet.matches) u.cursor.value.set(8*lens.aspect*(e.offsetX/node.clientWidth-.5),8*(.5-e.offsetY/node.clientHeight));
    },options);
    node.addEventListener('pointerleave',()=>u.cursor.value.set(7,7),options);
    quiet.addEventListener('change',wake,options);
    document.addEventListener('visibilitychange',wake,options);
    node.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);node.style.opacity='0'},options);
    move = value=>{target=Number(value);wake()};
    measure(); ro.observe(node); io.observe(node);
    return ()=>{
      cancelAnimationFrame(frame); events.abort(); ro.disconnect(); io.disconnect();
      move=()=>{};
      seeds.dispose();dust.dispose();view.dispose();view.forceContextLoss();
    };
  };
</script>

<main>
  <aside><h1>Colony</h1><small>Microstructure</small><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Disperse</button></aside>
  <figure><canvas {@attach scene} aria-label="a field of globular crystal nodules clustered on a sphere"></canvas></figure>
</main>

<style>
  main {--stock:#f7f4e9;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#191815;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;}
  figure {position:relative;min-height:0;min-width:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#fff5df,#d9a975 17%,#9e4940 35%,#efe2cd 64%)}
  
  h1 {margin:0;font:500 min(20.00vw,13dvh)/1 'Newsreader Variable',serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#191815;color:#f7f4e9}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  main {display:grid;grid-template-rows:auto 1fr;gap:4dvh}
  aside {display:grid;grid-template-columns:1fr auto;align-items:end;gap:10px}
  h1 {grid-column:1/-1}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(7.04vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} main {grid-template-rows:1fr;grid-template-columns:2fr 3fr;gap:4vw} aside {align-self:end;grid-template-columns:1fr;justify-items:start;gap:4dvh}}
</style>
