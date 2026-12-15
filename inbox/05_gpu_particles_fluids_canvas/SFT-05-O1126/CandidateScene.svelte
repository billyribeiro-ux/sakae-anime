<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,display=new T.WebGLRenderer({canvas:node,context:gl});
    const world=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.09,130);
    world.background=new T.Color(0x081b20);
    const pen=new T.Vector2();
    let seed=137;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {sin,cos,pow,abs,max,min,sqrt,PI}=Math,turn=PI*2;
    const count=28700;
    const coords=new Float32Array(3*count),tints=new Float32Array(3*count);
    const warm=new T.Color(0xd88431),cool=new T.Color(0x3dd4ae);
    for(let i=0;i<count;i++){
      const u=rand(),v=rand(),w=rand(),f=i/count,a=u*turn,b=v*turn,j=(rand()+rand()-1)*.12;
      const r=2.77*u,h=r*1.94+i%3*turn/3+j*(.44+r*.78),x=r*cos(h),y=.34*j+j*(2.73-r),z=r*sin(h);
      coords.set([x,y,z],i*3);
      warm.clone().lerp(cool,Math.min(1,u)).toArray(tints,3*i);
    }
    const cloud=new T.BufferGeometry();
    cloud.setAttribute('position',new T.BufferAttribute(coords,3));
    cloud.setAttribute('color',new T.BufferAttribute(tints,3));
    const pixels=new Uint8Array(16*16*4);
    for(let i=0;i<256;i++){
      const d=Math.hypot(i%16-7.5,(i>>4)-7.5)/8;
      pixels.set([255,255,255,255*pow(max(0,1-d),1.21)],i*4);
    }
    const star=new T.DataTexture(pixels,16,16);star.magFilter=T.LinearFilter;star.needsUpdate=true;
    const dust=new T.PointsMaterial({map:star,size:.082,vertexColors:true,transparent:true,opacity:.84,depthWrite:false,blending:T.AdditiveBlending});
    const model=new T.Points(cloud,dust);world.add(model);
    function paint(t:number,q:number){
      const az=.18*sin(t*.43)+q*2.34+pen.x,el=.64+.61*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((8.8)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      model.rotation.y=t*.23;model.rotation.z=.31;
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
      star.dispose();cloud.dispose();dust.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <div class="art"><canvas {@attach show} aria-label="a luminous triple spiral of teal and amber stars"></canvas></div><header><h1>Helion</h1><p>Galactic arms</p></header><footer><label><span>Precess</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></footer>
</main>

<style>
  main {--sheet:#17201c;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);align-content:space-between;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#da9a3a 3%,#278477 21%,#b44726 29%,#122927 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#f1e3aa;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:740 min(16.90vw,13dvh)/.99 "Plus Jakarta Sans Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  .art {position:absolute;inset:0;z-index:-1} .art::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#17201cfb,transparent 36% 64%,#17201cfa)}
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} footer {justify-self:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(16.90vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(14.08vw,16dvh)} main {padding-inline:7vw} footer {justify-self:start}}
</style>
