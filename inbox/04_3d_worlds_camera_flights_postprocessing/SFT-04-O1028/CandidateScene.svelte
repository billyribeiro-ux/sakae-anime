<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let on=$state(false);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,stage=new T.Scene(),view=new T.WebGLRenderer({canvas:node,context:gl});
    stage.background=new T.Color(0xede2d1);
    const eye=new T.PerspectiveCamera(33,1,.1,90);
    const panel=new T.DirectionalLight(0xfff0d8,3.3),edge=new T.DirectionalLight(0xdceaff,3.2);
    panel.position.set(5,7,3);edge.position.set(-3,2,-6);
    stage.add(panel,edge,new T.HemisphereLight(0xffffff,0x998f93,1.82));
    const colors=[0xb81d18,0xd2bb80,0xffe6be,0xfff5a8,0x14141a,0x182936,0xede2d1];
    const films=colors.map((color,i)=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:[.23,.22,.51,.48,.7,.18,.92][i],metalness:[.4,.61,.2,0,.06,.31,0][i],emissive:i===3?color:0}));
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,36).rotateX(1.571),new T.SphereGeometry(.5,30,22),new T.TorusGeometry(.445,.055,10,40)];
    const pen=new T.Vector2();
    function part(i:number,x:number,y:number,z:number,w:number,h=w,d=w,f=0,root:T.Object3D=stage){
      const obj=new T.Mesh(dies[f],films[i]);
      obj.position.set(x,y,z);obj.scale.set(w,h,d);root.add(obj);return obj
    }
    function loft(i:number,stations:number[][]){
      const xyz:number[]=[],idx:number[]=[];
      stations.forEach(([x,y,w,h],j)=>{
        for(let b=0;b<24;b++){
          const a=b*Math.PI/12,k=24*j+b,v=24*j+(b+1)%24;
          const round=(f:number)=>Math.sign(f)*Math.pow(Math.abs(f),.56);
          xyz.push(x,y+h*round(Math.sin(a)),w*round(Math.cos(a)));
          if(j)idx.push(k,v,v-24,k,v-24,k-24);
        }
      });
      const hull=new T.BufferGeometry();
      hull.setAttribute('position',new T.Float32BufferAttribute(xyz,3));hull.setIndex(idx);hull.computeVertexNormals();
      part(i,0,0,0,1,1,1,dies.push(hull)-1);
    }
    const axle=2.1,rim=1.24,track=1.38;
    const wheels:T.Group[]=[];
    for(const j of [-1,1])for(const k of [-1,1]){
      const wheel=new T.Group();wheel.position.set(axle*j,-1.2+rim*.5,k*track);stage.add(wheel);wheels.push(wheel);
      part(4,0,0,0,rim,rim,.43,1,wheel);
      part(1,0,0,k*.22,rim*.74,rim*.74,.04,1,wheel);
      part(5,0,0,k*.25,rim*.6,rim*.6,.03,1,wheel);
      for(let b=0;b<5;b++)part(1,0,0,k*.28,.047,rim*.59,.05,0,wheel).rotation.z=b*Math.PI/5;
      part(0,0,0,k*.32,.18,.18,.05,1,wheel);
    }
    part(4,0,-1.21,0,6.5,.049,2.93,2);
    
    loft(0,[[-3.24,-.37,0,0],[-2.62,-.31,1.1,.47],[-.1,-.38,1.12,.4],[.31,-.21,.89,.55],[2.38,-.23,.71,.61],[3.31,-.37,.7,.41],[3.33,-.4,0,0]]);
    part(5,.13,.57,0,.08,.83,2.01).rotation.z=.32;
    
    for(const j of [-1,1]){
      part(2,-1,.18,.48*j,.41,1.1,.91,2).rotation.z=.25;
      for(const k of [-1,1])part(0,2.05*k,-.28,j*1.1,1.83,1.07,.89,2);
      part(3,2.91,-.15,j*1.11,.39,.39,.39,2);
    }
    for(let i=-4;i<=4;i++)part(1,3.34,-.36,i*.134,.07,.57,.055);
    function paint(t:number,q:number){
      const a=0.62+.43*Math.sin(.55*t)+q*2.65+pen.x,h=0.37+.42*pen.y;
      eye.position.set(Math.sin(a)*Math.cos(h),Math.sin(h),Math.cos(a)*Math.cos(h)).multiplyScalar(12/Math.min(1,eye.aspect*.91));
      eye.lookAt(0,0,0);
      wheels.forEach(m=>m.rotation.z=-1.15*t);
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
  <header><p>Roadster</p><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Orbit</button></header><article class="art"><canvas {@attach show} aria-label="a cherry-red open roadster with sculpted fenders and two ivory bucket seats"></canvas></article><h1>Vesper</h1>
</main>

<style>
  main {--sheet:#0f1014;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f3b623 3%,#3c9983 21%,#e84f54 29%,#112820 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.16em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#fce8bd;clip-path:polygon(0 0,42% 0,42% 100%,0 100%,0 0,57% 0,100% 0,100% 70%,57% 70%,57% 0)}
  h1 {margin:0;font:540 min(22.00vw,13dvh)/.99 "Fraunces Variable",serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:5px}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} h1 {text-align:right} .art {border-radius:0 0 0 15vw}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(13.27vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(9.48vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} h1 {text-align:left}}
</style>
