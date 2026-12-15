<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Triangle,Program,Mesh,RenderTarget,Vec2} from 'ogl';
  const vertex=`#version 300 es
        in vec2 position;
        out vec2 uv;
        void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}`;
  const sparks=`#version 300 es
    precision highp float;
    uniform vec2 aspect,pen;
    uniform float t,k;
    in vec2 uv;
    out vec4 pixel;
    void main(){
      vec2 p=(uv-.5)*aspect-.14*pen;
      vec3 c=vec3(0.);
      
      vec2 q=p;
      q.x-=q.y*(.73+1.3*k);
      float j=floor(q.x*18.);
      float z=fract(sin(j*18.51)*647.9);
      vec2 ray=vec2((fract(18.*q.x)-.5)/18.,fract(q.y+t*(.3+.86*z)+j*17.8)-.4);
      float v=exp(-430.*abs(ray.x)-abs(ray.y)*(ray.y<0.?170.:12.));
      c+=mix(vec3(.2,.73,.8),vec3(1.,.53,.11),z)*v;
      for(int i=0;i<4;i++){
        vec2 s=p-.33*vec2(cos(t*.24+float(i)*1.57),sin(t*.24+float(i)*1.57));
        c+=vec3(.94,.86,.56)*exp(-26.*length(s)-1.7e3*abs(s.x*s.y));
      }
      pixel=vec4(c,1.);
    }`;
  let on=$state(false);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    if(!node.getContext('webgl2')){node.style.opacity='0';return}
    const gpu=new Renderer({canvas:node,depth:false,webgl:2});
    const gl=gpu.gl,plane=new Triangle(gl),pen=new Vec2(),aspect=new Vec2();
    const plate=new RenderTarget(gl,{width:2,height:2,depth:false});
    const inputs={pen:{value:pen},aspect:{value:aspect},t:{value:0},k:{value:0}};
    const light=new Mesh(gl,{geometry:plane,program:new Program(gl,{vertex,fragment:sparks,uniforms:inputs})});
    const glass=new Mesh(gl,{geometry:plane,program:new Program(gl,{vertex,uniforms:{plate:{value:plate.texture}},fragment:`#version 300 es
      precision highp float;
      in vec2 uv;
      uniform sampler2D plate;
      out vec4 pixel;
      void main(){
        vec3 core=texture(plate,uv).rgb,aura=vec3(0.);
        vec2 stepUV=1./vec2(textureSize(plate,0));
        for(int j=1;j<=12;j++){
          float i=float(j);
          vec2 tap=vec2((i-6.5)*3.8,cos(i));
          aura+=texture(plate,uv+tap*stepUV).rgb/12.;
        }
        vec3 base=vec3(0.027,0.118,0.141);
        pixel=vec4(base+core+1.6*aura,1.);
      }`})});
    function paint(t:number,k:number){
      inputs.t.value=t;inputs.k.value=k;
      gpu.render({scene:light,target:plate});
      gpu.render({scene:glass});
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
      const scale=Math.min(devicePixelRatio,1.65,925/Math.max(w,h));
      gpu.dpr=scale;gpu.setSize(w,h);node.style.width=node.style.height='100%';
      aspect.set(w/Math.min(w,h),h/Math.min(w,h));plate.setSize(node.width,node.height);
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
      light.program.remove();glass.program.remove();plane.remove();
      gl.deleteTexture(plate.texture.texture);gl.deleteFramebuffer(plate.buffer);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  };
</script>

<main>
  <figure class="art"><canvas {@attach show} aria-label="a meteor shower against oversize starbursts"></canvas></figure><header><p>Meteor field</p><h1>Crosswind</h1><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Slant</button></header>
</main>

<style>
  main {--sheet:#0e211b;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f3b623 3%,#3c9983 21%,#e84f54 29%,#112820 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#fce8bd;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:540 min(15.69vw,13dvh)/.99 "Fraunces Variable",serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:2em}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .art {clip-path:polygon(12% 0,100% 0,100% 88%,88% 100%,0 100%,0 12%)}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(8.85vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(6.32vw,16dvh)} main {grid-template-columns:3fr 2fr;grid-template-rows:1fr} header {align-self:end}}
</style>
