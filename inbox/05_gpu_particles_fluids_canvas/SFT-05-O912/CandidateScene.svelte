<script lang="ts">
  import '@fontsource-variable/archivo';
  import type {Attachment} from 'svelte/attachments';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.953,0.906,0.749),ink=vec3(0.067,0.267,0.733),body=vec3(0.898,0.196,0.090),rim=vec3(0.988,0.675,0.082),light=vec3(1.000,1.000,0.937);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}float hash(vec2 p){
      vec3 f=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      f+=dot(f,f.zxy+33.33);return fract((f.x+f.y)*f.z);
    }
    float noise2(vec2 p){
      vec2 z=floor(p),q=fract(p);
      q=q*q*(3.-2.*q);
      return mix(mix(hash(z),hash(z+vec2(1,0)),q.x),mix(hash(z+vec2(0,1)),hash(z+1.),q.x),q.y);
    }
    float heightAt(vec2 p){p=spin(.57*t)*p;
      float d=max(p.y,-.5*p.y+.866*abs(p.x));
      return max(0.,.225-d);}
    vec3 behind(vec2 p){vec2 q=fract(4.*p)-.5;
      vec3 c=mod(floor(p.x*4.)+floor(p.y*4.),2.)<1.?ink:body;
      return mix(bg,c,1.-smoothstep(.31,.32,length(q)));}
    void main(){
      vec2 st=gl_FragCoord.xy/size;
      vec2 p=(st-.5)*size/min(size.x,size.y)-.06*pen;
      float h=heightAt(p);
      vec3 color=behind(p);
      if(h>.001){
        vec2 e=vec2(.001,0.);
        vec3 normal=normalize(vec3(heightAt(p-e)-heightAt(p+e),heightAt(p-e.yx)-heightAt(p+e.yx),.004));
        vec3 ray=refract(vec3(0.,0.,-1.),normal,.68);
        vec2 bent=ray.xy*(.31+.96*k);
        vec3 surface=vec3(behind(p+bent*.93).r,behind(p+bent).g,behind(p+bent*1.09).b);
        float f=pow(1.-normal.z,2.);
        vec3 r=reflect(vec3(0.,0.,-1.),normal);
        float sparkle=pow(max(.0,dot(r,normalize(vec3(-.58,.61,.52)))),15.);
        color=mix(surface,light,.28+.31*abs(r.x))+light*sparkle;
      }
      pixel=vec4(color,1.);
    }`;
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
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
      const scale=Math.min(devicePixelRatio,1.65,1180/Math.max(w,h));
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
  <aside><h1>PUNCH CARD</h1><label><span>Power</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></aside><figure class="art"><canvas {@attach show} aria-label="a triangular magnifier sliding over a tiled game board"></canvas></figure><p>Optical game</p>
</main>

<style>
  main {--sheet:#fff6d4;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f4b525 3%,#164cd9 21%,#df2c17 29%,#f4db91 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#df2c17;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:740 min(10.14vw,13dvh)/.99 "Archivo Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  aside {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} p {justify-self:end} .art {border-radius:30% 0}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(5.72vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(4.08vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} aside {align-self:end} p {justify-self:start}}
</style>
