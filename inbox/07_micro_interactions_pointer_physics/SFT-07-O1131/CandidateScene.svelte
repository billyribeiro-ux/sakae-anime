<script lang="ts">
  import '@fontsource-variable/newsreader';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,display=new T.WebGLRenderer({canvas:node,context:gl});
    const world=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.09,130);
    world.background=new T.Color(0xf8efda);
    const pen=new T.Vector2();
    let seed=137;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {sin,cos,pow,abs,max,min,sqrt,PI}=Math,turn=PI*2;
    const count=441,matrix=new T.Object3D();
    const shape=new T.IcosahedronGeometry(.5,1);
    const finish=new T.MeshStandardMaterial({roughness:.38,metalness:.29,emissive:0x2a2437,emissiveIntensity:.024});
    const batch=new T.InstancedMesh(shape,finish,count);
    batch.frustumCulled=false;
    const lamp=new T.DirectionalLight(0xfff1d7,3.8),edge=new T.DirectionalLight(0x2a2437,2.3);
    lamp.position.set(-4,6,5);edge.position.set(2,2,-4);
    world.add(batch,lamp,edge,new T.HemisphereLight(0xf0f7ff,0x876e74,1.71));
    const colors=[0x1f535a,0xebaf49,0x2a2437].map(c=>new T.Color(c));
    const seeds=Array.from({length:count},(_,i)=>{
      batch.setColorAt(i,colors[Math.floor(i*3/count)]);
      return [rand(),rand(),rand()]
    });
    function paint(t:number,q:number){
      const az=.31*sin(t*.39)+pen.x*0.23,el=.84+.31*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((9.48)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      const px=pen.x*5,py=pen.y*5;
      for(let i=0;i<count;i++){
        const [u,v,w]=seeds[i],f=i/count,a=turn*f,b=turn*u;
        const x=(i%21-10)*.267,z=(Math.floor(i/21)-10)*.267,r=Math.hypot(x-px,z-py);matrix.position.set(x,(.47+q*.58)*sin(5*r-t*3)*Math.exp(-r*.42),z);matrix.scale.setScalar(.23);
        matrix.updateMatrix();batch.setMatrixAt(i,matrix.matrix);
      }
      batch.instanceMatrix.needsUpdate=true;
      display.render(world,camera);
    }
    const policy=matchMedia('(prefers-reduced-motion: reduce)');
    const controller=new AbortController(), options={signal:controller.signal};
    let running=false, frame=0, last=0, t=0, goal=0, amount=0;
    const aim=new T.Vector2(),velocity=new T.Vector2();
    function advance(stamp:number) {
      const dt=last?Math.min(.06,(stamp-last)*.001):0;
      t+=dt;last=stamp;
      amount=policy.matches?goal:goal+(amount-goal)*Math.exp(-7*dt);
      if(policy.matches){pen.copy(aim);velocity.set(0,0)}
      else{
        velocity.x+=(aim.x-pen.x)*70*dt;
        velocity.y+=(aim.y-pen.y)*70*dt;
        velocity.multiplyScalar(Math.exp(-10*dt));
        pen.addScaledVector(velocity,dt);
      }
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
      aim.set(e.offsetX/node.clientWidth-.5,.5-e.offsetY/node.clientHeight);
      if(policy.matches)resume()
    },options);
    node.addEventListener('pointerleave',()=>{aim.set(0,0);if(policy.matches)resume()},options);
    return ()=>{
      cancelAnimationFrame(frame);controller.abort();size.disconnect();sight.disconnect();
      change=()=>{};
      batch.dispose();shape.dispose();finish.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <header><p>Surface springs</p><label><span>Strength</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></header><section class="art"><canvas {@attach show} aria-label="a shallow ivory ripple pool of rounded pebbles"></canvas></section><h1>Pebble pool</h1>
</main>

<style>
  main {--sheet:#fffff8;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#ebaf49 3%,#1f535a 21%,#e23317 29%,#f8efda 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#1f535a;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:540 min(12.83vw,13dvh)/.99 "Newsreader Variable",serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} h1 {text-align:right} .art {border-radius:1vw 18vw 0 0}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(7.24vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(5.17vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} h1 {text-align:left}}
</style>
