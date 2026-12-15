<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Plane,Program,Mesh,Vec2} from 'ogl';
  const vertex=`#version 300 es
    precision highp float;
    in vec2 uv;
    uniform vec2 aspect,pen;
    uniform float t,k;
    out vec2 weave;
    out vec3 surface;
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    void main(){
      float s=uv.x,v=uv.y,a=s*6.283185,b=1.-v;
      vec3 p;
      float r=.18+.45*pow(max(0.,1.-v*1.62),1.4)+.13*smoothstep(.65,.94,v)+.094*b*sin(17.*a+2.*v+t);p=vec3(r*cos(a)+.21*b*b*sin(t+2.*k),1.61*v-.85+.05*b*cos(7.*a+t),r*sin(a));
      p.xz=spin(.42*t+k+pen.x)*p.xz;
      p.yz=spin(.21+.36*pen.y)*p.yz;
      weave=uv;surface=p;
      gl_Position=vec4(p.xy/aspect,-p.z*.39,1.-p.z*.22);
    }`;
  const fragment=`#version 300 es
    precision highp float;
    in vec3 surface;
    in vec2 weave;
    out vec4 pixel;
    void main(){
      vec3 n=normalize(cross(dFdx(surface),dFdy(surface)));
      vec3 key=normalize(vec3(-.65,.78,.59));
      vec3 deep=vec3(0.067,0.196,0.169),silk=vec3(0.039,0.580,0.475),trim=vec3(0.851,0.612,0.290),sheen=vec3(0.863,1.000,0.898);
      float u=weave.x,v=weave.y;
      vec3 dye=mix(silk,trim,step(.94,v)+1.-step(.042,v));
      float spec=pow(abs(dot(n,normalize(key+vec3(0,0,1)))),24.);
      float fres=pow(1.-abs(n.z),3.);
      vec3 c=dye*(.46+.64*dot(n,key))+.28*deep+sheen*(.62*spec+.41*fres);
      pixel=vec4(c,1.);
    }`;
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    if(!node.getContext('webgl2',{antialias:true})){node.style.opacity='0';return}
    const gpu=new Renderer({canvas:node,webgl:2,antialias:true});
    const gl=gpu.gl,pen=new Vec2(),aspect=new Vec2();
    const base=[0.043,0.133,0.133];gl.clearColor(base[0],base[1],base[2],1);
    const sheet=new Plane(gl,{widthSegments:150,heightSegments:94});
    const signals={t:{value:0},k:{value:0},pen:{value:pen},aspect:{value:aspect}};
    const shader=new Program(gl,{vertex,fragment,uniforms:signals,cullFace:null});
    const model=new Mesh(gl,{geometry:sheet,program:shader});
    function paint(t:number,q:number){
      signals.t.value=t;signals.k.value=q;
      gpu.render({scene:model});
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
      const scale=Math.min(devicePixelRatio,1.65,1140/Math.max(w,h));
      gpu.dpr=scale;gpu.setSize(w,h);node.style.width=node.style.height='100%';aspect.set(w/Math.min(w,h),h/Math.min(w,h));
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
      sheet.remove();shader.remove();gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  };
</script>

<main>
  <div class="art"><canvas {@attach show} aria-label="a sculptural jade evening gown gathered into a narrow waist"></canvas></div><header><h1>Calla</h1><p>Silk gown</p></header><footer><label><span>Flourish</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></footer>
</main>

<style>
  main {--sheet:#17201c;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);align-content:space-between;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#da9a3a 3%,#278477 21%,#b44726 29%,#122927 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.16em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#f1e3aa;clip-path:polygon(0 0,42% 0,42% 100%,0 100%,0 0,57% 0,100% 0,100% 70%,57% 70%,57% 0)}
  h1 {margin:0;font:740 min(20.28vw,13dvh)/.99 "Plus Jakarta Sans Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  .art {position:absolute;inset:0;z-index:-1} .art::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#17201cfb,transparent 36% 64%,#17201cfa)}
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} footer {justify-self:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(20.28vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(15.00vw,16dvh)} main {padding-inline:7vw} footer {justify-self:start}}
</style>
