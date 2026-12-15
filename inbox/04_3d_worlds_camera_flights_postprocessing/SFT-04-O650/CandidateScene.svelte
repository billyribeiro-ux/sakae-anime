<script lang="ts">
  import '@fontsource-variable/unbounded';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  const enamel=['#ff9d31','#7149df','#58e0d3','#e53172','#291853','#2e1123'];
  
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,screen=new T.WebGLRenderer({canvas:node,context:gl});
    const space=new T.Scene(),actor=new T.Group(),camera=new T.PerspectiveCamera(40,1,.1,90);
    space.background=new T.Color('#2e1123');
    const beam=new T.DirectionalLight(0xfff4df,3.5),edge=new T.DirectionalLight('#e53172',2.9);
    beam.position.set(-4,8,5); edge.position.set(4,2,-5);
    space.add(actor,beam,edge,new T.HemisphereLight(0xffffff,'#291853',1.34));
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
    
    const ground=new T.PlaneGeometry(4.91,4.91,43,43);
    ground.rotateX(-Math.PI/2);
    const xyz=ground.getAttribute('position'),tones=[];
    for(let i=0;i<xyz.count;i++){
      const x=xyz.getX(i),z=xyz.getZ(i),r=Math.hypot(x,z);
      const h=(.57+.18*Math.sin(6*x)*Math.cos(6*z)-.22*r)+.087*Math.sin(i*3.61);
      if(r>2.38)xyz.setXYZ(i,2.39*x/r,-.21,2.39*z/r);
      else xyz.setY(i,Math.max(-.12,h-2*Math.max(0,r-2.08)));
      const c=new T.Color(enamel[r>1?4:1]);
      tones.push(c.r,c.g,c.b);
    }
    ground.setAttribute('color',new T.Float32BufferAttribute(tones,3));ground.computeVertexNormals();
    const bed=part(dies.push(ground)-1,glaze.push(new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,side:T.DoubleSide}))-1,0,-1.27,0,1);
    bed.receiveShadow=true;
    part(2,0,0,-1.54,0,5.59,.74);
    const shards=Array.from({length:36},(_,i)=>{const r=.34*Math.sqrt(i);const m=part(5,i%3,r*Math.cos(i*2.4),.54-r*.36,r*Math.sin(i*2.4),.62,3.61-r*1.12,.62);m.rotation.z=.46*Math.sin(i);return m});
    function paint(t:number,q:number){
      const a=0.363+.35*Math.sin(.52*t)+q*2.8+pen.x,tilt=0.31+.47*pen.y;
      camera.position.set(Math.sin(a)*Math.cos(tilt),Math.sin(tilt),Math.cos(a)*Math.cos(tilt))
        .multiplyScalar(10.4/Math.min(1,camera.aspect*1.12));
      camera.lookAt(0,0,0);
      shards.forEach((m,i)=>m.rotation.y=.38*t+i)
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
      beam.shadow.dispose();
      screen.dispose();screen.forceContextLoss();
    };
  };
</script>

<main>
  <section class="stage"><canvas {@attach render} aria-label="a field of purple crystals on a rocky shelf"></canvas></section><h1>AMETHYST</h1><aside><p>Mineral cave</p><label>Survey<input type="range" min="0" max="100" value="0" oninput={e => change(e.currentTarget.valueAsNumber/100)} /></label></aside>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#2e1123}
  h1 {margin:0;font:700 min(10.440vw,13dvh)/1 'Unbounded Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#58e0d3 5%,#ff9d31 14%,#7149df 25%,#2e1123 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  .stage {position:absolute;inset:0;z-index:-1}
  .stage::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#161516fc,transparent 35% 65%,#161516fa)}
  p {font-weight:600;border-left:2px solid;padding-left:1em}
  h1 {font-style:italic}
  main {align-content:space-between} h1 {text-align:center} aside {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(10.44vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(9.07vw,16dvh)} h1 {text-align:left} aside {flex-direction:row-reverse}}
</style>
