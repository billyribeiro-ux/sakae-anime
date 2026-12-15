<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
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
      
      p.y+=.22;
      float j=floor(p.x*83.);
      float h=.57*exp(-j*j*.0017)*(.66+.33*cos(j*.59-2.*t))+.06;
      float x=fract(p.x*83.)-.5;
      float d=length(vec2(x*.014,p.y-h-.08*abs(p.x)));
      c+=vec3(.97,.76,.26)*exp(-195.*d);
      float y=p.y-.08*abs(p.x);
      c+=vec3(.1,.82,.73)*exp(-5.*abs(x)-3.*abs(y-h))*
        (.65+.35*sin(129.*y-9.*t))*step(0.,y)*step(y,h*(1.+k));
      
      pixel=vec4(c,1.);
    }`;
  let dial=$state(0);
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
          vec2 tap=vec2(cos(i*1.0472),sin(i*1.0472))*i*1.5;
          aura+=texture(plate,uv+tap*stepUV).rgb/12.;
        }
        vec3 base=vec3(0.031,0.086,0.110);
        pixel=vec4(base+core+1.9*aura,1.);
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
  <div class="art"><canvas {@attach show} aria-label="a sparkling tidal crown with spires of light"></canvas></div><h1>Celadon</h1><footer><p>Crown of lights</p><label><span>Spire</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></footer>
</main>

<style>
  main {--sheet:#0d1f1f;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);align-content:space-between;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#da9a3a 3%,#278477 21%,#b44726 29%,#122927 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#f1e3aa;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:740 min(14.49vw,13dvh)/.99 "Plus Jakarta Sans Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  .art {position:absolute;inset:0;z-index:-1} .art::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#0d1f1ffb,transparent 36% 64%,#0d1f1ffa)}
  footer {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} h1 {text-align:right}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(14.49vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(12.07vw,16dvh)} footer {flex-direction:row-reverse}}
</style>
