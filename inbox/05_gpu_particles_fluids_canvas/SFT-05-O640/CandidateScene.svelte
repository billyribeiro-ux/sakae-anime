<script lang="ts">
  import '@fontsource-variable/unbounded';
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
      float y=fract(v+.147*t);float x=(floor(13.*u)/12.-.5)*.77;
      vec2 p=vec2(x+.12*sin(y*7.+t+x*9.)+(.11+.23*k)*y*(w-.5),y*.91-.44+.04*sin(x*22.));
      gl_Position=vec4(2.*(p+.14*pen*(w-.5))/aspect,0.,1.);
      gl_PointSize=max(1.,scale*(2.+6.*pow(w,6.)));
      vec3 ink=vec3(0.408,0.212,0.820),body=vec3(0.988,0.278,0.518),rim=vec3(0.353,1.000,0.992),light=vec3(1.000,0.855,0.435);
      tint=mix(body,rim,y);
    }`;
  const points=`#version 300 es
    precision highp float;
    in vec3 tint;
    out vec4 pixel;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float alpha=.45*exp(-5.*dot(q,q));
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
    gl.clearColor(0.094,0.043,0.165,1);
    function paint(t:number,q:number){
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time,t);gl.uniform1f(amountAt,q);
      gl.uniform2f(cursor,pen.x,pen.y);
      gl.drawArrays(gl.POINTS,0,15600);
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
  <div class="stage"><canvas {@attach render} aria-label="a violet coral releasing glittering clouds"></canvas></div><h1>NIGHT REEF</h1><aside><p>Coral spawn</p><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Current</button></aside>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#1c1039}
  h1 {margin:0;font:700 min(8.352vw,13dvh)/1 'Unbounded Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#e53172 5%,#58e0d3 14%,#7149df 25%,#1c1039 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:32px}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  .stage {position:absolute;inset:0;z-index:-1}
  .stage::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#161516fc,transparent 35% 65%,#161516fa)}
  p {font-weight:600;border-left:2px solid;padding-left:1em}
  h1 {font-style:italic}
  main {align-content:space-between} h1 {text-align:center} aside {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(8.35vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(7.25vw,16dvh)} h1 {text-align:left} aside {flex-direction:row-reverse}}
</style>
