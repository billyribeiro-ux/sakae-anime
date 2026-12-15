<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import type {Attachment} from 'svelte/attachments';
  const sparks=`#version 300 es
    precision highp float;
    uniform vec2 aspect,pen;
    uniform float t,k,unit;
    out vec3 glow;
    out float opacity;
    float random(float n){return fract(sin(23.43*n)*17642.89);}
    void main(){
      float id=float(gl_VertexID/14),trail=float(gl_VertexID%14)/14.;
      float u=random(id+1.32),v=random(id+5.78),w=random(id+27.12);
      float phase=.29*t+.21+.27*mod(id,2.);
      float age=fract(phase)-trail*.114;
      float life=max(0.,age);
      float angle=6.283185*u;
      vec3 ink=vec3(0.835,0.478,0.137),body=vec3(0.961,0.663,0.196),rim=vec3(0.992,0.910,0.463),light=vec3(1.000,0.973,0.784);
      float r=(.24+.26*v)*(1.-exp(-3.8*life));vec2 p=vec2(.36*mod(id,2.)-.18,.18)+r*vec2(cos(angle),sin(angle));p.y-=(.61+.56*k)*life*life;
      gl_Position=vec4(2.*(p+pen*(w-.5)*.12)/aspect,0.,1.);
      gl_PointSize=max(1.,unit*(3.+5.*v)*(1.-.57*trail));
      glow=mix(ink,light,w);
      opacity=smoothstep(.0,.046,age)*(1.-smoothstep(.68,1.,life))*(1.-trail);
    }`;
  const lamp=`#version 300 es
    precision highp float;
    in vec3 glow;
    in float opacity;
    out vec4 pixel;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float bulb=.71*exp(-4.*dot(q,q));
      pixel=vec4(glow,bulb*opacity);
    }`;
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    const context=node.getContext('webgl2',{depth:false,alpha:false});
    if(!context){node.style.opacity='0';return}
    const gl=context,pen={x:0,y:0},program=gl.createProgram();
    for(const [i,source] of [sparks,lamp].entries()){
      const shader=gl.createShader(i?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER)!;
      gl.shaderSource(shader,source);gl.compileShader(shader);
      gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(program);gl.useProgram(program);
    const uniform=(s:string)=>gl.getUniformLocation(program,s);
    const time=uniform('t'),dial=uniform('k'),pointer=uniform('pen');
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
    gl.clearColor(0.027,0.118,0.137,1.);
    function paint(t:number,q:number){
      gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(time,t);gl.uniform1f(dial,q);
      gl.uniform2f(pointer,pen.x,pen.y);
      gl.drawArrays(gl.POINTS,0,23800);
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
      const scale=Math.min(devicePixelRatio,1.65,1260/Math.max(w,h));
      node.width=w*scale;node.height=h*scale;
      gl.viewport(0,0,node.width,node.height);
      const s=Math.min(w,h);
      gl.uniform2f(uniform('aspect'),w/s,h/s);
      gl.uniform1f(uniform('unit'),s*scale/720);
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
      gl.deleteProgram(program);gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  };
</script>

<main>
  <header><p>Opening display</p><label><span>Gravity</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></header><div class="art"><canvas {@attach show} aria-label="two enormous golden willow bursts trailing embers into a green sky"></canvas></div><h1>Gold willow</h1>
</main>

<style>
  main {--sheet:#0d1f1f;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#da9a3a 3%,#278477 21%,#b44726 29%,#122927 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#f1e3aa;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:740 min(9.22vw,13dvh)/.99 "Plus Jakarta Sans Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} h1 {text-align:right} .art {border-radius:0 4vw 0 4vw}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(5.20vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(3.71vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} h1 {text-align:left}}
</style>
