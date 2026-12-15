<script lang="ts">
  import '@fontsource-variable/archivo';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let on=$state(false);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,display=new T.WebGLRenderer({canvas:node,context:gl});
    const world=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.09,130);
    world.background=new T.Color(0xfff4d7);
    const pen=new T.Vector2();
    let seed=137;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {sin,cos,pow,abs,max,min,sqrt,PI}=Math,turn=PI*2;
    const total=34360;
    const xyz=new Float32Array(total*3);
    for(let i=0;i<total;i++)xyz.set([rand(),rand(),rand()],i*3);
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(xyz,3));
    const signals={time:{value:0},dial:{value:0},size:{value:1},first:{value:new T.Color(0xdf3b14)},last:{value:new T.Color(0x171323)}};
    const material=new T.ShaderMaterial({
      transparent:true,depthWrite:false,blending:T.NormalBlending,uniforms:signals,
      vertexShader:`
        uniform float time,dial,size;
        uniform vec3 first,last;
        varying vec3 dye;
        void main(){
          float u=position.x,v=position.y,w=position.z,t=time,k=dial;
          float a=6.283185*u,b=6.283185*v,j=float(gl_VertexID);
          float y=5.*fract(u+.24*t)-2.5,x=4.*(v-.5),z=.61*sin(x*3.+t+k*4.)+.4*cos(3.*y+x)+.2*w;x+=.41*cos(2.*y+t);
          vec4 eye=modelViewMatrix*vec4(x,y,z,1.);
          gl_Position=projectionMatrix*eye;
          gl_PointSize=clamp(size*(.04+.074*w*w)/max(1.,-eye.z),1.4,12.);
          dye=mix(first,last,clamp(step(.0,y+.55*sin(5.*x+t)),0.,1.));
        }`,
      fragmentShader:`
        varying vec3 dye;
        void main(){
          float d=length(gl_PointCoord-.5);
          gl_FragColor=vec4(dye,.82*(1.-smoothstep(.0,.49,d)));
          #include <colorspace_fragment>
        }`
    });
    const stars=new T.Points(geometry,material);stars.frustumCulled=false;world.add(stars);
    function paint(t:number,q:number){
      const az=.29*sin(.44*t)+pen.x+q*.5,el=.26+.61*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((8.75)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      signals.time.value=t;signals.dial.value=q;signals.size.value=min(node.width,node.height);
      display.render(world,camera);
    }
    const policy=matchMedia('(prefers-reduced-motion: reduce)');
    const controller=new AbortController(), options={signal:controller.signal};
    let running=false, frame=0, last=0, t=0, goal=0, amount=0;
    function advance(stamp:number) {
      const dt=last?Math.min(.06,(stamp-last)*.001):0;
      t+=dt;last=stamp;
      amount=policy.matches?goal:goal+(amount-goal)*Math.exp(-7*dt);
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
      if(!policy.matches){pen.x=e.offsetX/node.clientWidth-.5;pen.y=.5-e.offsetY/node.clientHeight}
    },options);
    node.addEventListener('pointerleave',()=>{pen.x=pen.y=0},options);
    return ()=>{
      cancelAnimationFrame(frame);controller.abort();size.disconnect();sight.disconnect();
      change=()=>{};
      geometry.dispose();material.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <header><p>Cascade</p><h1>QUANTA</h1></header><div class="art"><canvas {@attach show} aria-label="a geometric red particle waterfall threaded through a black wave"></canvas></div><div class="rail"><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Phase</button></div>
</main>

<style>
  main {--sheet:#f5f2eb;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f4b525 3%,#164cd9 21%,#df2c17 29%,#f4db91 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#df2c17;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:740 min(16.90vw,13dvh)/.99 "Archivo Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:5px}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .rail {justify-self:end} .art {clip-path:polygon(5% 0,100% 0,95% 100%,0 100%)}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(16.90vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(14.08vw,16dvh)} header {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} .rail {justify-self:start}}
</style>
