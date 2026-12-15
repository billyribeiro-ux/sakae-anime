<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  const enamel=['#b44726','#278477','#da9a3a','#f1e3aa','#18383e','#122927'];
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,screen=new T.WebGLRenderer({canvas:node,context:gl});
    const space=new T.Scene(),actor=new T.Group(),camera=new T.PerspectiveCamera(40,1,.1,90);
    space.background=new T.Color('#122927');
    const beam=new T.DirectionalLight(0xfff4df,3.5),edge=new T.DirectionalLight('#f1e3aa',2.9);
    beam.position.set(-4,8,5); edge.position.set(4,2,-5);
    space.add(actor,beam,edge,new T.HemisphereLight(0xffffff,'#18383e',1.34));
    screen.shadowMap.enabled=beam.castShadow=true;
    beam.shadow.normalBias=.024;beam.shadow.mapSize.set(512,512);
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(), new T.SphereGeometry(.5,16,12), new T.CylinderGeometry(.5,.5,1,24), new T.ConeGeometry(.5,1,18), new T.TorusGeometry(.43,.07,8,32), new T.OctahedronGeometry(.57), new T.CapsuleGeometry(.32,.46,4,12)];
    const glaze=enamel.map((color,i)=>new T.MeshStandardMaterial({color,metalness:i===2?.56:.08,roughness:i===2?.25:.59,side:T.DoubleSide}));
    function part(k:number,hue:number,x:number,y:number,z:number,w:number,h=w,d=w,root:T.Object3D=actor){
      const m=new T.Mesh(dies[k],glaze[hue]);m.position.set(x,y,z);
      m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;
      root.add(m);return m
    }
    const pen=new T.Vector2();
    
    
    part(1,1,-.51,-.26,0,3.08,2.31,2.35);
    for(const x of [-1.41,.29])for(const z of [-.67,.67]){
      part(2,1,x,-1.39,z,.79,1.48);part(2,2,x,-2.04,z,.87,.26)
    }
    const head=new T.Group();actor.add(head);head.position.set(.91,.52,0);
    part(1,1,0,0,0,1.97,2.04,2.01,head);
    for(const j of [-1,1]){
      part(1,0,-.52,0,j*.94,1.21,1.74,.51,head);
      part(1,4,.54,.17,j*.83,.19,.21,.19,head);
      part(3,3,.97,-.44,j*.47,.25,.82,.26,head).rotation.z=-1.92;
    }
    const curve=new T.CatmullRomCurve3([[.61,0],[1.07,-.34],[1.21,-1.16],[1.69,-1.31],[1.94,-.84]].map(([x,y])=>new T.Vector3(x,y,0)));
    part(dies.push(new T.TubeGeometry(curve,36,.24,12))-1,1,0,0,0,1,1,1,head);
    part(2,2,0,1.06,0,.96,.32,.96,head);
    for(let i=0;i<5;i++)part(3,2,.33*Math.cos(i*1.257),1.37,.33*Math.sin(i*1.257),.39,.62,.39,head);
    
    function paint(t:number,q:number){
      const a=0.41+.29*Math.sin(.49*t)+q*2.46+pen.x,tilt=0.23+.47*pen.y;
      camera.position.set(Math.sin(a)*Math.cos(tilt),Math.sin(tilt),Math.cos(a)*Math.cos(tilt))
        .multiplyScalar(10.88/Math.min(1,camera.aspect*1.12));
      camera.lookAt(0,0,0);
      head.rotation.z=.21*Math.sin(1.84*t);
      screen.render(space,camera);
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
      screen.setSize(w*scale,h*scale,false);camera.aspect=w/h;camera.updateProjectionMatrix();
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
      for(const resource of [...dies,...glaze])resource.dispose();
      beam.shadow.dispose();
      screen.dispose();screen.forceContextLoss();
    };
  };
</script>

<main>
  <header><p>Tin elephant</p><h1>Little tusk</h1></header><article class="art"><canvas {@attach show} aria-label="a teal toy elephant with a curling trunk and a brass crown"></canvas></article><footer><label><span>Turn piece</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></footer>
</main>

<style>
  main {--sheet:#0d1f1f;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#da9a3a 3%,#278477 21%,#b44726 29%,#122927 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#f1e3aa;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:740 min(9.22vw,13dvh)/.99 "Plus Jakarta Sans Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .art {border-radius:50vw 50vw 1vw 1vw}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(5.20vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(3.71vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} header {align-self:center}}
</style>
