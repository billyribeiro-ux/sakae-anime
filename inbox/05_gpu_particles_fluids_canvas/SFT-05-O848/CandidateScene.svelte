<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Program,Triangle,Mesh,RenderTarget,Vec2} from 'ogl';
  const vertex=`#version 300 es
    in vec2 position;
    out vec2 st;
    void main(){st=.5+.5*position;gl_Position=vec4(position,0.,1.);}`;
  const ribbons=`#version 300 es
    precision highp float;
    uniform vec2 aspect,pen;
    uniform float t,k;
    in vec2 st;
    out vec4 pixel;
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    float filament(float d,float w){return 1.-smoothstep(w,w+.011,abs(d));}
    void main(){
      vec3 bg=vec3(0.047,0.125,0.114),ink=vec3(0.173,0.522,0.435),body=vec3(0.596,0.784,0.290),rim=vec3(0.996,0.502,0.329),light=vec3(0.976,0.847,0.510);
      vec2 p=(st-.5)*aspect-.13*pen;
      p=spin(.42*sin(.38*t))*p;
      vec3 c=bg*.34;
      for(int i=0;i<19;i++){
        float z=float(i)+1.-fract(t*(.71+.66*k));
        float j=z+t*(.71+.66*k);
        vec2 q=spin(.21*j)*p*(z+.4)+vec2(.42*cos(t+j*.23),0.);
        float d=length(q*vec2(1.57,.71));
        float wire=filament(d-1.22,.067)*(.59+.38*cos(q.y*11.));
        vec3 glow=mix(ink,light,.49+.41*sin(.77*j));
        c+=wire*glow*exp(-.089*z);
      }
      pixel=vec4(c,1.);
    }`;
  let on=$state(false);
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    if(!node.getContext('webgl2')){node.style.opacity='0';return}
    const renderer=new Renderer({canvas:node,webgl:2,depth:false});
    const gl=renderer.gl,pen=new Vec2(),aspect=new Vec2();
    const image=new RenderTarget(gl,{width:2,height:2,depth:false});
    const triangle=new Triangle(gl);
    const input={aspect:{value:aspect},pen:{value:pen},t:{value:0},k:{value:0}};
    const beam=new Program(gl,{vertex,fragment:ribbons,uniforms:input});
    const soft=new Program(gl,{vertex,uniforms:{source:{value:image.texture}},fragment:`#version 300 es
      precision highp float;
      in vec2 st;
      out vec4 pixel;
      uniform sampler2D source;
      void main(){
        vec3 c=texture(source,st).rgb;
        vec2 stepUV=1./vec2(textureSize(source,0));
        vec3 sum=vec3(0.);
        for(int i=0;i<12;i++){
          float a=float(i)*2.39996;
          vec2 offset=vec2(sin(a),cos(a))*(1.3+float(i)*.82);
          sum+=max(vec3(0.),texture(source,st+offset*stepUV).rgb-.11);
        }
        pixel=vec4(c+.15*sum,1.);
      }`});
    const rig=new Mesh(gl,{geometry:triangle,program:beam}),glare=new Mesh(gl,{geometry:triangle,program:soft});
    function paint(t:number,k:number){
      input.t.value=t;input.k.value=k;
      renderer.render({scene:rig,target:image});
      renderer.render({scene:glare});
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
      const scale=Math.min(devicePixelRatio,1.65,1060/Math.max(w,h));
      renderer.dpr=scale;renderer.setSize(w,h);node.style.width=node.style.height='100%';
      image.setSize(node.width,node.height);aspect.set(w/Math.min(w,h),h/Math.min(w,h));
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
      beam.remove();soft.remove();triangle.remove();
      gl.deleteTexture(image.texture.texture);gl.deleteFramebuffer(image.buffer);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  };
</script>

<main>
  <div class="stage"><canvas {@attach render} aria-label="a curving magnesium-green tunnel with ribbed walls"></canvas></div><aside><h1>Bio train</h1><p>Green transport</p><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Speed</button></aside>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#161516}
  h1 {margin:0;font:530 min(17.593vw,13dvh)/1 'Fraunces Variable',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#dbf638 5%,#f6735a 14%,#72e9ba 25%,#0e1a1b 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:0}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-family:ui-monospace,monospace;font-weight:600} p::before {content:"";display:inline-block;margin-right:.8em;width:.7em;height:.7em;background:currentColor}
  .stage {clip-path:inset(0 round 3vw)}
  main {grid-template-rows:1fr auto} aside {display:grid;justify-items:start;align-content:start;gap:1.5dvh;justify-items:center}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(17.59vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(15.00vw,16dvh)} aside {display:grid;grid-template-columns:1fr auto;justify-items:end;align-items:center} h1 {grid-area:1/1/3/2;justify-self:start;font-size:min(6.5vw,14dvh)}}
  button::before {content:"";display:inline-block;inline-size:.68em;block-size:.68em;margin-right:.71em;border:1px solid;transform:rotate(45deg)} button[aria-pressed=true]::before {background:currentColor}
</style>
