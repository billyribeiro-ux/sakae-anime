<script lang="ts">
  import '@fontsource-variable/newsreader';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,display=new T.WebGLRenderer({canvas:node,context:gl});
    const world=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.09,130);
    world.background=new T.Color(0xd6e7ed);
    const pen=new T.Vector2();
    let seed=137;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {sin,cos,pow,abs,max,min,sqrt,PI}=Math,turn=PI*2;
    const total=29,dummy=new T.Object3D(),joint=new T.Object3D();
    const orb=new T.SphereGeometry(.5,10,7),fin=new T.ConeGeometry(.5,1,5).rotateZ(-PI/2),diamond=new T.OctahedronGeometry(.57);
    const pieces:[T.BufferGeometry,number,number,number,number,number,number,number][]=[
      [fin,0,0,0,0,.97,.27,.25],[diamond,1,-.11,.04,.49,.43,.11,1.14],[diamond,1,-.11,.04,-.49,.43,.11,1.14]
    ];
    const flock=pieces.map(([shape,i])=>{
      const coat=new T.MeshStandardMaterial({color:[0x072d4a,0xfffffd,0xe17533][i],roughness:.46,metalness:.16});
      const group=new T.InstancedMesh(shape,coat,total);
      group.frustumCulled=false;world.add(group);return group
    });
    const data=Array.from({length:total},()=>[rand(),rand(),rand()]);
    const key=new T.DirectionalLight(0xfff5dc,3.14);key.position.set(-3,5,4);
    world.add(key,new T.HemisphereLight(0xeef3ff,0x716579,1.93));
    world.fog=new T.FogExp2(0xd6e7ed,.043);
    function paint(t:number,q:number){
      const az=.23*sin(t*.51)+q*2.37+pen.x,el=.84+.53*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((9.08)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      for(let i=0;i<total;i++){
        const [u,v,w]=data[i],f=i/total,a=u*turn,b=v*turn,phase=t*5.1+i*2.3;
        const h=(i+1)>>1,X=2.6-.36*h,Y=.34*sin(h*.51+t)+.14*v,Z=(i%2?1:-1)*.25*h,yaw=.13*sin(t),pitch=.11*sin(phase);
        dummy.position.set(X,Y,Z);
        dummy.scale.setScalar((.59)*(.66+.42*w));
        dummy.rotation.set(.11*sin(phase),yaw,pitch);dummy.updateMatrix();
        pieces.forEach(([,color,x,y,z,l,h,d],j)=>{
          joint.position.set(x,y,z);
          joint.rotation.set(j>0?Math.sign(z)*sin(phase)*.65:0,0,0);
          joint.scale.set(l,h,d);joint.updateMatrix();
          flock[j].setMatrixAt(i,joint.matrix.premultiply(dummy.matrix));
        });
      }
      for(const mesh of flock)mesh.instanceMatrix.needsUpdate=true;
      display.render(world,camera);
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
      const scale=Math.min(devicePixelRatio,1.65,1100/Math.max(w,h));
      display.setSize(w*scale,h*scale,false);camera.aspect=w/h;camera.updateProjectionMatrix();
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
      for(const mesh of flock){mesh.dispose();mesh.material.dispose()}orb.dispose();fin.dispose();diamond.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <aside><h1>Tern</h1><label><span>Orbit</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></aside><article class="art"><canvas {@attach show} aria-label="a precise white and navy flying wedge"></canvas></article><p>Coastal migration</p>
</main>

<style>
  main {--sheet:#fffff8;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#ebaf49 3%,#1f535a 21%,#e23317 29%,#f8efda 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#1f535a;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:540 min(22.00vw,13dvh)/.99 "Newsreader Variable",serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  aside {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} p {justify-self:end} .art {border-radius:0 37% 0 37%}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(19.90vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(14.22vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} aside {align-self:end} p {justify-self:start}}
</style>
