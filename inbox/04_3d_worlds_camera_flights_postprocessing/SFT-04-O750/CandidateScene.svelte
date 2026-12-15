<script lang="ts">
  import '@fontsource-variable/unbounded';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  const count=482,palette=["#40d6ac","#6925c4","#fa5994","#ffad35","#301948"].map(c=>new T.Color(c));
  let on=$state(false);
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    const ctx=node.getContext('webgl2',{antialias:true});
    if(!ctx){node.style.opacity='0';return}
    const gl=ctx,renderer=new T.WebGLRenderer({canvas:node,context:gl});
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.1,40),pen=new T.Vector2();
    scene.background=new T.Color('#271534');
    const light=new T.DirectionalLight(0xfff6e1,3.23);
    light.position.set(-5,7,4);
    const side=new T.PointLight(0x98d8ff,112);side.position.set(4,-1,-3);
    const solid=new T.BoxGeometry();
    const paintwork=new T.MeshStandardMaterial({roughness:.43,metalness:.21,side:T.DoubleSide});
    const array=new T.InstancedMesh(solid,paintwork,count);
    array.frustumCulled=false;
    array.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(array,light,side,new T.HemisphereLight(0xffffff,0xa396ab,1.47));
    const joint=new T.Object3D();
    for(let i=0;i<count;i++)array.setColorAt(i,palette[i%4]);
    const {sin,cos}=Math;
    function paint(t:number,q:number){
      const orbit=.28+1.86*q+pen.x+.26*Math.sin(t*.62),height=0.47+.63*pen.y;
      camera.position.set(Math.sin(orbit)*Math.cos(height),Math.sin(height),Math.cos(orbit)*Math.cos(height))
        .multiplyScalar(10/Math.min(1,camera.aspect*1.06));
      camera.lookAt(0,0,0);
      for(let i=0;i<count;i++){
        const u=i/(count-1),b=i*2.39996;
        const h=(u+.13*t)%1,a=b*.21+6*h,r=.81+.74*cos(6*h)+.68*sin(b);
        joint.position.set(r*cos(a),2.56-5.12*h,r*sin(a));
        joint.rotation.set(b+t*2,a+t,b+.4*t);
        joint.scale.set(.14,.39,.035);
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
  <section class="stage"><canvas {@attach render} aria-label="multicolor confetti coiling into a falling garland"></canvas></section><header><p>Festival confetti</p><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Orbit</button></header><h1>STREAMER</h1>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#271534}
  h1 {margin:0;font:700 min(10.440vw,13dvh)/1 'Unbounded Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#fa5994 5%,#40d6ac 14%,#6925c4 25%,#271534 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:32px}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  .stage {position:absolute;inset:0;z-index:-1}
  .stage::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#161516fc,transparent 35% 65%,#161516fa)}
  p {border-block:1px solid;padding:.5em 0}
  main {align-content:space-between} header {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(10.44vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(9.07vw,16dvh)} main {padding:6dvh 7vw} h1 {text-align:right}}
</style>
