<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let on=$state(false);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{antialias:true});
    if(!context){node.style.opacity='0';return}
    const gl=context,display=new T.WebGLRenderer({canvas:node,context:gl});
    const world=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.09,130);
    world.background=new T.Color(0x120e24);
    const pen=new T.Vector2();
    let seed=137;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {sin,cos,pow,abs,max,min,sqrt,PI}=Math,turn=PI*2;
    const count=28700;
    const coords=new Float32Array(3*count),tints=new Float32Array(3*count);
    const warm=new T.Color(0x4818bb),cool=new T.Color(0xaae437);
    for(let i=0;i<count;i++){
      const u=rand(),v=rand(),w=rand(),f=i/count,a=u*turn,b=v*turn,j=(rand()+rand()-1)*.12;
      const m=(i%151)*turn/151,x=1.97*cos(m)+j,y=(v-.5)*2.6+.53*sin(m*5),z=1.33*sin(m)+.62*cos(3*m)+j;
      coords.set([x,y,z],i*3);
      warm.clone().lerp(cool,Math.min(1,pow(v,3))).toArray(tints,3*i);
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
      const az=.18*sin(t*.43)+q*2.34+pen.x,el=.39+.61*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((8.8)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      model.rotation.y=t*.37;model.rotation.x=.21*cos(t*.68);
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
  <article class="art"><canvas {@attach show} aria-label="a spectral veil of violet and acid green particles"></canvas></article><aside><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Precess</button><p>Polar aurora</p></aside><h1>REFLECTOR</h1>
</main>

<style>
  main {--sheet:#eaeaea;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);align-content:space-between;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#fcb340 3%,#155abf 21%,#ff4a0b 29%,#d1e6ec 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#ff4a0b;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:740 min(10.61vw,13dvh)/.99 "Space Grotesk Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:2em}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  .art {position:absolute;inset:0;z-index:-1} .art::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#eaeaeafb,transparent 36% 64%,#eaeaeafa)}
  aside {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-bottom:1px solid}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(10.61vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(8.84vw,16dvh)} h1 {text-align:right}}
</style>
