<script lang="ts">
  import '@fontsource-variable/syne';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Program,Triangle,Mesh,Vec2} from 'ogl';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.063,0.043,0.200),ink=vec3(0.286,0.141,0.459),body=vec3(0.741,0.059,0.863),rim=vec3(1.000,0.753,0.071),light=vec3(0.227,0.855,1.000);
    float hash(vec2 p){
      vec3 f=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      f+=dot(f,f.zxy+33.33);return fract((f.x+f.y)*f.z);
    }
    float noise2(vec2 p){
      vec2 z=floor(p),q=fract(p);
      q=q*q*(3.-2.*q);
      return mix(mix(hash(z),hash(z+vec2(1,0)),q.x),mix(hash(z+vec2(0,1)),hash(z+1.),q.x),q.y);
    }
    void main(){
      vec2 st=gl_FragCoord.xy/size;
      vec2 p=(st-.5)*size/min(size.x,size.y)-.06*pen;
      
      float v=p.y+.07;
      float n=noise2(vec2(7.*p.x,152.*v+2.*t));
      vec2 q=vec2(p.x,abs(v));
      if(v<0.)q.x+=(n-.5)*(.14+.28*k)*sqrt(abs(v));
      vec3 color=mix(bg,ink,exp(-10.*abs(v)));
      for(int j=-6;j<=6;j++){
        float f=float(j);
        float x=.09*f,h=.14+.086*sin(f*7.+t);
        float d=length((q-vec2(x,h))*vec2(1.,v>0.?1.:.24));
        color+=(j%3==0?light:(j%3==1?rim:body))*.0035/(.002+d*d*14.)*(v<0.?n*n:1.);
      }
      if(v<0.)color*=.58+n*.63;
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
      const scale=Math.min(devicePixelRatio,1.65,1160/Math.max(w,h));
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
  <header><p>Festival wakes</p><h1>NIGHTPOOL</h1></header><figure class="art"><canvas {@attach show} aria-label="firework reflections stretched into bright horizontal ripples across the harbor"></canvas></figure><div class="rail"><label><span>Ripple</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></div>
</main>

<style>
  main {--sheet:#18111f;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#dfff47 3%,#6440d3 21%,#ef4614 29%,#271845 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#fbe9f7;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:740 min(10.61vw,13dvh)/.99 "Syne Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .rail {justify-self:end} .art {clip-path:polygon(0 9%,100% 0,100% 91%,0 100%)}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(10.61vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(8.84vw,16dvh)} header {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap} .rail {justify-self:start}}
</style>
