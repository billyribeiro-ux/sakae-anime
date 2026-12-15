<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  const enamel=['#624bd3','#1681a5','#d6864c','#fbecef','#29345c','#e0dbef'];
  let on=$state(false);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,screen=new T.WebGLRenderer({canvas:node,context:gl});
    const space=new T.Scene(),actor=new T.Group(),camera=new T.PerspectiveCamera(40,1,.1,90);
    space.background=new T.Color('#e0dbef');
    const beam=new T.DirectionalLight(0xfff4df,3.5),edge=new T.DirectionalLight('#fbecef',2.9);
    beam.position.set(-4,8,5); edge.position.set(4,2,-5);
    space.add(actor,beam,edge,new T.HemisphereLight(0xffffff,'#29345c',1.34));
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
    
    
    part(2,0,0,-2.23,0,3.21,.37);part(2,4,0,-.61,0,.17,3.41);
    const line=part(2,2,0,0,0,.043,1);
    const tail=Array.from({length:19},(_,i)=>part(5,i?i%3:3,0,0,0,i?.41:1.57,i?.32:2.07,i?.24:.45));
    const up=new T.Vector3(0,1,0);
    
    function paint(t:number,q:number){
      const a=0.19+.29*Math.sin(.49*t)+q*2.46+pen.x,tilt=0.28+.47*pen.y;
      camera.position.set(Math.sin(a)*Math.cos(tilt),Math.sin(tilt),Math.cos(a)*Math.cos(tilt))
        .multiplyScalar(11.64/Math.min(1,camera.aspect*1.12));
      camera.lookAt(0,0,0);
      tail.forEach((m,i)=>{const a=t*1.17-i*.151;m.position.set(2.29*Math.sin(a),1.36+.59*Math.cos(2*a)-.093*i,2.29*Math.cos(a));m.rotation.set(.21,a,-.51)});const delta=tail[0].position.clone().sub(up);line.position.copy(up).addScaledVector(delta,.5);line.scale.y=delta.length();line.quaternion.setFromUnitVectors(up,delta.normalize());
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
  <figure class="art"><canvas {@attach show} aria-label="a silver kite with a long colored tail flying around a purple mast"></canvas></figure><header><h1>Night kite</h1><p>Loop flight</p></header><footer><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Orbit</button></footer>
</main>

<style>
  main {--sheet:#f6f2fd;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);align-content:space-between;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#d6864c 3%,#1681a5 21%,#624bd3 29%,#e0dbef 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#1681a5;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:740 min(10.14vw,13dvh)/.99 "Bricolage Grotesque Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:2em}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  .art {position:absolute;inset:0;z-index:-1} .art::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#f6f2fdfb,transparent 36% 64%,#f6f2fdfa)}
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} footer {justify-self:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(10.14vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(8.45vw,16dvh)} main {padding-inline:7vw} footer {justify-self:start}}
</style>
