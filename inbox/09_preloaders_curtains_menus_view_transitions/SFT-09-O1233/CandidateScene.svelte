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
    const sample=new T.CylinderGeometry(2.13,2.13,3.66,4,140);
    const input={clock:{value:0},blend:{value:0},base:{value:new T.Color(0x00716f)},vein:{value:new T.Color(0xb04139)},edge:{value:new T.Color(0xf8b751)}};
    const mineral=new T.ShaderMaterial({uniforms:input,side:T.DoubleSide,
      vertexShader:`
        uniform float clock,blend;
        varying vec3 local,view;
        void main(){
          vec3 p=position;
          float x=p.x,y=p.y,z=p.z,r=length(p.xz),a=atan(p.z,p.x),t=clock,k=blend;
          float h=floor(y*5.)*.19+t*.38;p.xz=mat2(cos(h),sin(h),-sin(h),cos(h))*p.xz;
          local=p;
          vec4 eye=modelViewMatrix*vec4(p,1.);
          view=eye.xyz;
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader:`
        uniform vec3 base,vein,edge;
        varying vec3 local,view;
        void main(){
          vec3 n=normalize(cross(dFdx(view),dFdy(view)));
          float x=local.x,y=local.y,z=local.z,r=length(local.xz),a=atan(z,x);
          float h=fract(y*2.5+.17*x);
          vec3 dye=mix(base,vein,smoothstep(.12,.91,h));
          dye=mix(dye,edge,smoothstep(.88,.96,h));
          float spec=pow(max(0.,dot(n,normalize(vec3(-.51,.67,1.)))),28.);
          gl_FragColor=vec4(dye*(.57+.51*dot(n,vec3(-.4,.66,.47)))+.37*spec,1.);
          #include <colorspace_fragment>
        }`
    });
    world.add(new T.Mesh(sample,mineral));
    function paint(t:number,q:number){
      const az=.31+pen.x+.34*sin(t*.52)+q*2.61,el=.38+.49*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((9.5)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      input.clock.value=t;input.blend.value=q;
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
    let curtain:Animation|undefined;
    function reveal(reverse:boolean){
      curtain?.cancel();
      if(!policy.matches)curtain=node.animate([
        {clipPath:reverse?'inset(50% 0)':'inset(0 50%)'},
        {clipPath:'inset(0)'}
      ],{duration:516,easing:'cubic-bezier(.2,.8,.29,1)'});
    }
    reveal(false);
    change=value=>{goal=+value;reveal(!!goal);resume()};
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
      cancelAnimationFrame(frame);controller.abort();curtain?.cancel();size.disconnect();sight.disconnect();
      change=()=>{};
      sample.dispose();mineral.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <header><p>Mineral helix</p><h1>Bismuth</h1></header><section class="art"><canvas {@attach show} aria-label="a square spiral of crystallized metallic terraces"></canvas></section><div class="rail"><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Change view</button></div>
</main>

<style>
  main {--sheet:#f4efe6;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f8b751 3%,#00716f 21%,#b04139 29%,#f1decb 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#b04139;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:400 min(20.17vw,13dvh)/.99 "Cormorant Garamond",serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:5px}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .rail {justify-self:end} .art {clip-path:polygon(5% 0,100% 0,95% 100%,0 100%)}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(20.17vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(15.00vw,16dvh)} header {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} .rail {justify-self:start}}
</style>
