<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  const positions=`#version 300 es
    precision highp float;
    uniform vec2 aspect,pen;
    uniform float t,k,scale;
    out vec3 tint;
    float hash(float x){return fract(sin(x*11.613)*3981.45);}
    void main(){
      float id=float(gl_VertexID),u=hash(id),v=hash(id+124.186),w=hash(41.61+id*3.);
      float a=6.283185*u;
      float x=(u-.5)*aspect.x;float f=.5+.5*cos(t*2.1+31.*w);
      vec2 p=vec2(x+.061*sin(t+31.*v),.21*cos(6.*x+t)+.46*(v-.5)+k*.27*sin(12.*w+t));
      gl_Position=vec4(2.*(p+.14*pen*(w-.5))/aspect,0.,1.);
      gl_PointSize=max(1.,scale*(4.+16.*pow(w,8.)));
      vec3 ink=vec3(0.345,0.192,0.275),body=vec3(0.937,0.380,0.212),rim=vec3(1.000,0.855,0.518),light=vec3(0.973,0.937,0.863);
      tint=mix(body,rim,w)*f;
    }`;
  const points=`#version 300 es
    precision highp float;
    in vec3 tint;
    out vec4 pixel;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float alpha=.83*exp(-5.*dot(q,q));
      pixel=vec4(tint,alpha);
    }`;
  let on=$state(false);
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    const context=node.getContext('webgl2',{depth:false});
    if(!context){node.style.opacity='0';return}
    const gl=context,pen={x:0,y:0},program=gl.createProgram();
    for(const [index,code] of [positions,points].entries()){
      const shader=gl.createShader(index?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER)!;
      gl.shaderSource(shader,code);gl.compileShader(shader);
      gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(program);gl.useProgram(program);
    const location=(name:string)=>gl.getUniformLocation(program,name);
    const time=location("t"),amountAt=location("k"),cursor=location("pen");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
    gl.clearColor(0.102,0.063,0.110,1);
    function paint(t:number,q:number){
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time,t);gl.uniform1f(amountAt,q);
      gl.uniform2f(cursor,pen.x,pen.y);
      gl.drawArrays(gl.POINTS,0,4400);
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
      const scale=Math.min(devicePixelRatio,1.65,1230/Math.max(w,h));
      node.width=w*scale;node.height=h*scale;
      gl.viewport(0,0,node.width,node.height);
      const short=Math.min(w,h);
      gl.uniform2f(location('aspect'),w/short,h/short);
      gl.uniform1f(location('scale'),short*scale/720);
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
  <aside><h1>Glow drift</h1><p>Firefly swarms</p></aside><article class="stage"><canvas {@attach render} aria-label="fireflies collecting around a dark grove"></canvas></article><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Breeze</button>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#171e19}
  h1 {margin:0;font:400 min(15.833vw,13dvh)/1 'Instrument Serif',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#f69e48 5%,#f9ddad 14%,#c43b1c 25%,#151019 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:0}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-weight:600;border-left:2px solid;padding-left:1em}
  .stage {border-radius:0}
  main {grid-template-rows:auto 1fr auto} aside {display:grid;justify-items:start;align-content:start;gap:1.5dvh} main>:last-child {justify-self:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(8.27vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(6.67vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto;padding-bottom:3dvh} aside {align-self:center} .stage {grid-area:1/2/3/3} main>:last-child {justify-self:start}}
</style>
