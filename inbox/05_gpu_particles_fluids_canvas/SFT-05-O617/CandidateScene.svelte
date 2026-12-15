<script lang="ts">
  import '@fontsource-variable/newsreader';
  import type {Attachment} from 'svelte/attachments';
  import {Mesh,Triangle,Renderer,Program,RenderTarget,Vec2} from 'ogl';
  const grow=`#version 300 es
    precision highp float;
    uniform sampler2D state;
    uniform vec2 pen,aspect;
    uniform float t,k;
    in vec2 uv;
    out vec4 signal;
    float hash(vec2 p){
      vec3 f=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      f+=dot(f,f.zxy+33.33);return fract((f.x+f.y)*f.z);
    }
    float noise2(vec2 p){
      vec2 z=floor(p),q=fract(p);
      q=q*q*(3.-2.*q);
      return mix(mix(hash(z),hash(z+vec2(1,0)),q.x),mix(hash(z+vec2(0,1)),hash(z+1.),q.x),q.y);
    }
    void main(){
      vec2 p=(uv-.5)*aspect-.11*pen;
      float a=atan(p.y,p.x),r=length(p);
      float s=smoothstep(.6,.81,noise2(p*7.+vec2(.17*t,0.)));
      vec2 v=.002*vec2(sin(t+13.*p.y),cos(7.*p.x));
      vec2 q=uv-v/aspect;
      vec2 c=texture(state,q).rg;
      vec2 avg=(textureOffset(state,q,ivec2(1,0)).rg+textureOffset(state,q,ivec2(-1,0)).rg
              +textureOffset(state,q,ivec2(0,1)).rg+textureOffset(state,q,ivec2(0,-1)).rg)*.25;
      vec2 lap=avg-c;
      vec2 next=vec2(mix(c.x,s,.09)+(.32+.55*k)*lap.x,mix(c.y,c.x,.026)+.56*lap.y);
      signal=vec4(next,0.,1.);
    }`;
  
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    if(!node.getContext('webgl2')){node.style.opacity='0';return}
    const gpu=new Renderer({canvas:node,depth:false,webgl:2});
    const gl=gpu.gl,pen=new Vec2(),screen=new Triangle(gl);
    const buffers=[0,1].map(()=>new RenderTarget(gl,{width:2,height:2,depth:false}));
    const inputs={state:{value:buffers[0].texture},pen:{value:pen},aspect:{value:new Vec2()},t:{value:0},k:{value:0}};
    const make=(fragment:string)=>new Mesh(gl,{geometry:screen,program:new Program(gl,{uniforms:inputs,fragment,
      vertex:`#version 300 es
        in vec2 position;
        out vec2 uv;
        void main(){uv=.5+.5*position;gl_Position=vec4(position,0.,1.);}`})});
    const update=make(grow);
    const view=make(`#version 300 es
      precision highp float;
      uniform sampler2D state;
      in vec2 uv;
      out vec4 pixel;
      void main(){
        vec3 bg=vec3(0.929,0.890,0.812),ink=vec3(0.098,0.133,0.129),body=vec3(0.533,0.431,0.314),rim=vec3(0.780,0.216,0.118),light=vec3(0.851,0.745,0.588);
        vec2 f=texture(state,uv).rg;
        float x=f.x,y=f.y;
        vec3 color=mix(bg,ink,smoothstep(.14,.18,y));color=mix(color,rim,smoothstep(.21,.24,x));color=mix(color,body,step(.55,x));
        pixel=vec4(color,1.);
      }`);
    let warm=true,read=0;
    function paint(t:number,k:number){
      inputs.k.value=k;
      for(let j=warm?17:1;j>=0;j--){
        inputs.t.value=t-j*.018;
        gpu.render({scene:update,target:buffers[1-read]});
        read=1-read;inputs.state.value=buffers[read].texture;
      }
      gpu.render({scene:view});warm=false;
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
      const scale=Math.min(devicePixelRatio,1.65,1030/Math.max(w,h));
      gpu.dpr=scale;gpu.setSize(w,h);node.style.width=node.style.height='100%';
      inputs.aspect.value.set(w/Math.min(w,h),h/Math.min(w,h));
      const d=443/Math.max(w,h);
      buffers.forEach(b=>b.setSize(Math.max(3,Math.round(w*d)),Math.max(3,Math.round(h*d))));warm=true;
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
      update.program.remove();view.program.remove();screen.remove();
      for(const b of buffers){gl.deleteFramebuffer(b.buffer);gl.deleteTexture(b.texture.texture)}
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  };
</script>

<main>
  <p>Lichen colony</p><figure class="stage"><canvas {@attach render} aria-label="red lichen growing in patches across a white substrate"></canvas></figure><footer><h1>Oxidation</h1><label>Humidity<input type="range" min="0" max="100" value="0" oninput={e => change(e.currentTarget.valueAsNumber/100)} /></label></footer>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#1b1b19;--paper:#f6efdc}
  h1 {margin:0;font:530 min(17.593vw,13dvh)/1 'Newsreader Variable',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#d9411a 5%,#49574f 14%,#d4ab46 25%,#e9e3d6 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-weight:600;border-left:2px solid;padding-left:1em}
  .stage {border-radius:50% 50% 0 0}
  main {grid-template-rows:auto 1fr auto} footer {display:grid;justify-items:start;align-content:start;gap:1.5dvh;justify-items:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(9.19vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(7.41vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:auto 1fr} .stage {grid-area:1/2/3/3} footer {align-self:center;justify-items:start} p {justify-self:start}}
</style>
