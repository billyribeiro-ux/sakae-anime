<script lang="ts">
  import '@fontsource-variable/archivo';
  import type {Attachment} from 'svelte/attachments';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.961,0.929,0.851),ink=vec3(0.949,0.224,0.122),body=vec3(0.129,0.290,0.792),rim=vec3(0.098,0.106,0.133),light=vec3(0.961,0.808,0.122);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    float box3(vec3 p,vec3 b){
      vec3 d=abs(p)-b;
      return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.);
    }
    float ring(vec3 p,float r,float w){return length(vec2(length(p.xy)-r,p.z))-w;}
    float form(vec3 p){p.yz=spin(.56)*p.yz;p.xz=spin(t*.5)*p.xz;vec3 q=mod(p+.25,.5)-.25;return max(box3(p,vec3(.77)),.151+.064*k-min(max(abs(q.x),abs(q.y)),max(abs(q.y),abs(q.z))));}
    void main(){
      vec2 st=gl_FragCoord.xy/size;
      vec2 p=(st-.5)*size/min(size.x,size.y)-.06*pen;
      vec3 origin=vec3(0.,0.,3.8),ray=normalize(vec3(p,-1.21));
      vec3 color=mix(bg,ink,.29*st.y);
      float d=1.5;
      for(int i=0;i<50;i++){
        vec3 pos=origin+d*ray;
        float gap=form(pos);
        if(gap<.002){
          vec2 e=vec2(.003,0.);
          vec3 n=normalize(vec3(form(pos+e.xyy),form(pos+e.yxy),form(pos+e.yyx))-gap);
          float a=.5+.5*dot(n,normalize(vec3(-.5,.75,.62)));
          float f=pow(1.-abs(dot(n,ray)),2.);
          vec3 r=reflect(ray,n);
          vec3 studio=mix(ink,body,a*a)+rim*f+light*pow(max(0.,r.y),12.);
          color=mix(studio,body,.4*step(.81,length(pos)));
          break;
        }
        d+=gap*.78;
        if(d>6.)break;
      }
      pixel=vec4(color,1.);
    }`;
  let dial=$state(0);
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
      const scale=Math.min(devicePixelRatio,1.65,885/Math.max(w,h));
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
  <section class="stage"><canvas {@attach render} aria-label="a single cube of interlocked blue cubbies"></canvas></section><footer><label><span>Open cores <output>{dial}%</output></span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /></label><p>Storage array</p></footer><h1>BLUE CELL</h1>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#1b1b19;--paper:#f5f2e9}
  h1 {margin:0;font:700 min(10.967vw,13dvh)/1 'Archivo Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#f7cb08 5%,#d62b16 14%,#fafafa 25%,#dddcd7 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-family:ui-monospace,monospace;font-weight:600} p::before {content:"";display:inline-block;margin-right:.8em;width:.7em;height:.7em;background:currentColor}
  .stage {clip-path:inset(0 round 2%)}
  main {grid-template-rows:1fr auto auto} footer {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(5.73vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(4.62vw,16dvh)} main {grid-template-columns:3fr 2fr;grid-template-rows:1fr auto} .stage {grid-area:1/1/3/2} footer {display:grid;justify-items:start;align-content:start;gap:1.5dvh}}
  output {font-variant-numeric:tabular-nums;display:inline-block;text-align:right;width:4ch} label {font-family:ui-monospace,monospace;font-size:13px}
</style>
