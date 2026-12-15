<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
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
    world.background=new T.Color(0x241729);
    const pen=new T.Vector2();
    let seed=137;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {sin,cos,pow,abs,max,min,sqrt,PI}=Math,turn=PI*2;
    const sun=new T.DirectionalLight(0xffefdc,3.37),edge=new T.DirectionalLight(0xfce9bc,2.54);
    sun.position.set(-5,8,5);edge.position.set(4,3,-6);
    world.add(sun,edge,new T.HemisphereLight(0xf8faff,0x9d9281,1.62));
    const pigment=[0xb82e33,0xec9950,0xf9c34e,0xfce9bc,0x43223c];
    const coats=pigment.map((color,i)=>new T.MeshStandardMaterial({color,roughness:i===2?.29:.56,metalness:i===2?.56:.11,side:T.DoubleSide}));
    const dies:T.BufferGeometry[]=[new T.BoxGeometry(),new T.SphereGeometry(.5,12,10),new T.CylinderGeometry(.5,.5,1,16),new T.ConeGeometry(.5,1,12),new T.OctahedronGeometry(.61),new T.TorusGeometry(.44,.06,8,36),new T.CapsuleGeometry(.28,.54,4,10),new T.IcosahedronGeometry(.5,1),new T.TetrahedronGeometry(.65),new T.TorusGeometry(.495,.005,6,64)];
    function part(k:number,c:number,x:number,y:number,z:number,w:number,h=w,d=w,root:T.Object3D=world){
      const m=new T.Mesh(dies[k],coats[c]);m.position.set(x,y,z);
      m.scale.set(w,h,d);root.add(m);return m
    }
    function lathe(c:number,profile:number[][]){
      const rim=profile.map(([r,y])=>new T.Vector2(r,y));
      return part(dies.push(new T.LatheGeometry(rim,64))-1,c,0,0,0,1)
    }
    
    const pixels=new Uint8Array(256*128*4);
    for(let i=0;i<32768;i++){
      const x=(i%256)/256,y=Math.floor(i/256)/128,a=turn*x,b=turn*y;
      const m=(Math.floor(x*21)+Math.floor(y*9))%2?1:2;
      const c=new T.Color(pigment[m]).multiplyScalar(.78+.31*rand()).convertLinearToSRGB();
      pixels.set([min(255,255*c.r),min(255,255*c.g),min(255,255*c.b),255],i*4);
    }
    const skin=new T.DataTexture(pixels,256,128);
    skin.wrapS=skin.wrapT=T.RepeatWrapping;skin.magFilter=T.LinearFilter;
    skin.colorSpace=T.SRGBColorSpace;skin.needsUpdate=true;
    coats[0].map=skin;coats[0].color.set(0xffffff);
    const clay=lathe(0,[[0,-1.81],[.69,-1.81],[1.39,-1.14],[1.39,-.54],[.91,.14],[.31,.49],[.28,1.51],[.16,1.51],[.16,.83]]);clay.scale.setScalar(.87);clay.position.z=-.63;for(const j of [-1,1]){const c=clay.clone(),r=j>0?.51:.63;c.scale.setScalar(r);c.position.set(1.68*j,-1.57+1.81*r,.69);world.add(c);}
    function paint(t:number,q:number){
      const az=0.11+.35*sin(.53*t)+q*2.5+pen.x,el=0.38+.57*pen.y;
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar((10.06)/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      world.rotation.y=t*.2;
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
    revise=i=>{for(const c of coats){c.roughness=[.54,.79,.09][i];c.metalness=[.11,.15,.52][i]};resume()};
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
      for(const thing of [...dies,...coats])thing.dispose();skin.dispose();
      display.dispose();display.forceContextLoss();
    };
  };
</script>

<main>
  <header><strong>Glaze room</strong><span>Firing sample</span></header><figure><canvas {@attach show} aria-label="a trio of small onion-shaped bud vases"></canvas><figcaption>3D · Miniature test</figcaption></figure><section><small>object &nbsp; 09/25</small><h1>Bud trio</h1></section><form onsubmit={e=>{e.preventDefault();approved=!approved}}>
    <fieldset><legend>Finish</legend>
      {#each ['Kiln', 'Satin', 'Glass'] as option,i (option)}
        <button type="button" aria-pressed={preset===i} onclick={()=>choose(i)}>{option}</button>
      {/each}
    </fieldset>
    <label>Angle <input type="range" min="0" max="100" value={dial} oninput={e=>{dial=e.currentTarget.valueAsNumber;change(dial/100)}}/><output>{Math.round(dial*1.43)}°</output></label>
    <button type="submit">{approved?'Undo':'Keep finish'}</button>
    <small aria-live="polite">{approved?'Confirmed':'In review'}</small>
  </form>
</main>
<style>
  main{--ink:#fff9ec;--sheet:#161319;height:100dvh;background:var(--sheet);color:var(--ink);padding:3dvh 5vw;display:grid;grid-template:"bar" auto "name" auto "art" minmax(0,1fr) "form" auto/100%;gap:clamp(10px,2dvh,28px);font:550 14px/1.3 system-ui}
  header{grid-area:bar;display:flex;align-items:center;justify-content:space-between;padding-bottom:1rem;border-bottom:1px solid color-mix(in oklch,var(--ink) 32%,transparent)}
  strong{font-size:1.2rem;letter-spacing:-.05em}strong::before{content:"";display:inline-block;background:#fce9bc;width:.84em;height:.84em;margin-right:.6em;border-radius:50%}
  section{grid-area:name;align-self:end}
  h1{margin:.28em 0 0;font:400 clamp(30px,9vw,57px)/1 "Instrument Serif",sans-serif;letter-spacing:-.05em;overflow-wrap:anywhere}
  small,figcaption,legend{font-size:11px;text-transform:uppercase;letter-spacing:.12em}
  figure{grid-area:art;position:relative;overflow:hidden;margin:0;min-height:0;background:radial-gradient(ellipse,#b82e33,#241729);border-radius:0}
  canvas{position:absolute;inset:0;width:100%;height:100%}figcaption{position:absolute;bottom:12px;left:12px;background:var(--sheet);padding:.56rem .84rem;border-radius:.55rem}
  form{grid-area:form;display:grid;grid-template-columns:auto 1fr;gap:13px 14px;align-items:center;align-self:center;min-width:0}
  fieldset,label{grid-column:1/-1;display:flex;align-items:center;gap:6px;border:0;margin:0;min-width:0;padding:0}legend{margin-bottom:9px}
  input{min-width:0;flex:1;height:46px;accent-color:#fce9bc}output,small{text-align:right;font-variant-numeric:tabular-nums}
  button{border:1px solid color-mix(in oklch,var(--ink) 46%,transparent);font:inherit;font-size:13px;flex:1;min-width:44px;min-height:47px;padding-inline:9px;color:inherit;background:transparent;border-radius:2rem;cursor:pointer}
  [aria-pressed=true]{border:2px solid #fce9bc;background:color-mix(in oklch,#fce9bc 12%,transparent)}
  [type=submit]{background:var(--ink);color:var(--sheet);padding-inline:1.42rem}
  @media (hover: hover) and (pointer: fine){button:hover{outline:2px solid #fce9bc}}
  @media(min-width:768px){main{padding:4dvh 6vw}}
  @media(min-width:1100px){main{grid-template-areas:"bar bar" "name art" "form art";grid-template-columns:31% 1fr;grid-template-rows:auto auto 1fr;gap:4dvh 4vw}h1{font-size:min(5vw,7dvh)}}
</style>
