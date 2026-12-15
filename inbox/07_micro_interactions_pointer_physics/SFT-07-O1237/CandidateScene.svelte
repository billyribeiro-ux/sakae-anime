<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let on=$state(false);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,display=new T.WebGLRenderer({canvas:node,context:gl});
    const world=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.09,130);
    world.background=new T.Color(0xf1decb);
    const pen=new T.Vector2();
    let seed=137;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {sin,cos,pow,abs,max,min,sqrt,PI}=Math,turn=PI*2;
    const count=219,resolution=172;
    const coordinates=new Float32Array(resolution*count*6);
    for(let j=0;j<count;j++){
      const w=rand();
      for(let i=0;i<resolution;i++)coordinates.set([i/resolution,j/count,w,(i+1)/resolution,j/count,w],6*(resolution*j+i));
    }
    const wire=new T.BufferGeometry();
    wire.setAttribute('position',new T.BufferAttribute(coordinates,3));
    const signals={time:{value:0},gain:{value:0},aim:{value:pen},tint:{value:new T.Color(0xb04139)},foil:{value:new T.Color(0x00716f)}};
    const neon=new T.ShaderMaterial({
      transparent:true,blending:T.NormalBlending,depthWrite:false,uniforms:signals,
      vertexShader:`
        uniform vec2 aim;
        uniform float time,gain;
        uniform vec3 tint,foil;
        varying vec3 hue;
        varying float power;
        void main(){
          float u=position.x,v=position.y,w=position.z,t=time,k=gain;
          float a=6.283185*u,b=6.283185*v;
          float x=4.9*(u-.5),z=4.2*(v-.5),y=.37*x*z+.37*sin(5.*x+t)*(1.-z*z*.15);
          vec3 p=vec3(x,y,z);
          vec2 d=p.xy-aim*4.;
          p.z+=(.68+k)*exp(-dot(d,d));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          hue=mix(tint,foil,clamp(v,0.,1.));
          power=.54+.31*cos(9.*u+t*1.77+6.*v);
        }`,
      fragmentShader:`
        varying vec3 hue;
        varying float power;
        void main(){
          gl_FragColor=vec4(hue,power);
          #include <colorspace_fragment>
        }`
    });
    const installation=new T.LineSegments(wire,neon);
    installation.frustumCulled=false;world.add(installation);
    function paint(t:number,q:number){
      const az=.29*sin(t*.37)+pen.x,el=.47+.47*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((9.27)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      signals.gain.value=q;signals.time.value=t;
      display.render(world,camera);
    }
    const policy=matchMedia('(prefers-reduced-motion: reduce)');
    const controller=new AbortController(), options={signal:controller.signal};
    let running=false, frame=0, last=0, t=0, goal=0, amount=0;
    const aim=new T.Vector2(),velocity=new T.Vector2();
    function advance(stamp:number) {
      const dt=last?Math.min(.06,(stamp-last)*.001):0;
      t+=dt;last=stamp;
      amount=policy.matches?goal:goal+(amount-goal)*Math.exp(-7*dt);
      if(policy.matches){pen.copy(aim);velocity.set(0,0)}
      else{
        velocity.x+=(aim.x-pen.x)*100*dt;
        velocity.y+=(aim.y-pen.y)*100*dt;
        velocity.multiplyScalar(Math.exp(-12*dt));
        pen.addScaledVector(velocity,dt);
      }
      paint(t,amount);
      if(!policy.matches) frame=requestAnimationFrame(advance);
    }
    function resume(){
      cancelAnimationFrame(frame);
      last=0;
      if(running&&!document.hidden&&!gl.isContextLost()) advance(0);
    }
    change=value=>{goal=+value;resume()};
    function resize(){
      const w=node.clientWidth,h=node.clientHeight;
      if(!w||!h)return;
      const scale=Math.min(devicePixelRatio,1.65,1100/Math.max(w,h));
      display.setSize(w*scale,h*scale,false);camera.aspect=w/h;camera.updateProjectionMatrix();
      resume();
    }
    const size=new ResizeObserver(resize);
    const sight=new IntersectionObserver(([item])=>{running=item.isIntersecting;resume()});
    resize();size.observe(node);sight.observe(node);
    node.addEventListener('webglcontextlost',()=>{node.style.opacity='0';cancelAnimationFrame(frame)},options);
    policy.addEventListener('change',resume,options);
    document.addEventListener('visibilitychange',resume,options);
    node.addEventListener('pointermove',e=>{
      aim.set(e.offsetX/node.clientWidth-.5,.5-e.offsetY/node.clientHeight);
      if(policy.matches)resume()
    },options);
    node.addEventListener('pointerleave',()=>{aim.set(0,0);if(policy.matches)resume()},options);
    return ()=>{
      cancelAnimationFrame(frame);controller.abort();size.disconnect();sight.disconnect();
      change=()=>{};
      wire.dispose();neon.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <header><p>Illuminated silk</p><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Depth</button></header><section class="art"><canvas {@attach show} aria-label="a copper silk canopy rising from four corners"></canvas></section><h1>Arc theatre</h1>
</main>

<style>
  main {--sheet:#f4efe6;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f8b751 3%,#00716f 21%,#b04139 29%,#f1decb 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#b04139;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:400 min(12.83vw,13dvh)/.99 "Cormorant Garamond",serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:5px}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} h1 {text-align:right} .art {border-radius:1vw 18vw 0 0}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(7.24vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(5.17vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} h1 {text-align:left}}
</style>
