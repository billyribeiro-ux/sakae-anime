<script lang="ts">
  import '@fontsource-variable/newsreader';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,stage=new T.Scene(),view=new T.WebGLRenderer({canvas:node,context:gl});
    stage.background=new T.Color(0xf4deaa);
    const eye=new T.PerspectiveCamera(33,1,.1,90);
    const panel=new T.DirectionalLight(0xfff0d8,3.3),edge=new T.DirectionalLight(0xdceaff,3.2);
    panel.position.set(5,7,3);edge.position.set(-3,2,-6);
    stage.add(panel,edge,new T.HemisphereLight(0xffffff,0x998f93,1.82));
    const colors=[0xe63e19,0xffe7bf,0x123947,0xfffdd7,0x14141a,0x182936,0xf4deaa];
    const films=colors.map((color,i)=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:[.23,.22,.51,.48,.7,.18,.92][i],metalness:[.4,.61,.2,0,.06,.31,0][i],emissive:i===3?color:0}));
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,36).rotateX(1.571),new T.SphereGeometry(.5,30,22),new T.TorusGeometry(.445,.055,10,40)];
    const pen=new T.Vector2();
    function part(i:number,x:number,y:number,z:number,w:number,h=w,d=w,f=0,root:T.Object3D=stage){
      const obj=new T.Mesh(dies[f],films[i]);
      obj.position.set(x,y,z);obj.scale.set(w,h,d);root.add(obj);return obj
    }
    const axle=2.07,rim=1.48,track=1.25;
    const wheels:T.Group[]=[];
    for(const j of [-1,1])for(const k of [-1,1]){
      const wheel=new T.Group();wheel.position.set(axle*j,-1.2+rim*.5,k*track);stage.add(wheel);wheels.push(wheel);
      part(4,0,0,0,rim,rim,.43,1,wheel);
      part(1,0,0,k*.22,rim*.74,rim*.74,.04,1,wheel);
      part(5,0,0,k*.25,rim*.6,rim*.6,.03,1,wheel);
      for(let b=0;b<4;b++)part(1,0,0,k*.28,.047,rim*.59,.05,0,wheel).rotation.z=b*Math.PI/4;
      part(0,0,0,k*.32,.18,.18,.05,1,wheel);
    }
    part(4,0,-1.21,0,6.5,.049,2.93,2);
    
    part(1,0,-.18,0,5.92,.94,2.48);
    part(5,-.64,.89,0,4.47,1.23,2.32);
    part(0,-.64,1.54,0,4.62,.18,2.47);
    
    for(const j of [-1,1]){
      part(3,3,.01,.89*j,.44,.44,.13,1).rotation.y=1.57;
      part(0,-.55,.85,j*1.17,.15,1.25,.11);
      part(2,0,-.47,j*1.27,5.83,.15,.13);
    }
    part(4,-3.11,.31,0,1.32,1.32,.47,1).rotation.y=1.571;
    part(2,2.98,-.07,0,.11,.45,1.2);
    function paint(t:number,q:number){
      const a=-0.82+.43*Math.sin(.55*t)+q*2.65+pen.x,h=0.21+.42*pen.y;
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
  <p>Urban utility</p><div class="art"><canvas {@attach show} aria-label="a cream safari runabout with an orange roof and rear luggage case"></canvas></div><footer><h1>Menta</h1><label><span>Orbit</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></footer>
</main>

<style>
  main {--sheet:#fffff8;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#ebaf49 3%,#1f535a 21%,#e23317 29%,#f8efda 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.16em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#1f535a;clip-path:polygon(0 0,42% 0,42% 100%,0 100%,0 0,57% 0,100% 0,100% 70%,57% 70%,57% 0)}
  h1 {margin:0;font:540 min(22.00vw,13dvh)/.99 "Newsreader Variable",serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  footer {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} p {justify-self:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(15.92vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(11.37vw,16dvh)} main {grid-template-columns:3fr 2fr;grid-template-rows:auto 1fr} .art {grid-area:1/1/3/2} footer {align-self:end} p {justify-self:start}}
</style>
