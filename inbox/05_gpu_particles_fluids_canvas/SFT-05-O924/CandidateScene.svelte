<script lang="ts">
  import '@fontsource-variable/syne';
  import type {Attachment} from 'svelte/attachments';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.106,0.086,0.129),ink=vec3(0.188,0.129,0.420),body=vec3(0.392,0.216,0.929),rim=vec3(0.843,1.000,0.208),light=vec3(0.965,0.875,0.890);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    float crystal(vec3 p){p.xz=spin(t*.71)*p.xz;p.xy=spin(.46)*p.xy;vec3 d=abs(p)-.61;return length(max(d,0.))+min(max(max(d.x,d.y),d.z),0.)-.154;}
    vec3 room(vec3 v){float f=step(.0,sin(v.x*13.)*sin(v.y*13.));return mix(body,ink,f)+rim*.91*step(.92,sin(v.z*9.));}
    void main(){
      vec2 st=gl_FragCoord.xy/size;
      vec2 p=(st-.5)*size/min(size.x,size.y)-.06*pen;
      vec3 origin=vec3(.0,.0,3.7),ray=normalize(vec3(p,-1.31));
      vec3 color=bg;
      float travel=1.62;
      for(int j=0;j<57;j++){
        vec3 pos=origin+ray*travel;
        float d=crystal(pos);
        if(d<.0018){
          vec2 e=vec2(.002,0.);
          vec3 n=normalize(vec3(crystal(pos+e.xyy),crystal(pos+e.yxy),crystal(pos+e.yyx))-d);
          vec3 v=reflect(ray,n);
          float eta=.76-.24*k;
          vec3 bent=vec3(room(refract(ray,n,eta+.071)).r,room(refract(ray,n,eta)).g,room(refract(ray,n,eta-.077)).b);
          float edge=pow(1.-abs(dot(ray,n)),2.);
          color=mix(bent,room(v),.22+.71*edge)+light*(.32*edge+.67*pow(abs(v.y),13.));
          color+=rim*.34*pow(max(0.,v.x),6.);
          break;
        }
        travel+=d*.83;
        if(travel>5.7)break;
      }
      pixel=vec4(color,1.);
    }`;
  let on=$state(false);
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
      const scale=Math.min(devicePixelRatio,1.65,947/Math.max(w,h));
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
  <figure class="art"><canvas {@attach show} aria-label="a thick violet glass cube carrying lime-colored reflections"></canvas></figure><aside><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Break light</button><p>Coloured block</p></aside><h1>ZOOM CUBE</h1>
</main>

<style>
  main {--sheet:#18111f;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);align-content:space-between;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#dfff47 3%,#6440d3 21%,#ef4614 29%,#271845 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#fbe9f7;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:740 min(10.61vw,13dvh)/.99 "Syne Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:2em}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  .art {position:absolute;inset:0;z-index:-1} .art::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#18111ffb,transparent 36% 64%,#18111ffa)}
  aside {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-bottom:1px solid}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(10.61vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(8.84vw,16dvh)} h1 {text-align:right}}
</style>
