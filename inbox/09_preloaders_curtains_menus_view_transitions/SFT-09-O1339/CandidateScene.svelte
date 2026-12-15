<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let on=$state(false);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,display=new T.WebGLRenderer({canvas:node,context:gl});
    const world=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.09,130);
    world.background=new T.Color(0x241729);
    const pen=new T.Vector2();
    let seed=137;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {sin,cos,pow,abs,max,min,sqrt,PI}=Math,turn=PI*2;
    const sun=new T.DirectionalLight(0xffefdc,3.37),edge=new T.DirectionalLight(0xfce9bc,2.54);
    sun.position.set(-5,8,5);edge.position.set(4,3,-6);
    world.add(sun,edge,new T.HemisphereLight(0xf8faff,0x9d9281,1.62));
    const pigment=[0xb82e33,0xec9950,0xf9c34e,0xfce9bc,0x43223c];
    const coats=pigment.map((color,i)=>new T.MeshStandardMaterial({color,roughness:i===2?.29:.56,metalness:i===2?.56:.11,side:T.DoubleSide}));
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(),new T.SphereGeometry(.5,12,10),new T.CylinderGeometry(.5,.5,1,16),new T.ConeGeometry(.5,1,12),new T.OctahedronGeometry(.61),new T.TorusGeometry(.44,.06,8,36),new T.CapsuleGeometry(.28,.54,4,10),new T.IcosahedronGeometry(.5,1),new T.TetrahedronGeometry(.65),new T.TorusGeometry(.495,.005,6,64)];
    function part(k:number,c:number,x:number,y:number,z:number,w:number,h=w,d=w,root:T.Object3D=world){
      const m=new T.Mesh(dies[k],coats[c]);m.position.set(x,y,z);
      m.scale.set(w,h,d);root.add(m);return m
    }
    function sweep(c:number,r:number,path:number[][]){
      const curve=new T.CatmullRomCurve3(path.map(([x,y,z])=>new T.Vector3(x,y,z)));
      return part(dies.push(new T.TubeGeometry(curve,44,r,7))-1,c,0,0,0,1)
    }
    sweep(4,.094,[[-1.48,-2.11,0],[-1.51,1.37,0],[-1.01,2.13,0],[.84,2.13,0],[.84,1.51,0]]);part(2,2,-1.48,-2.09,0,1.63,.31,1.63);const lamp=new T.Group();world.add(lamp);lamp.position.set(.84,1.67,0);for(let i=0;i<16;i++){const r=1.07+1.14*sin(PI*i/15);part(2,i%2?3:0,0,-.19*i,0,r,.2,r,lamp);}
    function paint(t:number,q:number){
      const az=0.43+.35*sin(.53*t)+q*2.5+pen.x,el=0.31+.57*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((9.9)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      lamp.rotation.z=.13*sin(t);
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
        {clipPath:reverse?'inset(0 0 100%)':'inset(100% 0 0)'},
        {clipPath:'inset(0)'}
      ],{duration:460,easing:'cubic-bezier(.2,.8,.29,1)'});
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
      for(const thing of [...dies,...coats])thing.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <header><p>Paper lantern</p><h1>Tall lamp</h1></header><section class="art"><canvas {@attach show} aria-label="a hanging accordion lantern on a high bent stand"></canvas></section><footer><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Change view</button></footer>
</main>

<style>
  main {--sheet:#141519;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f9c34e 3%,#ec9950 21%,#b82e33 29%,#241729 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#fce9bc;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:400 min(15.69vw,13dvh)/.99 "Instrument Serif",serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:5px}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .art {border-radius:46vw 46vw 0 0}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(8.85vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(6.32vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} header {align-self:center}}
</style>
