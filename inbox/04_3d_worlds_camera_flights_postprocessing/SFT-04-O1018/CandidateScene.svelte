<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const ctx=node.getContext('webgl2',{antialias:true});
    if(!ctx){node.style.opacity='0';return}
    const gl=ctx,view=new T.WebGLRenderer({canvas:node,context:gl});
    const room=new T.Scene(),camera=new T.PerspectiveCamera(82,1,.1,180);
    room.background=new T.Color(0x220d15);room.fog=new T.FogExp2(0x220d15,0.056);
    const sun=new T.DirectionalLight(0xffeddc,3.2);
    sun.position.set(-7,13,5);sun.castShadow=true;
    sun.shadow.mapSize.set(1024,1024);
    Object.assign(sun.shadow.camera,{left:-17,right:17,bottom:-17,top:17,far:60});
    sun.shadow.normalBias=.019;view.shadowMap.enabled=true;
    room.add(sun,new T.HemisphereLight(0xe6eeff,0x81706c,1.48));
    const paints=[0x691e28,0xb44321,0xb78146,0xffaa6c].map((color,i)=>new T.MeshStandardMaterial({color,roughness:i===2?.25:.68,metalness:i===2?.53:0,emissive:i===3?color:0,emissiveIntensity:1.3,side:T.DoubleSide}));
    const forms:T.BufferGeometry[]=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,36),new T.SphereGeometry(.5,32,24),new T.TorusGeometry(.48,.02,10,64)];
    function add(i:number,x:number,y:number,z:number,w:number,h=w,d=w,k=0){
      const m=new T.Mesh(forms[k],paints[i]);
      m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=m.receiveShadow=i!==3;
      room.add(m);return m
    }
    const pen=new T.Vector2();
    
    const rail:T.Vector3[]=[];
    for(let i=0;i<128;i++){
      const a=i*.175,r=5.23;
      add(i%2,r*Math.sin(a),-i*.24,r*Math.cos(a),1.28,.21,4.2).rotation.y=a;
      add(2,3.15*Math.sin(a),.59-i*.24,3.15*Math.cos(a),.044,1.22,.044);
      rail.push(new T.Vector3(3.15*Math.sin(a),1.19-i*.24,3.15*Math.cos(a)));
    }
    add(3,0,0,0,1,1,1,forms.push(new T.TubeGeometry(new T.CatmullRomCurve3(rail),220,.082,5))-1);
    function paint(t:number,q:number){
      const a=.32*t,u=Math.sin(a),v=Math.cos(a),x=pen.x*3,y=pen.y*3;
      camera.position.set(x,6+u*2-q*7,1.3+y);camera.lookAt(0,-17,0);camera.rotateZ(a);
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
  <section class="art"><canvas {@attach show} aria-label="a spiral staircase suspended above a bottomless red well"></canvas></section><header><h1>Echo pit</h1><p>Infinite stair</p></header><footer><label><span>Viewpoint</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></footer>
</main>

<style>
  main {--sheet:#0f1014;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);align-content:space-between;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f3b623 3%,#3c9983 21%,#e84f54 29%,#112820 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.16em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#fce8bd;clip-path:polygon(0 0,42% 0,42% 100%,0 100%,0 0,57% 0,100% 0,100% 70%,57% 70%,57% 0)}
  h1 {margin:0;font:540 min(17.65vw,13dvh)/.99 "Fraunces Variable",serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  .art {position:absolute;inset:0;z-index:-1} .art::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#0f1014fb,transparent 36% 64%,#0f1014fa)}
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} footer {justify-self:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(17.65vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(14.71vw,16dvh)} main {padding-inline:7vw} footer {justify-self:start}}
</style>
