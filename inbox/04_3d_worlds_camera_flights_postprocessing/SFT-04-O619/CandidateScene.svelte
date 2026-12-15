<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  const enamel=['#226cca','#fff1cd','#ff5315','#68e0b2','#213646','#0d1c26'];
  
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
    const {sin,cos}=Math;
    const shell=new T.BufferGeometry();
    const vertices=[],indices=[],tones=[];
    for(let j=0;j<=112;j++)for(let l=0;l<=48;l++){
      const u=j/112,v=l/48*Math.PI*2;
      const a=u*Math.PI*2;
      vertices.push(4.91*u-2.45,sin(.5*a)*cos(v)*(.91+.087*cos(21*a)),sin(.5*a)*sin(v)*1.19+.51*sin(a));
      const swatch=new T.Color(enamel[1]).lerp(new T.Color(enamel[3]),Math.abs(cos(v))<.21?1:.31+.28*sin(3*v));
      tones.push(swatch.r,swatch.g,swatch.b);
      const k=j*49+l;
      if(j<112&&l<48)indices.push(k,k+1,k+49,k+1,k+50,k+49);
    }
    shell.setIndex(indices);
    shell.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    shell.setAttribute('color',new T.Float32BufferAttribute(tones,3));
    shell.computeVertexNormals();
    glaze[0].color.set(0xffffff);glaze[0].vertexColors=true;
    const specimen=part(dies.push(shell)-1,0,0,0,0,1);
    
    function paint(t:number,q:number){
      const a=0.644+.35*Math.sin(.52*t)+q*2.8+pen.x,tilt=0.388+.47*pen.y;
      camera.position.set(Math.sin(a)*Math.cos(tilt),Math.sin(tilt),Math.cos(a)*Math.cos(tilt))
        .multiplyScalar(9.36/Math.min(1,camera.aspect*1.12));
      camera.lookAt(0,0,0);
      specimen.rotation.z=.32*sin(t*1.65);specimen.rotation.x=.33*t;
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
  <article class="stage"><canvas {@attach render} aria-label="a luminous spindle with a fine lateral line"></canvas></article><header><p>Pelagic body</p></header><footer><label>Examine<input type="range" min="0" max="100" value="0" oninput={e => change(e.currentTarget.valueAsNumber/100)} /></label><h1>LANTERN FISH</h1></footer>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#0d1c26}
  h1 {margin:0;font:700 min(8.225vw,13dvh)/1 'Space Grotesk Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#ff5315 5%,#226cca 14%,#fff1cd 25%,#0d1c26 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  .stage {position:absolute;inset:0;z-index:-1}
  .stage::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#161516fc,transparent 35% 65%,#161516fa)}
  p {font-weight:600;border-left:2px solid;padding-left:1em}
  main {align-content:space-between} footer {display:grid;justify-items:start;align-content:start;gap:1.5dvh;justify-items:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(8.23vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(7.14vw,16dvh)} footer {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between} header {justify-self:end}}
</style>
