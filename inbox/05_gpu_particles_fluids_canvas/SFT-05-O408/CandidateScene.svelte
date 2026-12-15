<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type { Attachment } from 'svelte/attachments';
  import { Renderer, Triangle, Mesh, Program, RenderTarget } from 'ogl';
  const update=`#version 300 es
    precision highp float;
    in vec2 st;
    out vec4 outputInk;
    uniform sampler2D ink;
    uniform vec2 aspect,pen;
    uniform float t,signum;
    void main(){
      vec2 p=(st-.5)*aspect;
      float r=length(p),a=atan(p.y,p.x);
      vec2 velocity=vec2(.4*cos(p.y*25.+t),-.96);
      vec2 prev=texture(ink,st+.014*signum*velocity/aspect).rg;
      float source=exp(-92.*abs(p.x-.14*sin(15.*p.y+2.*t)))*step(abs(p.y),.33);
      float tip=1.-smoothstep(.015,.053,length(st-pen));
      outputInk=vec4(max(prev.r*.963,max(tip,source)),max(prev.g*.978,.45*prev.r),0.,1.);
    }`;
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    if(!node.getContext('webgl2')){node.style.opacity='0';return}
    const renderer=new Renderer({canvas:node,webgl:2,depth:false});
    const gl=renderer.gl;
    node.style.width=node.style.height='100%';
    const shape=new Triangle(gl),make=()=>new RenderTarget(gl,{depth:false,width:4,height:4});
    let read=make(),write=make();
    const data={ink:{value:read.texture},aspect:{value:[1,1]},t:{value:0},signum:{value:1},pen:{value:[-1,-1]}};
    const pass=(fragment:string)=>new Mesh(gl,{geometry:shape,program:new Program(gl,{
      vertex:`#version 300 es
        in vec2 position,uv;
        out vec2 st;
        void main(){gl_Position=vec4(position,0.,1.);st=uv;}`,
      fragment,uniforms:data,depthTest:false
    })});
    const step=pass(update);
    const display=pass(`#version 300 es
      precision highp float;
      uniform sampler2D ink;
      in vec2 st;
      out vec4 pixel;
      void main(){
        vec2 dye=texture(ink,st).rg;
        vec3 paper=vec3(0.035,0.110,0.110),warm=vec3(0.376,0.749,0.478),cool=vec3(0.929,0.439,0.345),glint=vec3(0.792,0.922,0.592);
        float x=dye.r,y=dye.g;
        vec3 result=mix(paper,mix(warm,cool,.5+.5*sin(17.*x+8.*y)),smoothstep(.04,.53,x+y));result+=.35*glint*pow(x,8.);
        pixel=vec4(result,1.);
      }`);
    let fresh=true;
    function draw(t:number,zoom:number){
      data.signum.value=1-2*zoom;
      for(let j=fresh?10:0;j>=0;j--){
        data.t.value=t-j*.045;
        data.ink.value=read.texture;
        renderer.render({scene:step,target:write});
        [read,write]=[write,read];
      }
      fresh=false;
      data.ink.value=read.texture;
      renderer.render({scene:display});
    }
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    let active = false, frame = 0, before = 0, seconds = 0, zoom = 0, target = 0;
    function tick(now: number) {
      const dt = before ? Math.min(.05,(now-before)/1000) : 0;
      before = now;
      seconds += dt;
      zoom += (target-zoom)*(quiet.matches ? 1 : 1-Math.exp(-6*dt));
      draw(seconds,zoom);
      if (!quiet.matches) frame=requestAnimationFrame(tick);
    }
    function wake() {
      cancelAnimationFrame(frame);
      before=0;
      if (active && !document.hidden && !gl.isContextLost()) tick(0);
    }
    function measure() {
      const w=node.clientWidth,h=node.clientHeight;
      if (!w || !h) return;
      const density=Math.min(devicePixelRatio,1.6,1380/Math.max(w,h));
      renderer.dpr=density;renderer.setSize(w,h);
      node.style.width=node.style.height='100%';
      data.aspect.value=[w/Math.min(w,h),h/Math.min(w,h)];
      const s=460/Math.max(w,h);
      for(const target of [read,write]) target.setSize(Math.round(s*w),Math.round(s*h));
      fresh=true;
      wake();
    }
    const ro = new ResizeObserver(measure);
    const io = new IntersectionObserver(([entry])=>{active=entry.isIntersecting;wake()});
    const events = new AbortController(), options={signal:events.signal};
    node.addEventListener('pointermove',e=>{if(!quiet.matches)data.pen.value=[e.offsetX/node.clientWidth,1-e.offsetY/node.clientHeight]},options);
    node.addEventListener('pointerleave',()=>{data.pen.value=[-1,-1]},options);
    quiet.addEventListener('change',wake,options);
    document.addEventListener('visibilitychange',wake,options);
    node.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);node.style.opacity='0'},options);
    move = value=>{target=Number(value);wake()};
    measure(); ro.observe(node); io.observe(node);
    return ()=>{
      cancelAnimationFrame(frame); events.abort(); ro.disconnect(); io.disconnect();
      move=()=>{};
      step.program.remove();display.program.remove();shape.remove();
      for(const target of [read,write]){gl.deleteTexture(target.texture.texture);gl.deleteFramebuffer(target.buffer)}
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  };
</script>

<main>
  <aside><h1>Plume</h1><small>Capillary flow</small><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Reverse flow</button></aside>
  <figure><canvas {@attach scene} aria-label="a green branching frond tipped with orange spores"></canvas></figure>
</main>

<style>
  main {--stock:#12131b;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;}
  figure {position:relative;min-height:0;min-width:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#caeb97,#60bf7a 17%,#264052 35%,#091c1c 64%)}
  
  h1 {margin:0;font:500 min(20.00vw,13dvh)/1 'Fraunces Variable',serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  main {display:grid;grid-template-rows:auto 1fr;gap:4dvh}
  aside {display:grid;grid-template-columns:1fr auto;align-items:end;gap:10px}
  h1 {grid-column:1/-1}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(7.04vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} main {grid-template-rows:1fr;grid-template-columns:2fr 3fr;gap:4vw} aside {align-self:end;grid-template-columns:1fr;justify-items:start;gap:4dvh}}
</style>
