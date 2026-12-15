<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  const enamel=['#d6d3bf','#95364c','#ffca64','#ff4b14','#292437','#15171d'];
  let on=$state(false);
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,screen=new T.WebGLRenderer({canvas:node,context:gl});
    const space=new T.Scene(),actor=new T.Group(),camera=new T.PerspectiveCamera(40,1,.1,90);
    space.background=new T.Color('#15171d');
    const beam=new T.DirectionalLight(0xfff4df,3.5),edge=new T.DirectionalLight('#ff4b14',2.9);
    beam.position.set(-4,8,5); edge.position.set(4,2,-5);
    space.add(actor,beam,edge,new T.HemisphereLight(0xffffff,'#292437',1.34));
    
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(), new T.SphereGeometry(.5,16,12), new T.CylinderGeometry(.5,.5,1,24), new T.ConeGeometry(.5,1,18), new T.TorusGeometry(.43,.07,8,32), new T.OctahedronGeometry(.57), new T.CapsuleGeometry(.32,.46,4,12)];
    const glaze=enamel.map((color,i)=>new T.MeshStandardMaterial({color,metalness:i===2?.56:.08,roughness:i===2?.25:.59,side:T.DoubleSide}));
    function part(k:number,hue:number,x:number,y:number,z:number,w:number,h=w,d=w,root:T.Object3D=actor){
      const m=new T.Mesh(dies[k],glaze[hue]);m.position.set(x,y,z);
      m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;
      root.add(m);return m
    }
    const pen=new T.Vector2();
    
    function stack(x:number,z:number,floors:number,width:number,kind:number,facade:number,twist=0,slope=0){
      const column=new T.Group();actor.add(column);column.position.set(x,-2.15,z);
      for(let i=0;i<floors;i++){
        const pitch=width*(1-i*slope);
        const floor=part(kind,facade,0,i*.28,0,pitch,.27,pitch,column);
        floor.rotation.y=i*twist;
        const belt=part(kind,4,0,i*.28+.14,0,pitch+.11,.064,pitch+.11,column);
        belt.rotation.y=floor.rotation.y;
      }
      return column
    }
    part(0,4,0,-2.34,0,5.08,.34,5.08);
    
    stack(-1.42,-.94,14,1.71,0,0,.021,.036);
    stack(.63,-.93,19,1.31,0,1,.031,.031);
    stack(1.34,1.01,9,1.81,0,0,0,.014);
    stack(-1.16,1.21,5,1.69,0,1);
    
    
    const light=new T.PointLight(0xffc472,21,7);actor.add(light);
    const ball=part(1,2,0,.4,1.61,.44);
    
    function paint(t:number,q:number){
      const a=0.44+.35*Math.sin(.52*t)+q*2.8+pen.x,tilt=0.41+.47*pen.y;
      camera.position.set(Math.sin(a)*Math.cos(tilt),Math.sin(tilt),Math.cos(a)*Math.cos(tilt))
        .multiplyScalar(11/Math.min(1,camera.aspect*1.12));
      camera.lookAt(0,0,0);
      ball.position.set(2.11*Math.sin(t),.46+Math.cos(t),1.71);light.position.copy(ball.position);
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
  <header><p>Warehouse district</p><h1>Late shift</h1></header><article class="stage"><canvas {@attach render} aria-label="three stepped industrial towers under a moving orb of light"></canvas></article><footer><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Fly around</button></footer>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#161516}
  h1 {margin:0;font:400 min(15.833vw,13dvh)/1 'Instrument Serif',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#ffca64 5%,#d6d3bf 14%,#95364c 25%,#15171d 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:32px}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-family:ui-monospace,monospace;font-weight:600} p::before {content:"";display:inline-block;margin-right:.8em;width:.7em;height:.7em;background:currentColor}
  .stage {clip-path:polygon(0 0,100% 0,100% 92%,88% 100%,0 100%)}
  main {grid-template-rows:auto 1fr auto} header {display:grid;justify-items:start;align-content:start;gap:1.5dvh;justify-items:end} footer {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(8.27vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(6.67vw,16dvh)} main {grid-template-columns:3fr 2fr;grid-template-rows:auto 1fr} .stage {grid-area:1/1/3/2} footer {align-self:start;justify-self:end}}
  button::before {content:"";display:inline-block;inline-size:.68em;block-size:.68em;margin-right:.71em;border:1px solid;transform:rotate(45deg)} button[aria-pressed=true]::before {background:currentColor}
</style>
