<script lang="ts">
  import '@fontsource-variable/archivo';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,stage=new T.Scene(),view=new T.WebGLRenderer({canvas:node,context:gl});
    stage.background=new T.Color(0xfff2cf);
    const eye=new T.PerspectiveCamera(33,1,.1,90);
    const panel=new T.DirectionalLight(0xfff0d8,3.3),edge=new T.DirectionalLight(0xdceaff,3.2);
    panel.position.set(5,7,3);edge.position.set(-3,2,-6);
    stage.add(panel,edge,new T.HemisphereLight(0xffffff,0x998f93,1.82));
    const colors=[0xed2614,0x15304a,0xf2af17,0xffffe5,0x14141a,0x182936,0xfff2cf];
    const films=colors.map((color,i)=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:[.23,.22,.51,.48,.7,.18,.92][i],metalness:[.4,.61,.2,0,.06,.31,0][i],emissive:i===3?color:0}));
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,36).rotateX(1.571),new T.SphereGeometry(.5,30,22),new T.TorusGeometry(.445,.055,10,40)];
    const pen=new T.Vector2();
    function part(i:number,x:number,y:number,z:number,w:number,h=w,d=w,f=0,root:T.Object3D=stage){
      const obj=new T.Mesh(dies[f],films[i]);
      obj.position.set(x,y,z);obj.scale.set(w,h,d);root.add(obj);return obj
    }
    
    const path=Array.from({length:180},(_,j)=>new T.Vector3(.68*Math.cos(j*.246),j/179,.68*Math.sin(j*.246)));
    const coil=part(0,0,-1.68,0,1,3.6,1,dies.push(new T.TubeGeometry(new T.CatmullRomCurve3(path),226,.102,8))-1);
    part(1,0,-.76,0,.84,.84,2.6,1).rotation.x=1.571;
    part(2,0,.42,0,.43,.43,2.74,1).rotation.x=1.571;
    part(1,0,-1.74,0,1.93,1.93,.26,1).rotation.x=1.571;
    const cap=part(1,0,1.62,0,1.88,1.88,.33,1);cap.rotation.x=1.571;
    stage.rotation.z=-.51;
    function paint(t:number,q:number){
      const a=0.6+.43*Math.sin(.55*t)+q*2.65+pen.x,h=0.38+.42*pen.y;
      eye.position.set(Math.sin(a)*Math.cos(h),Math.sin(h),Math.cos(a)*Math.cos(h)).multiplyScalar(9/Math.min(1,eye.aspect*1.32));
      eye.lookAt(0,0,0);
      coil.scale.y=3.12+.48*Math.sin(t*2);cap.position.y=coil.scale.y-1.68;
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
  <header><h1>SHOCK</h1><p>Suspension</p></header><aside><label><span>Examine</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></aside><section class="art"><canvas {@attach show} aria-label="a red coil spring compressing over a dark polished damper"></canvas></section>
</main>

<style>
  main {--sheet:#f5f2eb;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto 1fr;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f4b525 3%,#164cd9 21%,#df2c17 29%,#f4db91 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.16em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#df2c17;clip-path:polygon(0 0,42% 0,42% 100%,0 100%,0 0,57% 0,100% 0,100% 70%,57% 70%,57% 0)}
  h1 {margin:0;font:740 min(20.28vw,13dvh)/.99 "Archivo Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} aside {justify-self:end} .art {border-inline:1px solid}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(11.44vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(8.17vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} aside {justify-self:start}}
</style>
