<script lang="ts">
  import '@fontsource-variable/unbounded';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const ctx=node.getContext('webgl2',{antialias:true});
    if(!ctx){node.style.opacity='0';return}
    const gl=ctx,view=new T.WebGLRenderer({canvas:node,context:gl});
    const room=new T.Scene(),camera=new T.PerspectiveCamera(73,1,.1,180);
    room.background=new T.Color(0x251237);room.fog=new T.FogExp2(0x251237,0.038);
    const sun=new T.DirectionalLight(0xffeddc,3.2);
    sun.position.set(-7,13,5);sun.castShadow=true;
    sun.shadow.mapSize.set(1024,1024);
    Object.assign(sun.shadow.camera,{left:-17,right:17,bottom:-17,top:17,far:60});
    sun.shadow.normalBias=.019;view.shadowMap.enabled=true;
    room.add(sun,new T.HemisphereLight(0xe6eeff,0x81706c,1.48));
    const paints=[0x722494,0x273051,0xb82877,0xfc4097].map((color,i)=>new T.MeshStandardMaterial({color,roughness:i===2?.25:.68,metalness:i===2?.53:0,emissive:i===3?color:0,emissiveIntensity:1.3,side:T.DoubleSide}));
    const forms:T.BufferGeometry[]=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,36),new T.SphereGeometry(.5,32,24),new T.TorusGeometry(.48,.02,10,64)];
    function add(i:number,x:number,y:number,z:number,w:number,h=w,d=w,k=0){
      const m=new T.Mesh(forms[k],paints[i]);
      m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=m.receiveShadow=i!==3;
      room.add(m);return m
    }
    const pen=new T.Vector2();
    
    add(1,0,-.15,-10,34,.27,90);
    for(const j of [-1,1]){
      add(2,j*1.2,0,-10,.16,.27,90);add(0,j*6,.41,-10,5,.84,90);
      for(let i=0;i<19;i++){
        add(i%3===0?3:0,j*3.5,5,14-3.3*i,.41,12.42,.51).rotation.z=j*.617;
        add(1,0,.03,14-3.3*i,3.24,.12,.64);
      }
    }
    function paint(t:number,q:number){
      const a=.32*t,u=Math.sin(a),v=Math.cos(a),x=pen.x*3,y=pen.y*3;
      camera.position.set(1.8*u+x,2.3+v+y,7+7*u-23*q);camera.lookAt(0,3.7,-37);camera.rotateZ(.12*v);
      view.render(room,camera);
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
      const scale=Math.min(devicePixelRatio,1.65,1128/Math.max(w,h));
      view.setSize(w*scale,h*scale,false);camera.aspect=w/h;camera.updateProjectionMatrix();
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
      for(const x of [...forms,...paints])x.dispose();
      sun.shadow.dispose();view.dispose();view.forceContextLoss();
    };
  };
</script>

<main>
  <article class="art"><canvas {@attach show} aria-label="a dark rail station with fluorescent triangular ribs and a pair of reflective tracks"></canvas></article><aside><label><span>Viewpoint</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label><p>Departure path</p></aside><h1>PRISM RAIL</h1>
</main>

<style>
  main {--sheet:#190f24;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);align-content:space-between;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#36d8c7 3%,#6245f3 21%,#d62d78 29%,#160c32 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.16em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#ffe477;clip-path:polygon(0 0,42% 0,42% 100%,0 100%,0 0,57% 0,100% 0,100% 70%,57% 70%,57% 0)}
  h1 {margin:0;font:740 min(8.09vw,13dvh)/.99 "Unbounded Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  .art {position:absolute;inset:0;z-index:-1} .art::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#190f24fb,transparent 36% 64%,#190f24fa)}
  aside {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-bottom:1px solid}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(8.09vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(6.74vw,16dvh)} h1 {text-align:right}}
</style>
