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
    const count=195,resolution=172;
    const coordinates=new Float32Array(resolution*count*6);
    for(let j=0;j<count;j++){
      const w=rand();
      for(let i=0;i<resolution;i++)coordinates.set([i/resolution,j/count,w,(i+1)/resolution,j/count,w],6*(resolution*j+i));
    }
    const wire=new T.BufferGeometry();
    wire.setAttribute('position',new T.BufferAttribute(coordinates,3));
    const signals={time:{value:0},gain:{value:0},aim:{value:pen},tint:{value:new T.Color(0xf8b751)},foil:{value:new T.Color(0x00716f)}};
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
          float h=3.*b+t*.61,span=4.79*(u-.5),x=span*cos(h),z=span*sin(h),y=4.12*(v-.5);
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
      const az=.29*sin(t*.37)+pen.x+2*q,el=.27+.47*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((9.27)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      signals.gain.value=q;signals.time.value=t;
      display.render(world,camera);
    }
    const policy=matchMedia('(prefers-reduced-motion: reduce)');
    const controller=new AbortController(), options={signal:controller.signal};
    let running=false, frame=0, last=0, t=0, goal=0, amount=0;
    let grip=-1,mx=0,my=0,spin=0;
    function advance(stamp:number) {
      const dt=last?Math.min(.06,(stamp-last)*.001):0;
      t+=dt;last=stamp;
      amount=policy.matches?goal:goal+(amount-goal)*Math.exp(-7*dt);
      if(grip<0&&!policy.matches){pen.x+=spin*dt;spin*=Math.exp(-9*dt)}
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
    node.style.touchAction='none';node.style.cursor='grab';
    node.addEventListener('pointerdown',e=>{
      if(grip>=0)return;
      grip=e.pointerId;node.setPointerCapture(grip);
      mx=e.clientX;my=e.clientY;spin=0;node.style.cursor='grabbing';
    },options);
    node.addEventListener('pointermove',e=>{
      if(grip!==e.pointerId)return;
      const dx=(e.clientX-mx)*5/node.clientWidth;
      pen.x+=dx;pen.y=max(-1,min(1,pen.y+(my-e.clientY)*3/node.clientHeight));
      spin=policy.matches?0:max(-9,min(9,spin*.41+dx*29));
      mx=e.clientX;my=e.clientY;
      if(policy.matches)resume();
    },options);
    node.addEventListener('lostpointercapture',e=>{
      if(e.pointerId===grip){grip=-1;node.style.cursor='grab'}
    },options);
    return ()=>{
      cancelAnimationFrame(frame);controller.abort();size.disconnect();sight.disconnect();
      change=()=>{};
      wire.dispose();neon.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <section class="art"><canvas {@attach show} aria-label="a hovering enclosure of gold horizontal light bars"></canvas></section><header><h1>Ghost stage</h1><p>Kinetic optics</p></header><footer><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Depth</button></footer>
</main>

<style>
  main {--sheet:#f4efe6;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);align-content:space-between;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f8b751 3%,#00716f 21%,#b04139 29%,#f1decb 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#b04139;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:400 min(12.83vw,13dvh)/.99 "Cormorant Garamond",serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:2em}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  .art {position:absolute;inset:0;z-index:-1} .art::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#f4efe6fb,transparent 36% 64%,#f4efe6fa)}
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} footer {justify-self:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(12.83vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(10.70vw,16dvh)} main {padding-inline:7vw} footer {justify-self:start}}
</style>
