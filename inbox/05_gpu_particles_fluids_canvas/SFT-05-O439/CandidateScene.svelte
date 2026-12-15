<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import type { Attachment } from 'svelte/attachments';
  import {Renderer,Triangle,Mesh,Program} from 'ogl';
  const shader=`#version 300 es
    precision highp float;
    uniform float t,plane;
    uniform vec2 view;
    out vec4 pixel;
    mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    float surface(vec3 p){
      float cut=p.x+plane*1.7-1.64;
      p.xy=rotate(.36*t)*p.xy;p.xz=rotate(.64)*p.xz;
      float d=length(vec2(length(p.xy)-.97,p.z))-.19;
      d=min(d,length(p)-.48);
      d=min(d,max(length(p.yz)-.05,abs(p.x)-1.32));
      return max(cut,d);
    }
    void main(){
      vec2 uv=(gl_FragCoord.xy-.5*view)/min(view.x,view.y);
      vec3 ray=normalize(vec3(uv,-1.51)),eye=vec3(0.,0.,5.1);
      vec3 paper=vec3(0.851,0.902,0.902),clay=vec3(0.063,0.275,0.478),vein=vec3(0.875,0.357,0.055),sun=vec3(0.063,0.110,0.220),ground=vec3(0.184,0.525,0.616);
      vec3 color=mix(paper,ground,.16*exp(-2.1*length(uv)));
      float depth=3.1;
      for(int k=0;k<46;k++){
        vec3 p=eye+ray*depth;
        float gap=surface(p);
        if(gap<.0025){
          vec2 h=vec2(.003,0.);
          vec3 normal=normalize(vec3(surface(p+h.xyy),surface(p+h.yxy),surface(p+h.yyx))-gap);
          vec3 lamp=normalize(vec3(-.5,.7,.49));
          float light=max(dot(normal,lamp),0.),gloss=pow(max(0.,dot(reflect(ray,normal),lamp)),24.);
          float rim=pow(1.-max(0.,dot(normal,-ray)),3.);
          vec3 f=reflect(ray,normal);color=mix(clay,vein,.5+.5*cos(9.*f.y+2.*f.x+t))*(.31+.64*light)+sun*(rim+gloss);
          break;
        }
        depth+=gap*.72;
        if(depth>7.)break;
      }
      pixel=vec4(color,1.);
    }`;
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    if(!node.getContext('webgl2')){node.style.opacity='0';return}
    const context=new Renderer({canvas:node,depth:false,webgl:2});
    node.style.width=node.style.height='100%';
    const gl=context.gl,geom=new Triangle(gl);
    const uniforms={view:{value:[1,1]},plane:{value:0},t:{value:0}};
    const program=new Program(gl,{uniforms,depthTest:false,
      vertex:`#version 300 es
      in vec2 position;
      void main(){gl_Position=vec4(position,0.,1.);}`,
      fragment:shader
    });
    const screen=new Mesh(gl,{geometry:geom,program});
    function draw(t:number,q:number){
      uniforms.plane.value=q;uniforms.t.value=t;
      context.render({scene:screen});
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
      const density=Math.min(devicePixelRatio,1.6,970/Math.max(w,h));
      context.dpr=density;
      context.setSize(w,h);node.style.width=node.style.height='100%';
      uniforms.view.value=[node.width,node.height];
      wake();
    }
    const ro = new ResizeObserver(measure);
    const io = new IntersectionObserver(([entry])=>{active=entry.isIntersecting;wake()});
    const events = new AbortController(), options={signal:events.signal};
    quiet.addEventListener('change',wake,options);
    document.addEventListener('visibilitychange',wake,options);
    node.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);node.style.opacity='0'},options);
    move = value=>{target=Number(value);wake()};
    measure(); ro.observe(node); io.observe(node);
    return ()=>{
      cancelAnimationFrame(frame); events.abort(); ro.disconnect(); io.disconnect();
      move=()=>{};
      geom.remove();program.remove();gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  };
</script>

<main>
  <figure><canvas {@attach scene} aria-label="a toroidal shield containing a gyroscopic core"></canvas></figure>
  <header><h1>Reentry</h1><small>Heat shield</small></header><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Cross section</button>
</main>

<style>
  main {--stock:#d9e6e6;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#191815;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;z-index:-2}
  figure {position:absolute;inset:0;z-index:-2;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#101c38,#10467a 17%,#2f869d 35%,#d9e6e6 64%)}
  main::before {content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(to bottom,#f7f4e9ee,transparent 34%,transparent 76%,#f7f4e9bb)}
  h1 {margin:0;font:650 min(17.68vw,13dvh)/1 'Jetbrains Mono Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#191815;color:#f7f4e9}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  header {display:grid;gap:2dvh}
  button {position:absolute;bottom:4%;right:5%}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(14.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
