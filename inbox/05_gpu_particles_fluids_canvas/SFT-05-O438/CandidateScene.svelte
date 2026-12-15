<script lang="ts">
  import '@fontsource-variable/fraunces';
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
      p.yz=rotate(.78+.35*sin(t*.65))*p.yz;p.xz=rotate(t*.38)*p.xz;
      float angle=atan(p.z,p.x),h=mod(angle+.2856,.5712)-.2856;
      float r=length(p.xz);
      float tip=length(vec3(r*cos(h)-.92,p.y-.23*cos(t+5.*angle),r*sin(h)))-.27;
      float d=min(length(p)-.69,tip*.67);
      return max(cut,d);
    }
    void main(){
      vec2 uv=(gl_FragCoord.xy-.5*view)/min(view.x,view.y);
      vec3 ray=normalize(vec3(uv,-1.51)),eye=vec3(0.,0.,5.1);
      vec3 paper=vec3(0.035,0.110,0.110),clay=vec3(0.376,0.749,0.478),vein=vec3(0.929,0.439,0.345),sun=vec3(0.792,0.922,0.592),ground=vec3(0.149,0.251,0.322);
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
          color=mix(clay,vein,clamp(.5+.61*normal.y,0.,1.))*(.44+.64*light)+sun*(gloss+.44*rim);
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
  <aside><h1>Spore</h1><small>Fructification</small><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Cross section</button></aside>
  <figure><canvas {@attach scene} aria-label="a ring of living spores budding from a nucleus"></canvas></figure>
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
