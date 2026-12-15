<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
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
      p.xz=rotate(.55*t+.54)*p.xz;p.xy=rotate(.3)*p.xy;
      p.xz=rotate(p.y*.91+.36*sin(t))*p.xz;
      vec3 q=abs(p)-vec3(.56,.99,.56);
      float d=(length(max(q,0.))-.088)*.65;
      return max(cut,d);
    }
    void main(){
      vec2 uv=(gl_FragCoord.xy-.5*view)/min(view.x,view.y);
      vec3 ray=normalize(vec3(uv+vec2(0.,.038),-1.19)),eye=vec3(0.,0.,5.1);
      vec3 paper=vec3(0.047,0.031,0.165),clay=vec3(0.475,0.341,0.929),vein=vec3(0.988,0.224,0.635),sun=vec3(0.459,1.000,1.000),ground=vec3(0.176,0.192,0.475);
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
  <canvas {@attach scene} aria-label="a blunt twisted prism reflecting two wavelengths"></canvas>
  <section><small>Coated glass</small><h1>DICHROIC</h1></section><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Cross section</button>
</main>

<style>
  main {--stock:#0c082a;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;z-index:-2}
  main {background:radial-gradient(ellipse at 64% 63%,#75ffff,#7957ed 17%,#2d3179 35%,#0c082a 64%)}
  main::before {content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(to top,#12131bee,transparent 34%,transparent 76%,#12131bbb)}
  h1 {margin:0;font:650 min(14.04vw,13dvh)/1 'Bricolage Grotesque Variable',sans-serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  section {text-align:center;display:grid;gap:1.5dvh}
  button {position:absolute;bottom:5%;left:50%;transform:translateX(-50%)}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(14.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
