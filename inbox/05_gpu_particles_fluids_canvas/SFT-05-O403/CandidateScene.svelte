<script lang="ts">
  import '@fontsource-variable/newsreader';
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
      vec2 velocity=vec2(.06,.6*cos(12.*p.x-t));
      vec2 prev=texture(ink,st+.014*signum*velocity/aspect).rg;
      float source=exp(-83.*abs(p.y+.2*sin(5.*p.x+t)+.072*cos(13.*p.x-2.*t)));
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
        vec3 paper=vec3(0.937,0.886,0.804),warm=vec3(0.851,0.663,0.459),cool=vec3(0.255,0.141,0.122),glint=vec3(1.000,0.961,0.875);
        float x=dye.r,y=dye.g;
        vec3 result=mix(paper,mix(warm,cool,smoothstep(.15,.82,x)),smoothstep(.01,.4,x+y)*(.71+.29*cos(49.*x)));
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
  <div><canvas {@attach scene} aria-label="the moving contours of a sandbank"></canvas></div>
  <section><h1>Loam</h1><small>Strata</small></section><footer><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Reverse flow</button></footer>
</main>

<style>
  main {--stock:#efe2cd;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#191815;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;z-index:-2}
  div {position:absolute;inset:0;z-index:-2;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#fff5df,#d9a975 17%,#9e4940 35%,#efe2cd 64%)}
  main::before {content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(to top,#f7f4e9ee,transparent 34%,transparent 76%,#f7f4e9bb)}
  h1 {margin:0;font:500 min(20.00vw,13dvh)/1 'Newsreader Variable',serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:2px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#191815;color:#f7f4e9}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  section {position:absolute;bottom:6%;right:5%;text-align:right}
  small {display:block;margin-top:2dvh}
  footer {text-align:right}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(14.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
