<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let on=$state(false);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,display=new T.WebGLRenderer({canvas:node,context:gl});
    const world=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.09,130);
    world.background=new T.Color(0x112820);
    const pen=new T.Vector2();
    let seed=137;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {sin,cos,pow,abs,max,min,sqrt,PI}=Math,turn=PI*2;
    const sun=new T.DirectionalLight(0xffefdc,3.37),edge=new T.DirectionalLight(0xfce8bd,2.54);
    sun.position.set(-5,8,5);edge.position.set(4,3,-6);
    world.add(sun,edge,new T.HemisphereLight(0xf8faff,0x9d9281,1.62));
    const pigment=[0xe84f54,0x3c9983,0xf3b623,0xfce8bd,0x254849];
    const coats=pigment.map((color,i)=>new T.MeshStandardMaterial({color,roughness:i===2?.29:.56,metalness:i===2?.56:.11,side:T.DoubleSide}));
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(),new T.SphereGeometry(.5,12,10),new T.CylinderGeometry(.5,.5,1,16),new T.ConeGeometry(.5,1,12),new T.OctahedronGeometry(.61),new T.TorusGeometry(.44,.06,8,36),new T.CapsuleGeometry(.28,.54,4,10),new T.IcosahedronGeometry(.5,1),new T.TetrahedronGeometry(.65),new T.TorusGeometry(.495,.005,6,64)];
    function part(k:number,c:number,x:number,y:number,z:number,w:number,h=w,d=w,root:T.Object3D=world){
      const m=new T.Mesh(dies[k],coats[c]);m.position.set(x,y,z);
      m.scale.set(w,h,d);root.add(m);return m
    }
    part(0,4,0,0,-.54,4.61,2.79,1.39);part(0,1,0,1.49,-.54,1.41,.91,1.11);part(2,2,1.64,1.51,-.54,.67,.36,.67);part(5,2,0,0,.44,3.22,3.22,4.11);part(1,3,0,0,.64,1.29);const shells=Array.from({length:12},(_,i)=>{const a=i*turn/12;return part(1,i%2,.96*cos(a),.96*sin(a),1.11,1.21,.48,.19)});
    function paint(t:number,q:number){
      const az=0.52+.35*sin(.53*t)+q*2.5+pen.x,el=0.31+.57*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((10.08)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      shells.forEach((m,i)=>m.rotation.z=i*turn/12+.77+.73*sin(t));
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
      for(const thing of [...dies,...coats])thing.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <header><p>Deep sea camera</p><h1>Pearl press</h1></header><figure class="art"><canvas {@attach show} aria-label="a camera whose focusing lens contains a pearl on oyster shells"></canvas></figure><div class="rail"><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Turn</button></div>
</main>

<style>
  main {--sheet:#0f1014;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f3b623 3%,#3c9983 21%,#e84f54 29%,#112820 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#fce8bd;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:540 min(12.83vw,13dvh)/.99 "Fraunces Variable",serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:5px}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .rail {justify-self:end} .art {clip-path:polygon(5% 0,100% 0,95% 100%,0 100%)}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(12.83vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(10.70vw,16dvh)} header {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} .rail {justify-self:start}}
</style>
