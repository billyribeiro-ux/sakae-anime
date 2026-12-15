<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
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
      vec3 bg=vec3(0.102,0.063,0.110),ink=vec3(0.345,0.192,0.275),body=vec3(0.937,0.380,0.212),rim=vec3(1.000,0.855,0.518),light=vec3(0.973,0.937,0.863);
      vec2 p=(st-.5)*aspect-.13*pen;
      p.y+=.13;
      vec3 c=bg*.34;
      for(int i=0;i<19;i++){
        float z=float(i)+1.-fract(t*(.71+.66*k));
        float j=z+t*(.71+.66*k);
        vec2 q=p*(z+.33)-vec2(.71*sin(j*.24+t*.37),0.);
        float pole=filament(abs(q.x)-1.27,.017)*step(abs(q.y-.19),.72);float bulb=length(vec2(abs(q.x)-1.24,q.y-.91));
        float wire=pole*.43+filament(bulb,.079)+filament(abs(q.x)-.91,.062)*filament(q.y+.46,.061);
        vec3 glow=mix(body,rim,step(.0,q.y));
        c+=wire*glow*exp(-.089*z);
      }
      pixel=vec4(c,1.);
    }`;
  let dial=$state(0);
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
  <header><p>Freeway lights</p><label><span>Speed <output>{dial}%</output></span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /></label></header><figure class="stage"><canvas {@attach render} aria-label="orange lamps rushing along a dark highway"></canvas></figure><h1>Night drive</h1>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#161516}
  h1 {margin:0;font:400 min(14.394vw,13dvh)/1 'Instrument Serif',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#ff4b14 5%,#ffca64 14%,#95364c 25%,#15171d 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-family:ui-monospace,monospace;font-weight:600} p::before {content:"";display:inline-block;margin-right:.8em;width:.7em;height:.7em;background:currentColor}
  .stage {clip-path:circle(48% at center)}
  main {grid-template-rows:auto 1fr auto} header {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between} h1 {text-align:right}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(7.52vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(6.06vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:auto 1fr} .stage {grid-area:1/2/3/3} h1 {align-self:end;text-align:left} header {display:grid;justify-items:start;align-content:start;gap:1.5dvh}}
  output {font-variant-numeric:tabular-nums;display:inline-block;text-align:right;width:4ch} label {font-family:ui-monospace,monospace;font-size:13px}
</style>
