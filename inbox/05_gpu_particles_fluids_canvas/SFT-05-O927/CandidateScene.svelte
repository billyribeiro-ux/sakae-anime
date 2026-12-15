<script lang="ts">
  import '@fontsource-variable/newsreader';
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
      float phase=.42*t+.34*w;
      float age=fract(phase)-trail*.114;
      float life=max(0.,age);
      float angle=6.283185*u;
      vec3 ink=vec3(0.835,0.208,0.114),body=vec3(0.090,0.220,0.294),rim=vec3(0.878,0.616,0.204),light=vec3(0.129,0.514,0.439);
      float j=mod(id,2.)<1.?-1.:1.;vec2 p=vec2(j*(.49-life*(.36+.59*u)),-.46+life*(2.+v+.34*k)-2.61*life*life);
      gl_Position=vec4(2.*(p+pen*(w-.5)*.12)/aspect,0.,1.);
      gl_PointSize=max(1.,unit*(5.+12.*abs(sin(12.*life+angle)))*(1.-.57*trail));
      glow=w<.5?ink:w<.84?body:rim;
      opacity=smoothstep(.0,.046,age)*(1.-smoothstep(.68,1.,life))*(1.-trail);
    }`;
  const lamp=`#version 300 es
    precision highp float;
    in vec3 glow;
    in float opacity;
    out vec4 pixel;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float bulb=step(abs(q.y),.32)*step(abs(q.x),.93);
      pixel=vec4(glow,bulb*opacity);
    }`;
  let on=$state(false);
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
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(1.000,0.949,0.820,1.);
    function paint(t:number,q:number){
      gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(time,t);gl.uniform1f(dial,q);
      gl.uniform2f(pointer,pen.x,pen.y);
      gl.drawArrays(gl.POINTS,0,9520);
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
  <header><p>Noon parade</p><h1>Paper pop</h1></header><article class="art"><canvas {@attach show} aria-label="red and navy confetti popping from the corners of a cream banner"></canvas></article><div class="rail"><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Toss</button></div>
</main>

<style>
  main {--sheet:#f6f3e7;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#ebaf49 3%,#1f535a 21%,#e23317 29%,#f8efda 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#1f535a;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:540 min(15.69vw,13dvh)/.99 "Newsreader Variable",serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:5px}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .rail {justify-self:end} .art {clip-path:polygon(0 9%,100% 0,100% 91%,0 100%)}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(15.69vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(13.07vw,16dvh)} header {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} .rail {justify-self:start}}
</style>
