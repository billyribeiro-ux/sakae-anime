<script lang="ts">
  import '@fontsource-variable/syne';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  const enamel=['#fc4c10','#6747db','#dfff19','#fffbe3','#2e1947','#220aaa'];
  let on=$state(false);
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,screen=new T.WebGLRenderer({canvas:node,context:gl});
    const space=new T.Scene(),actor=new T.Group(),camera=new T.PerspectiveCamera(40,1,.1,90);
    space.background=new T.Color('#220aaa');
    const beam=new T.DirectionalLight(0xfff4df,3.5),edge=new T.DirectionalLight('#fffbe3',2.9);
    beam.position.set(-4,8,5); edge.position.set(4,2,-5);
    space.add(actor,beam,edge,new T.HemisphereLight(0xffffff,'#2e1947',1.34));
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
    
    const blade=new T.Shape();
    blade.moveTo(0,0);
    blade.bezierCurveTo(-.39,.08,-.39,0.17,0,1);
    blade.bezierCurveTo(.39,0.17,.39,.08,0,0);
    const geometry=new T.ExtrudeGeometry(blade,{depth:.059,bevelThickness:.03,bevelSize:.029,bevelSegments:2});
    const xyz=geometry.getAttribute('position');
    for(let i=0;i<xyz.count;i++){
      const y=xyz.getY(i);
      xyz.setZ(i,xyz.getZ(i)+.78*(xyz.getX(i)**2-.72*y*y));
      xyz.setY(i,y*1.78);
    }
    geometry.computeVertexNormals();
    const die=dies.push(geometry)-1;
    const crown=new T.Group();actor.add(crown);
    const petals:{leaf:T.Mesh,j:number}[]=[];
    for(let j=0;j<2;j++)for(let i=0;i<11;i++){
      const mount=new T.Group();crown.add(mount);
      mount.rotation.y=i*2*Math.PI/11+j*.83;
      const leaf=part(die,2,0,j*0.18,.37,1,1-j*.09,1,mount);
      petals.push({leaf,j});
    }
    part(1,1,0,.09,0,1.02,.68,1.09,crown);
    for(let i=0;i<22;i++){
      const u=i*2.4,r=.086*Math.sqrt(i);
      part(6,1,r*Math.cos(u),0.29,r*Math.sin(u),.16,0.53,.16,crown)
    }
    function paint(t:number,q:number){
      const a=1.3599999999999999+.35*Math.sin(.52*t)+q*2.8+pen.x,tilt=1.13+.47*pen.y;
      camera.position.set(Math.sin(a)*Math.cos(tilt),Math.sin(tilt),Math.cos(a)*Math.cos(tilt))
        .multiplyScalar(9.22/Math.min(1,camera.aspect*1.12));
      camera.lookAt(0,0,0);
      petals.forEach((p,i)=>p.leaf.rotation.x=1.57-.46-.19*p.j+.21*Math.sin(t*1.59+i*.15));crown.rotation.z=.13*Math.cos(t);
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
  <header><p>Cactus blossom</p><h1>SPUR</h1></header><div class="stage"><canvas {@attach render} aria-label="a fluorescent star of very sharp bracts"></canvas></div><footer><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Orbit bloom</button></footer>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#161a1d}
  h1 {margin:0;font:700 min(22.000vw,13dvh)/1 'Syne Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#dfff19 5%,#fc4c10 14%,#6747db 25%,#220aaa 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:32px}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-weight:600;border-left:2px solid;padding-left:1em}
  .stage {border-radius:44% 44% 0 0}
  h1 {font-style:italic}
  main {grid-template-rows:auto 1fr auto} header {display:grid;justify-items:start;align-content:start;gap:1.5dvh;justify-items:end} footer {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(12.88vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(10.39vw,16dvh)} main {grid-template-columns:3fr 2fr;grid-template-rows:auto 1fr} .stage {grid-area:1/1/3/2} footer {align-self:start;justify-self:end}}
</style>
