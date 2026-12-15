<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let dial=$state(0),preset=$state(0),approved=$state(false);
  let revise:(index:number)=>void=()=>{};
  function choose(index:number){preset=index;approved=false;revise(index)}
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
      const h=min(abs((x*21)%1-.5),abs((y*9)%1-.5))<.11?3:0;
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
      const az=.31*sin(t*.47)+pen.x+q*2.5,el=.39+.47*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((9.68)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      for(let i=0;i<p.count;i++){
        const u=i%103/102,v=Math.floor(i/103)/69,x=u-.5,y=.5-v,a=turn*u,b=turn*v;
        const h=2.5*x+t*.39,X=x*5.35,Y=2.51*y*cos(h)-2.41*x*x+.29,Z=2.51*y*sin(h);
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
    revise=i=>{skin.repeat.setScalar(i+1);resume()};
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
      change=revise=()=>{};
      skin.dispose();mat.dispose();fabric.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <header><strong>Weave room</strong><span>Sample review</span></header><section><small>study &nbsp; 24/25</small><h1>Cinder scarf</h1></section><figure><canvas {@attach show} aria-label="a curving scarf with fine stitched crosses and a shaded outer seam"></canvas><figcaption>3D · Cross stitch</figcaption></figure><form onsubmit={e=>{e.preventDefault();approved=!approved}}>
    <fieldset><legend>Repeat</legend>
      {#each ['Single', 'Twin', 'Triple'] as option,i (option)}
        <button type="button" aria-pressed={preset===i} onclick={()=>choose(i)}>{option}</button>
      {/each}
    </fieldset>
    <label>Angle <input type="range" min="0" max="100" value={dial} oninput={e=>{dial=e.currentTarget.valueAsNumber;change(dial/100)}}/><output>{Math.round(dial*1.43)}°</output></label>
    <button type="submit">{approved?'Undo':'Approve swatch'}</button>
    <small aria-live="polite">{approved?'Confirmed':'In review'}</small>
  </form>
</main>
<style>
  main{--ink:#181920;--sheet:#f6f8fa;height:100dvh;background:var(--sheet);color:var(--ink);padding:3dvh 5vw;display:grid;grid-template:"bar" auto "name" auto "art" minmax(0,1fr) "form" auto/100%;gap:clamp(10px,2dvh,28px);font:550 14px/1.3 system-ui}
  header{grid-area:bar;display:flex;align-items:center;justify-content:space-between;padding-bottom:1rem;border-bottom:1px solid color-mix(in oklch,var(--ink) 32%,transparent)}
  strong{font-size:1.2rem;letter-spacing:-.05em}strong::before{content:"";display:inline-block;background:#155abf;width:.84em;height:.84em;margin-right:.6em;border-radius:2px}
  section{grid-area:name;align-self:end}
  h1{margin:.28em 0 0;font:610 clamp(30px,9vw,57px)/1 "Space Grotesk Variable",sans-serif;letter-spacing:-.05em;overflow-wrap:anywhere}
  small,figcaption,legend{font-size:11px;text-transform:uppercase;letter-spacing:.12em}
  figure{grid-area:art;position:relative;overflow:hidden;margin:0;min-height:0;background:radial-gradient(ellipse,#ff4a0b,#d1e6ec);border-radius:1.65rem}
  canvas{position:absolute;inset:0;width:100%;height:100%}figcaption{position:absolute;bottom:12px;left:12px;background:var(--sheet);padding:.56rem .84rem;border-radius:.55rem}
  form{grid-area:form;display:grid;grid-template-columns:auto 1fr;gap:13px 14px;align-items:center;align-self:center;min-width:0}
  fieldset,label{grid-column:1/-1;display:flex;align-items:center;gap:6px;border:0;margin:0;min-width:0;padding:0}legend{margin-bottom:9px}
  input{min-width:0;flex:1;height:46px;accent-color:#155abf}output,small{text-align:right;font-variant-numeric:tabular-nums}
  button{border:1px solid color-mix(in oklch,var(--ink) 46%,transparent);font:inherit;font-size:13px;flex:1;min-width:44px;min-height:47px;padding-inline:9px;color:inherit;background:transparent;border-radius:6px;cursor:pointer}
  [aria-pressed=true]{border:2px solid #155abf;background:color-mix(in oklch,#155abf 12%,transparent)}
  [type=submit]{background:var(--ink);color:var(--sheet);padding-inline:1.42rem}
  @media (hover: hover) and (pointer: fine){button:hover{outline:2px solid #155abf}}
  @media(min-width:768px){main{padding:4dvh 6vw}}
  @media(min-width:1100px){main{grid-template-areas:"bar bar" "art name" "art form";grid-template-columns:1fr 31%;grid-template-rows:auto 1fr 1fr;gap:4dvh 4vw}h1{font-size:min(5vw,7dvh)}}
</style>
