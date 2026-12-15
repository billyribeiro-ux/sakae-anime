<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type {Attachment} from 'svelte/attachments';
  import * as T from 'three';
  let dial=$state(0);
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
    const sun=new T.DirectionalLight(0xffefdc,3.37),edge=new T.DirectionalLight(0xfffcec,2.54);
    sun.position.set(-5,8,5);edge.position.set(4,3,-6);
    world.add(sun,edge,new T.HemisphereLight(0xf8faff,0x9d9281,1.62));
    const pigment=[0xff4a0b,0x155abf,0xfcb340,0xfffcec,0x122646];
    const coats=pigment.map((color,i)=>new T.MeshStandardMaterial({color,roughness:i===2?.29:.56,metalness:i===2?.56:.11,side:T.DoubleSide}));
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(),new T.SphereGeometry(.5,12,10),new T.CylinderGeometry(.5,.5,1,16),new T.ConeGeometry(.5,1,12),new T.OctahedronGeometry(.61),new T.TorusGeometry(.44,.06,8,36),new T.CapsuleGeometry(.28,.54,4,10),new T.IcosahedronGeometry(.5,1),new T.TetrahedronGeometry(.65),new T.TorusGeometry(.495,.005,6,64)];
    function part(k:number,c:number,x:number,y:number,z:number,w:number,h=w,d=w,root:T.Object3D=world){
      const m=new T.Mesh(dies[k],coats[c]);m.position.set(x,y,z);
      m.scale.set(w,h,d);root.add(m);return m
    }
    function sweep(c:number,r:number,path:number[][]){
      const curve=new T.CatmullRomCurve3(path.map(([x,y,z])=>new T.Vector3(x,y,z)));
      return part(dies.push(new T.TubeGeometry(curve,44,r,7))-1,c,0,0,0,1)
    }
    function lathe(c:number,profile:number[][]){
      const rim=profile.map(([r,y])=>new T.Vector2(r,y));
      return part(dies.push(new T.LatheGeometry(rim,64))-1,c,0,0,0,1)
    }
    
    const pixels=new Uint8Array(256*128*4);
    for(let i=0;i<32768;i++){
      const x=(i%256)/256,y=Math.floor(i/256)/128,a=turn*x,b=turn*y;
      const m=y<.16||y>.82?3:2;
      const c=new T.Color(pigment[m]).multiplyScalar(.78+.31*rand()).convertLinearToSRGB();
      pixels.set([min(255,255*c.r),min(255,255*c.g),min(255,255*c.b),255],i*4);
    }
    const skin=new T.DataTexture(pixels,256,128);
    skin.wrapS=skin.wrapT=T.RepeatWrapping;skin.magFilter=T.LinearFilter;
    skin.colorSpace=T.SRGBColorSpace;skin.needsUpdate=true;
    coats[0].map=skin;coats[0].color.set(0xffffff);
    const jar=lathe(0,[[0,-1.62],[1.57,-1.62],[1.36,-1.33],[1.46,.04],[1.36,1.33],[1.58,1.61],[0,1.61]]);for(let i=0;i<22;i++){const h=i*turn/22;sweep(0,.039,[[1.55*cos(h),-1.5,1.55*sin(h)],[1.53*cos(h+.12),0,1.53*sin(h+.12)],[1.55*cos(h+.24),1.5,1.55*sin(h+.24)]]);}world.rotation.z=.62;
    function paint(t:number,q:number){
      const az=0.16+.35*sin(.53*t)+q*2.5+pen.x,el=0.36+.57*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((9.85)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      world.rotation.y=.13*cos(t*.63);
      display.render(world,camera);
    }
    const policy=matchMedia('(prefers-reduced-motion: reduce)');
    const controller=new AbortController(), options={signal:controller.signal};
    let running=false, frame=0, last=0, t=0, goal=0, amount=0;
    let grip=-1,mx=0,my=0,spin=0;
    function advance(stamp:number) {
      const dt=last?Math.min(.06,(stamp-last)*.001):0;
      t+=dt;last=stamp;
      amount=policy.matches?goal:goal+(amount-goal)*Math.exp(-7*dt);
      if(grip<0&&!policy.matches){pen.x+=spin*dt;spin*=Math.exp(-8*dt)}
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
    node.style.touchAction='none';node.style.cursor='grab';
    node.addEventListener('pointerdown',e=>{
      if(grip>=0)return;
      grip=e.pointerId;node.setPointerCapture(grip);
      mx=e.clientX;my=e.clientY;spin=0;node.style.cursor='grabbing';
    },options);
    node.addEventListener('pointermove',e=>{
      if(grip!==e.pointerId)return;
      const dx=(e.clientX-mx)*5/node.clientWidth;
      pen.x+=dx;pen.y=max(-1,min(1,pen.y+(my-e.clientY)*3/node.clientHeight));
      spin=policy.matches?0:max(-9,min(9,spin*.41+dx*29));
      mx=e.clientX;my=e.clientY;
      if(policy.matches)resume();
    },options);
    node.addEventListener('lostpointercapture',e=>{
      if(e.pointerId===grip){grip=-1;node.style.cursor='grab'}
    },options);
    return ()=>{
      cancelAnimationFrame(frame);controller.abort();size.disconnect();sight.disconnect();
      change=()=>{};
      for(const thing of [...dies,...coats])thing.dispose();skin.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <aside><h1>STORM DRUM</h1><label><span>Turn</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></aside><div class="art"><canvas {@attach show} aria-label="a barrel-shaped bronze hand drum with winding tension cords"></canvas></div><p>Ritual bronze</p>
</main>

<style>
  main {--sheet:#eaeaea;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#fcb340 3%,#155abf 21%,#ff4a0b 29%,#d1e6ec 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.127em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#ff4a0b;clip-path:polygon(50% 0,100% 48%,75% 74%,100% 100%,0 100%,25% 74%,0 48%)}
  h1 {margin:0;font:740 min(9.55vw,13dvh)/.99 "Space Grotesk Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  aside {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} p {justify-self:end} .art {border-radius:0 37% 0 37%}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(5.38vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(3.85vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} aside {align-self:end} p {justify-self:start}}
</style>
