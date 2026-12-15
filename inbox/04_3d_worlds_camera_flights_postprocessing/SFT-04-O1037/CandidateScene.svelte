<script lang="ts">
  import '@fontsource-variable/newsreader';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let on=$state(false);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,stage=new T.Scene(),view=new T.WebGLRenderer({canvas:node,context:gl});
    stage.background=new T.Color(0xede5d1);
    const eye=new T.PerspectiveCamera(33,1,.1,90);
    const panel=new T.DirectionalLight(0xfff0d8,3.3),edge=new T.DirectionalLight(0xdceaff,3.2);
    panel.position.set(5,7,3);edge.position.set(-3,2,-6);
    stage.add(panel,edge,new T.HemisphereLight(0xffffff,0x998f93,1.82));
    const colors=[0x893a19,0xb5b6a9,0x2b3038,0xf7da85,0x14141a,0x182936,0xede5d1];
    const films=colors.map((color,i)=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:[.23,.22,.51,.48,.7,.18,.92][i],metalness:[.4,.61,.2,0,.06,.31,0][i],emissive:i===3?color:0}));
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,36).rotateX(1.571),new T.SphereGeometry(.5,30,22),new T.TorusGeometry(.445,.055,10,40)];
    const pen=new T.Vector2();
    function part(i:number,x:number,y:number,z:number,w:number,h=w,d=w,f=0,root:T.Object3D=stage){
      const obj=new T.Mesh(dies[f],films[i]);
      obj.position.set(x,y,z);obj.scale.set(w,h,d);root.add(obj);return obj
    }
    
    part(0,0,0,0,4.74,4.74,4.78,3);
    for(const a of [-.22,3.36,4.71]){
      const root=new T.Group();stage.add(root);root.rotation.z=a;
      part(1,.98,0,0,2.06,.49,.17,0,root);
      for(let j=0;j<4;j++)part(4,.71+.29*j,0,.09,.22-.02*j,.22-.02*j,.03,1,root);
    }
    part(2,0,0,.06,1.33,1.33,.39,1);
    const key=part(3,0,0,.29,.79,.79,.27,1);
    function paint(t:number,q:number){
      const a=0.24+.43*Math.sin(.55*t)+q*2.65+pen.x,h=0.21+.42*pen.y;
      eye.position.set(Math.sin(a)*Math.cos(h),Math.sin(h),Math.cos(a)*Math.cos(h)).multiplyScalar(9.71/Math.min(1,eye.aspect*1.32));
      eye.lookAt(0,0,0);
      stage.rotation.z=.28*Math.sin(t*.84);key.position.z=.33+.11*Math.sin(t*2);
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
  <figure class="art"><canvas {@attach show} aria-label="a three-spoke wood steering wheel with an ivory horn button"></canvas></figure><aside><h1>Quiet grip</h1><p>Steering study</p><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Examine</button></aside>
</main>

<style>
  main {--sheet:#fffff8;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#ebaf49 3%,#1f535a 21%,#e23317 29%,#f8efda 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.16em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#1f535a;clip-path:polygon(0 0,42% 0,42% 100%,0 100%,0 0,57% 0,100% 0,100% 70%,57% 70%,57% 0)}
  h1 {margin:0;font:540 min(14.12vw,13dvh)/.99 "Newsreader Variable",serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:2em}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  aside {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .art {border-radius:48vw 48vw 0 0}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(7.96vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(5.69vw,16dvh)} main {grid-template-columns:3fr 2fr;grid-template-rows:1fr} aside {align-self:center}}
</style>
