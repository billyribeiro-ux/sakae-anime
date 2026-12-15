<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.102,0.063,0.110),ink=vec3(0.345,0.192,0.275),body=vec3(0.937,0.380,0.212),rim=vec3(1.000,0.855,0.518),light=vec3(0.973,0.937,0.863);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    
    float relief(vec2 p){p=spin(.42)*p;float x=p.x+.17*sin(p.y*5.+t);return .11*sin(x*(15.+21.*k)+3.*sin(x*4.))+.024*sin(52.*x);}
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
      vec3 color=metal+body*shade*shade*.49+rim*shine*.37; color*=.92+.08*sin(1320.*p.x);
      pixel=vec4(color,1.);
    }`;
  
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
  <aside><h1>Velveteen</h1><label>Fold<input type="range" min="0" max="100" value="0" oninput={e => change(e.currentTarget.valueAsNumber/100)} /></label></aside><article class="stage"><canvas {@attach render} aria-label="a ruby fabric billowing into a valley of pleats"></canvas></article><p>Stage textile</p>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#161516}
  h1 {margin:0;font:400 min(17.593vw,13dvh)/1 'Instrument Serif',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#f69e48 5%,#f9ddad 14%,#c43b1c 25%,#151019 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  main {grid-template-rows:auto 1fr auto} aside {display:grid;gap:2dvh;justify-items:start} p {justify-self:end} .stage {clip-path:polygon(0 0,100% 0,100% 79%,79% 100%,0 100%)}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(9.19vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(7.41vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .stage {grid-area:1/2/3/3} aside {align-self:end}}
</style>
