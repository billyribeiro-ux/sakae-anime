<script lang="ts">
  import '@fontsource-variable/unbounded';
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
      float x=(s-.5)*1.73,w=.16+.59*smoothstep(.035,.66,abs(x));p=vec3(x,w*(v-.5),.1*cos(15.*v+.68*sin(t)+x)+.17*cos(x*8.)+.16*k*x);p.xy=spin(.26*sin(t*.7))*p.xy;
      p.xz=spin(.34*sin(t)+.55*k+pen.x)*p.xz;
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
      vec3 deep=vec3(0.133,0.196,0.341),silk=vec3(0.388,0.455,0.706),trim=vec3(0.949,0.643,0.471),sheen=vec3(0.988,0.855,1.000);
      float u=weave.x,v=weave.y;
      vec3 dye=abs(u-.5)<.075?trim:mix(silk,deep,step(.8,fract(10.*u+v))*.39);
      float spec=pow(abs(dot(n,normalize(key+vec3(0,0,1)))),24.);
      float fres=pow(1.-abs(n.z),3.);
      vec3 c=dye*(.46+.64*dot(n,key))+.28*deep+sheen*(.62*spec+.41*fres);
      pixel=vec4(c,1.);
    }`;
  let on=$state(false);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    if(!node.getContext('webgl2',{antialias:true})){node.style.opacity='0';return}
    const gpu=new Renderer({canvas:node,webgl:2,antialias:true});
    const gl=gpu.gl,pen=new Vec2(),aspect=new Vec2();
    const base=[0.910,0.898,0.980];gl.clearColor(base[0],base[1],base[2],1);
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
  <h1>BOWLINE</h1><div class="art"><canvas {@attach show} aria-label="a soft lavender bow tie with finely pinched pleats"></canvas></div><aside><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Flourish</button><p>Neckwear</p></aside>
</main>

<style>
  main {--sheet:#190f24;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#36d8c7 3%,#6245f3 21%,#d62d78 29%,#160c32 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.16em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#ffe477;clip-path:polygon(0 0,42% 0,42% 100%,0 100%,0 0,57% 0,100% 0,100% 70%,57% 70%,57% 0)}
  h1 {margin:0;font:740 min(11.56vw,13dvh)/.99 "Unbounded Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:5px}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  aside {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} h1 {text-align:center} .art {border-right:1.5vw solid}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(11.56vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(9.63vw,16dvh)} main {padding-inline:9vw}}
</style>
