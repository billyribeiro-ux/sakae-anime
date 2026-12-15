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
      float r=1.84+.16*cos(19.*a+t)+.25*cos(b*4.);
      vec3 p=vec3(r*cos(a),seed.y*6.,r*sin(a))+.22*seed.z;
      vec2 delta=p.xy-cursor;
      p.xy+=.42*delta*exp(-dot(delta,delta)*.46);
      p=mix(p,vec3(v*3.2*cos(a),v*3.2*sin(a),seed.z*.21),drift);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(weight*(1.+position.z)/max(1.,-eye.z),1.,17.);
      tint=sin(19.*a+t)*.5+.5;
    }`;
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const surface=node.getContext('webgl2');
    if(!surface){node.style.opacity='0';return}
    const gl=surface;
    const view=new WebGLRenderer({canvas:node,context:gl});
    const lens=new PerspectiveCamera(45,1,.1,60),sky=new Scene();
    sky.background=new Color('#d7b896');
    const seeds=new BufferGeometry(), pixels=new Float32Array(3*18500);
    let state=458;
    for(let i=0;i<pixels.length;i++){
      state=(Math.imul(1664525,state)+1013904223)>>>0;
      pixels[i]=state/4294967296;
    }
    seeds.setAttribute('position',new BufferAttribute(pixels,3));
    const u={time:{value:0},drift:{value:0},weight:{value:1},cursor:{value:new Vector2(7,7)},
      low:{value:new Color('#7d3021')},peak:{value:new Color('#c88240')},high:{value:new Color('#f8e9cf')}};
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
      lens.position.set(5.,3.,9.).divideScalar(Math.min(1,w/h));
      lens.lookAt(0,0,0);
      lens.updateProjectionMatrix();
      u.weight.value=6.5*density*Math.max(h,w)/115;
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
  <div><canvas {@attach scene} aria-label="an ancient fluted column ascending from ochre dust"></canvas></div>
  <footer><h1>Ashes</h1><span><small>Strata</small><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Disperse</button></span></footer>
</main>

<style>
  main {--stock:#d7b896;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#191815;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;z-index:-2}
  div {position:absolute;inset:0;z-index:-2;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#f8e9cf,#7d3021 17%,#30433d 35%,#d7b896 64%)}
  main::before {content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(to top,#f7f4e9ee,transparent 34%,transparent 76%,#f7f4e9bb)}
  h1 {margin:0;font:500 min(20.00vw,13dvh)/1 'Newsreader Variable',serif;letter-spacing:-.05em;white-space:nowrap}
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
