<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  const enamel=['#e8ca8c','#825021','#c29141','#789696','#182631','#272e34'];
  
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,screen=new T.WebGLRenderer({canvas:node,context:gl});
    const space=new T.Scene(),actor=new T.Group(),camera=new T.PerspectiveCamera(40,1,.1,90);
    space.background=new T.Color('#272e34');
    const beam=new T.DirectionalLight(0xfff4df,3.5),edge=new T.DirectionalLight('#789696',2.9);
    beam.position.set(-4,8,5); edge.position.set(4,2,-5);
    space.add(actor,beam,edge,new T.HemisphereLight(0xffffff,'#182631',1.34));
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
    const rig=new T.Group();actor.add(rig);
    part(1,0,0,-.43,0,3.13,1.31,2);
    part(2,2,-.73,.31,.39,.17,.73);
    part(2,2,.73,.31,.39,.17,.73);
    part(1,4,-.73,.73,.39,.45);
    part(1,4,.73,.73,.39,.45);
    part(0,0,-1.72,.06,.69,.39,1.64,.37,rig).rotation.z=.47;
    part(0,0,1.72,.06,.69,.39,1.64,.37,rig).rotation.z=-.47;
    part(5,0,2.11,.84,.69,1.27,1.27,1.27,rig);
    part(5,0,-2.11,.84,.69,1.27,1.27,1.27,rig);
    part(3,2,2.17,1.64,.69,.67,1,.67,rig);
    part(3,2,-2.17,1.64,.69,.67,1,.67,rig);
    part(6,0,-1.35,-1.17,.56,.39,1.92,.39).rotation.z=-.71;
    part(6,0,1.35,-1.17,.56,.39,1.92,.39).rotation.z=.71;
    part(6,0,-1.35,-1.17,-.56,.39,1.92,.39).rotation.z=-.71;
    part(6,0,1.35,-1.17,-.56,.39,1.92,.39).rotation.z=.71;
    function paint(t:number,q:number){
      const a=-0.16+.35*Math.sin(.52*t)+q*2.8+pen.x,tilt=0.24+.47*pen.y;
      camera.position.set(Math.sin(a)*Math.cos(tilt),Math.sin(tilt),Math.cos(a)*Math.cos(tilt))
        .multiplyScalar(9.5/Math.min(1,camera.aspect*1.12));
      camera.lookAt(0,0,0);
      rig.rotation.z=.27*Math.sin(1.7*t);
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
  <div class="stage"><canvas {@attach render} aria-label="a sand crab waving two angular pincers"></canvas></div><aside><h1>Dune crab</h1><p>Sand flats</p><label>Observe<input type="range" min="0" max="100" value="0" oninput={e => change(e.currentTarget.valueAsNumber/100)} /></label></aside>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#242223}
  h1 {margin:0;font:700 min(13.620vw,13dvh)/1 'Plus Jakarta Sans Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#c29141 5%,#e8ca8c 14%,#825021 25%,#272e34 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-weight:600;border-left:2px solid;padding-left:1em}
  .stage {border-radius:50%}
  h1 {font-style:italic}
  main {grid-template-rows:1fr auto} aside {display:grid;justify-items:start;align-content:start;gap:1.5dvh;justify-items:center}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(13.62vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(11.83vw,16dvh)} aside {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}}
</style>
