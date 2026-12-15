<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  const count=231,palette=["#f2ae4d","#9c2b19","#dc7728","#f9e6bc","#402738"].map(c=>new T.Color(c));
  let on=$state(false);
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    const ctx=node.getContext('webgl2',{antialias:true});
    if(!ctx){node.style.opacity='0';return}
    const gl=ctx,renderer=new T.WebGLRenderer({canvas:node,context:gl});
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.1,40),pen=new T.Vector2();
    scene.background=new T.Color('#211518');
    const light=new T.DirectionalLight(0xfff6e1,3.23);
    light.position.set(-5,7,4);
    const side=new T.PointLight(0x98d8ff,112);side.position.set(4,-1,-3);
    const solid=new T.OctahedronGeometry(.51);
    const paintwork=new T.MeshStandardMaterial({roughness:.43,metalness:.21,side:T.DoubleSide});
    const array=new T.InstancedMesh(solid,paintwork,count);
    array.frustumCulled=false;
    array.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(array,light,side,new T.HemisphereLight(0xffffff,0xa396ab,1.47));
    const joint=new T.Object3D();
    for(let i=0;i<count;i++)array.setColorAt(i,palette[i%3]);
    const {sin,cos,sqrt}=Math;
    function paint(t:number,q:number){
      const orbit=.28+1.86*q+pen.x+.26*Math.sin(t*.62),height=0.15+.63*pen.y;
      camera.position.set(Math.sin(orbit)*Math.cos(height),Math.sin(height),Math.cos(orbit)*Math.cos(height))
        .multiplyScalar(10/Math.min(1,camera.aspect*1.06));
      camera.lookAt(0,0,0);
      for(let i=0;i<count;i++){
        const u=i/(count-1),b=i*2.39996;
        const a=b+.51*t,r=.56+1.66*sqrt(u);
        joint.position.set(r*cos(a),2.02-3.94*u+.39*sin(3*a+t),r*sin(a));
        joint.rotation.set(.13,t+i,.03);
        joint.scale.set(.21,.74+.49*cos(b),.21);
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
  <figure class="stage"><canvas {@attach render} aria-label="a curtain of amber prisms suspended in a twisting helix"></canvas></figure><aside><h1>Chandelier</h1><p>Theatre light</p><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Orbit</button></aside>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#161516}
  h1 {margin:0;font:400 min(15.833vw,13dvh)/1 'Instrument Serif',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#dc7728 5%,#f2ae4d 14%,#9c2b19 25%,#211518 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:0}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {border-block:1px solid;padding:.5em 0}
  .stage {border-radius:0}
  main {grid-template-rows:1fr auto} aside {display:grid;justify-items:start;align-content:start;gap:1.5dvh;justify-items:center}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(15.83vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(13.75vw,16dvh)} aside {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}}
</style>
