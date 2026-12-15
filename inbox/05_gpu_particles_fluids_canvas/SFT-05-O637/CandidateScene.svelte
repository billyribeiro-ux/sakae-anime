<script lang="ts">
  import '@fontsource-variable/newsreader';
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
      float b=(.38+.62*k)*smoothstep(.35,1.,cos(a))*w*w;float r=.32*pow(v,.29);
      vec2 p=vec2(r*cos(a)+b*(.69+.33*sin(t)),r*sin(a)+b*sin(t+3.*w));
      gl_Position=vec4(2.*(p+.14*pen*(w-.5))/aspect,0.,1.);
      gl_PointSize=max(1.,scale*(1.8+7.*w));
      vec3 ink=vec3(0.098,0.133,0.129),body=vec3(0.533,0.431,0.314),rim=vec3(0.780,0.216,0.118),light=vec3(0.851,0.745,0.588);
      tint=mix(ink,rim,w);
    }`;
  const points=`#version 300 es
    precision highp float;
    in vec3 tint;
    out vec4 pixel;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float alpha=.86*step(.47,1.-abs(q.x+q.y));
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
    gl.clearColor(0.929,0.890,0.812,1);
    function paint(t:number,q:number){
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time,t);gl.uniform1f(amountAt,q);
      gl.uniform2f(cursor,pen.x,pen.y);
      gl.drawArrays(gl.POINTS,0,7100);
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
  <figure class="stage"><canvas {@attach render} aria-label="a globe of dandelion seeds breaking into the wind"></canvas></figure><aside><h1>Seed head</h1><p>Autumn seed</p></aside><div class="dial"><label>Disperse<input type="range" min="0" max="100" value="0" oninput={e => change(e.currentTarget.valueAsNumber/100)} /></label></div>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#1b1b19;--paper:#e9e3d6}
  h1 {margin:0;font:530 min(17.593vw,13dvh)/1 'Newsreader Variable',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#d9411a 5%,#d4ab46 14%,#49574f 25%,#e9e3d6 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  .stage {position:absolute;inset:0;z-index:-1}
  .stage::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#f5f2e9fc,transparent 35% 65%,#f5f2e9fa)}
  p {font-weight:600;border-left:2px solid;padding-left:1em}
  main {align-content:space-between} aside {display:grid;justify-items:start;align-content:start;gap:1.5dvh} .dial {justify-self:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(17.59vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(15.00vw,16dvh)} aside {justify-self:end;justify-items:end} .dial {justify-self:start}}
</style>
