<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  const count=38,palette=["#95364c","#ff4b14","#ffca64","#d6d3bf","#292437"].map(c=>new T.Color(c));
  let dial=$state(0);
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    const ctx=node.getContext('webgl2',{antialias:true});
    if(!ctx){node.style.opacity='0';return}
    const gl=ctx,renderer=new T.WebGLRenderer({canvas:node,context:gl});
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.1,40),pen=new T.Vector2();
    scene.background=new T.Color('#15171d');
    const light=new T.DirectionalLight(0xfff6e1,3.23);
    light.position.set(-5,7,4);
    const side=new T.PointLight(0x98d8ff,112);side.position.set(4,-1,-3);
    const solid=new T.CylinderGeometry(.5,.5,1,48);
    const paintwork=new T.MeshStandardMaterial({roughness:.43,metalness:.21,side:T.DoubleSide});
    const array=new T.InstancedMesh(solid,paintwork,count);
    array.frustumCulled=false;
    array.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(array,light,side,new T.HemisphereLight(0xffffff,0xa396ab,1.47));
    const joint=new T.Object3D();
    for(let i=0;i<count;i++)array.setColorAt(i,palette[i%2?2:1]);
    const {sin,cos,PI}=Math;
    function paint(t:number,q:number){
      const orbit=.28+1.86*q+pen.x+.26*Math.sin(t*.62),height=0.15+.63*pen.y;
      camera.position.set(Math.sin(orbit)*Math.cos(height),Math.sin(height),Math.cos(orbit)*Math.cos(height))
        .multiplyScalar(10/Math.min(1,camera.aspect*1.06));
      camera.lookAt(0,0,0);
      for(let i=0;i<count;i++){
        const u=i/(count-1);
        const a=u*12+1.8*t;
        joint.position.set(4.82*u-2.41,.74*sin(a),.74*cos(a));
        joint.rotation.set(0,0,PI/2);
        joint.scale.set(1.98,.11,1.98);
        joint.updateMatrix();
        array.setMatrixAt(i,joint.matrix);
      }
      array.instanceMatrix.needsUpdate=true;
      renderer.render(scene,camera);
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
      const scale=Math.min(devicePixelRatio,1.65,1060/Math.max(w,h));
      renderer.setSize(w*scale,h*scale,false);camera.aspect=w/h;camera.updateProjectionMatrix();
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
      array.dispose();solid.dispose();paintwork.dispose();renderer.dispose();renderer.forceContextLoss();
    };
  };
</script>

<main>
  <article class="stage"><canvas {@attach render} aria-label="a line of concentric disc cams turning in sequence"></canvas></article><header><p>Phase machine</p></header><footer><label><span>Tilt view <output>{dial}%</output></span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /></label><h1>Crankshaft</h1></footer>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#15171d}
  h1 {margin:0;font:400 min(15.833vw,13dvh)/1 'Instrument Serif',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#ffca64 5%,#95364c 14%,#ff4b14 25%,#15171d 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  .stage {position:absolute;inset:0;z-index:-1}
  .stage::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#161516fc,transparent 35% 65%,#161516fa)}
  p {font-family:ui-monospace,monospace;font-weight:600} p::before {content:"";display:inline-block;margin-right:.8em;width:.7em;height:.7em;background:currentColor}
  main {align-content:space-between} footer {display:grid;justify-items:start;align-content:start;gap:1.5dvh;justify-items:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(15.83vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(13.75vw,16dvh)} footer {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between} header {justify-self:end}}
  output {font-variant-numeric:tabular-nums;display:inline-block;text-align:right;width:4ch} label {font-family:ui-monospace,monospace;font-size:13px}
</style>
