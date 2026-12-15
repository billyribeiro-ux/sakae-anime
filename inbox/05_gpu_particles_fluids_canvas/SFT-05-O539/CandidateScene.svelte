<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type {Attachment} from 'svelte/attachments';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.043,0.094,0.145),ink=vec3(0.173,0.329,0.553),body=vec3(0.341,0.898,0.867),rim=vec3(0.965,0.482,0.161),light=vec3(0.969,1.000,0.925);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    
    float relief(vec2 p){float a=atan(p.y,p.x);return .071*abs(sin(length(p)*(27.+33.*k)+a-t));}
    void main(){
      vec2 st=gl_FragCoord.xy/size;
      vec2 p=(st-.5)*size/min(size.x,size.y)-.06*pen;
      float h=relief(p);
      vec2 v=vec2(.001,0.);
      vec3 n=normalize(vec3(h-relief(p+v),h-relief(p+v.yx),.002));
      vec3 key=normalize(vec3(.65*cos(t*.51),.73,1.));
      float shade=.5+.5*dot(n,key);
      float shine=pow(max(dot(n,key),0.),22.);
      vec3 metal=mix(bg,ink,smoothstep(.3,.87,shade));
      metal=mix(metal,body,shine);
      vec3 color=mix(metal,light,shine)+rim*step(.065,h);color=mix(bg,color,1.-smoothstep(.42,.43,length(p)));
      pixel=vec4(color,1.);
    }`;
  let on=$state(false);
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    const context=node.getContext('webgl2',{antialias:false});
    if(!context){node.style.opacity='0';return}
    const gl=context,pen={x:0,y:0};
    const prog=gl.createProgram();
    const vertex=`#version 300 es
      void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(q*2.-1.,0.,1.);}`;
    for(const [i,code] of [vertex,field].entries()){
      const shader=gl.createShader(i?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER)!;
      gl.shaderSource(shader,code);gl.compileShader(shader);
      gl.attachShader(prog,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){
      gl.deleteProgram(prog);node.style.opacity='0';gl.getExtension('WEBGL_lose_context')?.loseContext();return
    }
    gl.useProgram(prog);
    const find=(name:string)=>gl.getUniformLocation(prog,name);
    const clock=find('t'),dial=find('k'),point=find('pen');
    function paint(t:number,k:number){
      gl.uniform1f(clock,t);gl.uniform1f(dial,k);gl.uniform2f(point,pen.x,pen.y);
      gl.drawArrays(gl.TRIANGLES,0,3);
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
      const scale=Math.min(devicePixelRatio,1.65,1010/Math.max(w,h));
      node.width=w*scale;node.height=h*scale;gl.viewport(0,0,node.width,node.height);gl.uniform2f(find("size"),node.width,node.height);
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
      gl.deleteProgram(prog);gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  };
</script>

<main>
  <h1>PORTHOLE</h1><footer><p>Machined rings</p><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Thread</button></footer><article class="stage"><canvas {@attach render} aria-label="a stack of concentric rings in aluminum and blue steel"></canvas></article>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#161516}
  h1 {margin:0;font:700 min(12.338vw,13dvh)/1 'Space Grotesk Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#ff5315 5%,#fff1cd 14%,#226cca 25%,#0d1c26 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:0}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  main {grid-template-rows:auto auto 1fr} footer {display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;border-top:1px solid;padding-top:1dvh}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(12.34vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(10.71vw,16dvh)} main {grid-template-columns:1fr auto;grid-template-rows:auto 1fr} footer {align-self:end;display:grid} .stage {grid-column:1/-1}}
</style>
