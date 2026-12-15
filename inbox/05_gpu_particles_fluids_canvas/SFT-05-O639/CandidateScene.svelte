<script lang="ts">
  import '@fontsource-variable/space-grotesk';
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
      float h=fract(w+.42*t);
      vec2 p=vec2(h*(u-.5)*(.64+.44*k),-.38+3.1*h*(1.-h)*(.29+.71*v));
      gl_Position=vec4(2.*(p+.14*pen*(w-.5))/aspect,0.,1.);
      gl_PointSize=max(1.,scale*(2.+6.*w));
      vec3 ink=vec3(0.173,0.329,0.553),body=vec3(0.341,0.898,0.867),rim=vec3(0.965,0.482,0.161),light=vec3(0.969,1.000,0.925);
      tint=mix(ink,body,v);
    }`;
  const points=`#version 300 es
    precision highp float;
    in vec3 tint;
    out vec4 pixel;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float alpha=.67*exp(-3.*dot(q,q));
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
    gl.clearColor(0.043,0.094,0.145,1);
    function paint(t:number,q:number){
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time,t);gl.uniform1f(amountAt,q);
      gl.uniform2f(cursor,pen.x,pen.y);
      gl.drawArrays(gl.POINTS,0,8700);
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
  <p>Geyser spray</p><article class="stage"><canvas {@attach render} aria-label="jets of spray launching in ballistic arcs"></canvas></article><footer><h1>FOUNTAIN</h1><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Pressure</button></footer>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#162733}
  h1 {margin:0;font:700 min(12.338vw,13dvh)/1 'Space Grotesk Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#ff5315 5%,#fff1cd 14%,#226cca 25%,#0d1c26 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:0}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-weight:600;border-left:2px solid;padding-left:1em}
  .stage {border-radius:4px}
  main {grid-template-rows:auto 1fr auto} footer {display:grid;justify-items:start;align-content:start;gap:1.5dvh} p {justify-self:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(12.34vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(10.71vw,16dvh)} main {padding-inline:7vw} footer {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}}
</style>
