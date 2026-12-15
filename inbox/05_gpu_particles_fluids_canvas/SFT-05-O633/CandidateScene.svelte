<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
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
      float x=(fract(u+.12*t)-.5)*aspect.x;
      vec2 p=vec2(x,.24*sin(6.*x+t)+.4*(v-.5)*(.61+.46*cos(7.*x+t))+k*.17*cos(11.*x));
      gl_Position=vec4(2.*(p+.14*pen*(w-.5))/aspect,0.,1.);
      gl_PointSize=max(1.,scale*(4.+16.*w));
      vec3 ink=vec3(0.529,0.282,0.208),body=vec3(0.773,0.561,0.325),rim=vec3(0.137,0.208,0.149),light=vec3(1.000,0.969,0.894);
      tint=mix(rim,body,v);
    }`;
  const points=`#version 300 es
    precision highp float;
    in vec3 tint;
    out vec4 pixel;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float alpha=1.-smoothstep(.63,.93,length(q*vec2(1.,3.)));
      pixel=vec4(tint,alpha);
    }`;
  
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
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0.929,0.894,0.820,1);
    function paint(t:number,q:number){
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time,t);gl.uniform1f(amountAt,q);
      gl.uniform2f(cursor,pen.x,pen.y);
      gl.drawArrays(gl.POINTS,0,6100);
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
  <figure class="stage"><canvas {@attach render} aria-label="a school of silvery fish moving through amber sand"></canvas></figure><footer><label>School turn<input type="range" min="0" max="100" value="0" oninput={e => change(e.currentTarget.valueAsNumber/100)} /></label><p>Estuary</p></footer><h1>Mica bank</h1>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#1b1b19;--paper:#eee2ca}
  h1 {margin:0;font:400 min(17.593vw,13dvh)/1 'Cormorant Garamond',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#c45b34 5%,#f1cba2 14%,#63858d 25%,#ebe4d7 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-weight:600;border-left:2px solid;padding-left:1em}
  .stage {border-radius:35% 35% 0 0}
  main {grid-template-rows:1fr auto auto} footer {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(9.19vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(7.41vw,16dvh)} main {grid-template-columns:3fr 2fr;grid-template-rows:1fr auto} .stage {grid-area:1/1/3/2} footer {display:grid;justify-items:start;align-content:start;gap:1.5dvh}}
</style>
