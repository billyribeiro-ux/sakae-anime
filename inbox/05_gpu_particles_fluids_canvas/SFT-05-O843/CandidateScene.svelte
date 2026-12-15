<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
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
      vec3 bg=vec3(0.929,0.894,0.820),ink=vec3(0.529,0.282,0.208),body=vec3(0.773,0.561,0.325),rim=vec3(0.137,0.208,0.149),light=vec3(1.000,0.969,0.894);
      vec2 p=(st-.5)*aspect-.13*pen;
      p.y+=.13;
      vec3 c=bg*.34;
      for(int i=0;i<19;i++){
        float z=float(i)+1.-fract(t*(.71+.66*k));
        float j=z+t*(.71+.66*k);
        vec2 q=p*(z+.37)-vec2(.32*sin(j*.34+t*.39),0.);
        float d=length(vec2(q.x,max(q.y-.56,0.)));
        float wire=filament(d-1.26,.037)*step(-.78,q.y)+.39*filament(q.y+.78,.031)*step(abs(q.x),1.26);
        vec3 glow=mix(ink,body,.68+.29*cos(j*.87));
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
  <header><p>Late showing</p><h1>Museum after</h1><label><span>Stride <output>{dial}%</output></span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /></label></header><article class="stage"><canvas {@attach render} aria-label="a corridor of softly glowing brass arches"></canvas></article>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#1b1b19;--paper:#f5f2e9}
  h1 {margin:0;font:400 min(13.194vw,13dvh)/1 'Cormorant Garamond',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#df582c 5%,#d8bb72 14%,#427683 25%,#e5e1d5 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-family:ui-monospace,monospace;font-weight:600} p::before {content:"";display:inline-block;margin-right:.8em;width:.7em;height:.7em;background:currentColor}
  .stage {clip-path:polygon(0 0,94% 0,100% 9%,100% 100%,6% 100%,0 91%)}
  main {grid-template-rows:auto 1fr} header {display:grid;justify-items:start;align-content:start;gap:1.5dvh}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(13.19vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(11.46vw,16dvh)} main {padding-inline:8vw} header {display:grid;grid-template-columns:1fr auto;align-items:center} h1 {grid-area:2/1/3/3} header>:last-child {grid-area:1/2/2/3}}
  output {font-variant-numeric:tabular-nums;display:inline-block;text-align:right;width:4ch} label {font-family:ui-monospace,monospace;font-size:13px}
</style>
