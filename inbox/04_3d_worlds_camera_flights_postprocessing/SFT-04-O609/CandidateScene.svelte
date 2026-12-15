<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  const enamel=['#ff5315','#226cca','#fff1cd','#68e0b2','#213646','#0d1c26'];
  
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,screen=new T.WebGLRenderer({canvas:node,context:gl});
    const space=new T.Scene(),actor=new T.Group(),camera=new T.PerspectiveCamera(40,1,.1,90);
    space.background=new T.Color('#0d1c26');
    const beam=new T.DirectionalLight(0xfff4df,3.5),edge=new T.DirectionalLight('#68e0b2',2.9);
    beam.position.set(-4,8,5); edge.position.set(4,2,-5);
    space.add(actor,beam,edge,new T.HemisphereLight(0xffffff,'#213646',1.34));
    
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(), new T.SphereGeometry(.5,16,12), new T.CylinderGeometry(.5,.5,1,24), new T.ConeGeometry(.5,1,18), new T.TorusGeometry(.43,.07,8,32), new T.OctahedronGeometry(.57), new T.CapsuleGeometry(.32,.46,4,12)];
    const glaze=enamel.map((color,i)=>new T.MeshStandardMaterial({color,metalness:i===2?.56:.08,roughness:i===2?.25:.59,side:T.DoubleSide}));
    function part(k:number,hue:number,x:number,y:number,z:number,w:number,h=w,d=w,root:T.Object3D=actor){
      const m=new T.Mesh(dies[k],glaze[hue]);m.position.set(x,y,z);
      m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;
      root.add(m);return m
    }
    const pen=new T.Vector2();
    
    const leaves:T.Object3D[]=[];
    const up=new T.Vector3(0,1,0);
    function fork(base:T.Vector3,d:T.Vector3,length:number,step:number,seed:number){
      const tip=base.clone().addScaledVector(d,length),mid=base.clone().lerp(tip,.5);
      const branch=part(2,1,mid.x,mid.y,mid.z,.061+.041*step,length+.04,.061+.041*step);
      branch.quaternion.setFromUnitVectors(up,d);
      if(step===0){
        leaves.push(part(4,3,tip.x,tip.y,tip.z,.24,.25,.12));return
      }
      for(let j=0;j<2;j++){
        const u=seed*11+j*17.9;
        const theta=j*Math.PI;
        const a=.62*(1+.27*Math.sin(u))*(.84+.38*step/6);
        const dir=new T.Vector3(Math.sin(a)*Math.cos(theta)+(0),Math.cos(a),Math.sin(a)*Math.sin(theta));
        dir.addScaledVector(d,.54).normalize();
        fork(tip,dir,length*.72,step-1,u);
      }
    }
    fork(new T.Vector3(0,-2.22,0),up,1.28,6,.41);
    part(5,4,0,-2.32,0,4.07,.54,2.71);
    function paint(t:number,q:number){
      const a=-0.21+.35*Math.sin(.52*t)+q*2.8+pen.x,tilt=0.28+.47*pen.y;
      camera.position.set(Math.sin(a)*Math.cos(tilt),Math.sin(tilt),Math.cos(a)*Math.cos(tilt))
        .multiplyScalar(8.83/Math.min(1,camera.aspect*1.12));
      camera.lookAt(0,0,0);
      actor.rotation.z=.062*Math.sin(t*1.41);leaves.forEach((m,i)=>m.rotation.z=.38*Math.sin(i+t*2.2));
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
      const scale=Math.min(devicePixelRatio,1.65,1020/Math.max(w,h));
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
      
      screen.dispose();screen.forceContextLoss();
    };
  };
</script>

<main>
  <p>Reef ecology</p><figure class="stage"><canvas {@attach render} aria-label="a blue sea fan resting on a mound of coral"></canvas></figure><footer><h1>SEAFAN</h1><label>Inspect<input type="range" min="0" max="100" value="0" oninput={e => change(e.currentTarget.valueAsNumber/100)} /></label></footer>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#162733}
  h1 {margin:0;font:700 min(16.450vw,13dvh)/1 'Space Grotesk Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#fff1cd 5%,#ff5315 14%,#226cca 25%,#0d1c26 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-weight:600;border-left:2px solid;padding-left:1em}
  .stage {border-radius:50% 50% 0 0}
  main {grid-template-rows:auto 1fr auto} footer {display:grid;justify-items:start;align-content:start;gap:1.5dvh;justify-items:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(8.59vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(6.93vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:auto 1fr} .stage {grid-area:1/2/3/3} footer {align-self:center;justify-items:start} p {justify-self:start}}
</style>
