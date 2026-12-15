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
    world.background=new T.Color(0xd1e6ec);
    const pen=new T.Vector2();
    let seed=137;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {sin,cos,pow,abs,max,min,sqrt,PI}=Math,turn=PI*2;
    const colors=[0xff4a0b,0x155abf,0xfcb340,0xfffcec,0x122646].map(h=>new T.Color(h).convertLinearToSRGB());
    const raw=new Uint8Array(256*256*4);
    for(let i=0;i<65536;i++){
      const x=(i%256)/256,y=Math.floor(i/256)/256,a=turn*x,b=turn*y;
      const h=sin(a*18+cos(b*4))>.11?0:2;
      const c=colors[h],f=224+17*sin((x+y)*turn*85)+13*rand();
      raw.set([c.r*f,c.g*f,c.b*f,255],4*i);
    }
    const skin=new T.DataTexture(raw,256,256);
    skin.wrapS=skin.wrapT=T.RepeatWrapping;
    skin.magFilter=skin.minFilter=T.LinearFilter;
    skin.colorSpace=T.SRGBColorSpace;skin.needsUpdate=true;
    const fabric=new T.PlaneGeometry(1,1,102,69),p=fabric.attributes.position;
    const mat=new T.MeshStandardMaterial({map:skin,side:T.DoubleSide,roughness:.55,metalness:.09});
    const sample=new T.Mesh(fabric,mat);
    const key=new T.DirectionalLight(0xfff1da,3.51);
    key.position.set(-4,5,4);
    world.add(sample,key,new T.HemisphereLight(0xf6fdff,0x978075,1.54));
    function paint(t:number,q:number){
      const az=.31*sin(t*.47)+pen.x+q*2.5,el=.14+.47*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((9.68)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      for(let i=0;i<p.count;i++){
        const u=i%103/102,v=Math.floor(i/103)/69,x=u-.5,y=.5-v,a=turn*u,b=turn*v;
        const h=x*(2.63+.41*cos(t)),r=1+v*1.93,X=r*sin(h),Y=r*cos(h)-1.32,Z=.11*r*sin(a*23);
        p.setXYZ(i,X,Y,Z);
      }
      p.needsUpdate=true;fabric.computeVertexNormals();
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
    let curtain:Animation|undefined;
    function reveal(reverse:boolean){
      curtain?.cancel();
      if(!policy.matches)curtain=node.animate([
        {clipPath:reverse?'inset(50% 0)':'inset(0 50%)'},
        {clipPath:'inset(0)'}
      ],{duration:474,easing:'cubic-bezier(.2,.8,.29,1)'});
    }
    reveal(false);
    change=value=>{goal=+value;reveal(!!goal);resume()};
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
      cancelAnimationFrame(frame);controller.abort();curtain?.cancel();size.disconnect();sight.disconnect();
      change=()=>{};
      skin.dispose();mat.dispose();fabric.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <header><p>Fan pleats</p><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Change view</button></header><div class="art"><canvas {@attach show} aria-label="an open fan covered in rays and alternating chevrons"></canvas></div><h1>CABARET</h1>
</main>

<style>
  main {--sheet:#eaeaea;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#fcb340 3%,#155abf 21%,#ff4a0b 29%,#d1e6ec 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#ff4a0b;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:740 min(13.64vw,13dvh)/.99 "Space Grotesk Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:5px}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} h1 {text-align:right} .art {border-radius:1vw 18vw 0 0}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(7.69vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(5.49vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} h1 {text-align:left}}
</style>
