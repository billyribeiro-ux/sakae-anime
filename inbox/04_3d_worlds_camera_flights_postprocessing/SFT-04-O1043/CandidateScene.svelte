<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let on=$state(false);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,stage=new T.Scene(),view=new T.WebGLRenderer({canvas:node,context:gl});
    stage.background=new T.Color(0xefdcbd);
    const eye=new T.PerspectiveCamera(33,1,.1,90);
    const panel=new T.DirectionalLight(0xfff0d8,3.3),edge=new T.DirectionalLight(0xdceaff,3.2);
    panel.position.set(5,7,3);edge.position.set(-3,2,-6);
    stage.add(panel,edge,new T.HemisphereLight(0xffffff,0x998f93,1.82));
    const colors=[0xab2016,0xcc8b38,0x34242b,0xffffea,0x14141a,0x182936,0xefdcbd];
    const films=colors.map((color,i)=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:[.23,.22,.51,.48,.7,.18,.92][i],metalness:[.4,.61,.2,0,.06,.31,0][i],emissive:i===3?color:0}));
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,36).rotateX(1.571),new T.SphereGeometry(.5,30,22),new T.TorusGeometry(.445,.055,10,40)];
    const pen=new T.Vector2();
    function part(i:number,x:number,y:number,z:number,w:number,h=w,d=w,f=0,root:T.Object3D=stage){
      const obj=new T.Mesh(dies[f],films[i]);
      obj.position.set(x,y,z);obj.scale.set(w,h,d);root.add(obj);return obj
    }
    
    part(2,0,0,-.34,4.43,4.43,.66,1);
    part(1,0,0,.03,4.67,4.67,2.03,3);
    for(let i=0;i<=50;i++){
      const a=3.92-i*.092;
      part(i>40?0:3,1.78*Math.cos(a),1.78*Math.sin(a),.031,i%5?.16:.34,i%5?.031:.078,.05).rotation.z=a;
    }
    const pointer=new T.Group();stage.add(pointer);
    part(0,.63,0,.14,2.34,.088,.09,0,pointer);
    part(1,0,0,.25,.49,.49,.32,1);
    function paint(t:number,q:number){
      const a=-0.25+.43*Math.sin(.55*t)+q*2.65+pen.x,h=0.32+.42*pen.y;
      eye.position.set(Math.sin(a)*Math.cos(h),Math.sin(h),Math.cos(a)*Math.cos(h)).multiplyScalar(9.6/Math.min(1,eye.aspect*1.32));
      eye.lookAt(0,0,0);
      pointer.rotation.z=1.8+1.57*Math.cos(t*1.43)+.17*Math.sin(7*t);
      view.render(stage,eye);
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
      const scale=Math.min(devicePixelRatio,1.65,1120/Math.max(w,h));
      view.setSize(w*scale,h*scale,false);eye.aspect=w/h;eye.updateProjectionMatrix();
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
      for(const item of [...dies,...films])item.dispose();
      view.dispose();view.forceContextLoss();
    };
  };
</script>

<main>
  <aside><h1>Veloce</h1><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Examine</button></aside><div class="art"><canvas {@attach show} aria-label="an analog tachometer with a fine ruby needle and a segmented gold redline"></canvas></div><p>Chronometric dial</p>
</main>

<style>
  main {--sheet:#f4efe6;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f8b751 3%,#00716f 21%,#b04139 29%,#f1decb 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.16em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#b04139;clip-path:polygon(0 0,42% 0,42% 100%,0 100%,0 0,57% 0,100% 0,100% 70%,57% 70%,57% 0)}
  h1 {margin:0;font:400 min(22.00vw,13dvh)/.99 "Cormorant Garamond",serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:5px}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  aside {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} p {justify-self:end} .art {border-radius:0 36% 36% 0}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(13.27vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(9.48vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} aside {align-self:end} p {justify-self:start}}
</style>
