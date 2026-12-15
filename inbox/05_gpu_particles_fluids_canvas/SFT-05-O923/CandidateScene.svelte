<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Program,Triangle,Mesh,Vec2} from 'ogl';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.937,0.863,0.733),ink=vec3(0.549,0.204,0.047),body=vec3(0.914,0.514,0.075),rim=vec3(0.102,0.502,0.404),light=vec3(1.000,0.973,0.796);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    float crystal(vec3 p){p.xz=spin(.67*t)*p.xz;p.xy=spin(.22*sin(t))*p.xy;float a=length(p+vec3(0.,.27,0.))-.81,b=length(p-vec3(.04,.51,0.))-.449;float f=clamp(.5+.5*(b-a)/.46,0.,1.);return mix(b,a,f)-.46*f*(1.-f)+.037*cos(4.*atan(p.z,p.x));}
    vec3 room(vec3 v){return mix(ink,body,.5+.5*cos(v.z*6.+t))+light*.49*pow(max(.0,sin(v.x*11.-t)),7.);}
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
  let dial=$state(0);
  let change:(amount:number)=>void=()=>{};
  const show:Attachment<HTMLCanvasElement>=node=>{
    if(!node.getContext('webgl2')){node.style.opacity='0';return}
    const view=new Renderer({canvas:node,depth:false,webgl:2});
    node.style.width=node.style.height='100%';
    const gl=view.gl,pen=new Vec2(),frameSize=new Vec2();
    const input={size:{value:frameSize},pen:{value:pen},t:{value:0},k:{value:0}};
    const program=new Program(gl,{depthTest:false,fragment:field,uniforms:input,
      vertex:`#version 300 es
        in vec2 position;
        void main(){gl_Position=vec4(position,0.,1.);}`});
    const plane=new Triangle(gl),sheet=new Mesh(gl,{program,geometry:plane});
    function paint(time:number,value:number){
      input.t.value=time;input.k.value=value;
      view.render({scene:sheet});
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
      view.dpr=scale;view.setSize(w,h);node.style.width=node.style.height='100%';frameSize.set(node.width,node.height);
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
      program.remove();plane.remove();gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  };
</script>

<main>
  <article class="art"><canvas {@attach show} aria-label="a warm crystal pear with internal amber reflections"></canvas></article><aside><h1>Glass fruit</h1><p>Pear study</p><label><span>Density</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></aside>
</main>

<style>
  main {--sheet:#fbf6e5;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f8b751 3%,#00716f 21%,#b04139 29%,#f1decb 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#b04139;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:400 min(12.83vw,13dvh)/.99 "Cormorant Garamond",serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  aside {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .art {border-radius:50%}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(7.24vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(5.17vw,16dvh)} main {grid-template-columns:3fr 2fr;grid-template-rows:1fr} aside {align-self:center}}
</style>
