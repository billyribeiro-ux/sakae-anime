<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Program,Triangle,Mesh,Vec2} from 'ogl';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.102,0.063,0.110),ink=vec3(0.937,0.380,0.212),body=vec3(0.345,0.192,0.275),rim=vec3(1.000,0.855,0.518),light=vec3(0.973,0.937,0.863);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    float box3(vec3 p,vec3 b){
      vec3 d=abs(p)-b;
      return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.);
    }
    float ring(vec3 p,float r,float w){return length(vec2(length(p.xy)-r,p.z))-w;}
    float form(vec3 p){p.xz=spin(.58*t)*p.xz;p.yz=spin(.56)*p.yz;return mix((dot(abs(p),vec3(1.))-1.35)*.577,length(p)-1.,.12+.81*k);}
    void main(){
      vec2 st=gl_FragCoord.xy/size;
      vec2 p=(st-.5)*size/min(size.x,size.y)-.06*pen;
      vec3 origin=vec3(0.,0.,3.8),ray=normalize(vec3(p,-1.48));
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
          color=studio+rim*.43*abs(sin(4.*r.z));
          break;
        }
        d+=gap*.78;
        if(d>6.)break;
      }
      pixel=vec4(color,1.);
    }`;
  let on=$state(false);
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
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
      const scale=Math.min(devicePixelRatio,1.65,885/Math.max(w,h));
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
  <figure class="stage"><canvas {@attach render} aria-label="a garnet suspended in hot glass"></canvas></figure><h1>Ore heart</h1><footer><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Round stone</button><p>Uncut garnet</p></footer>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#091c24}
  h1 {margin:0;font:400 min(17.593vw,13dvh)/1 'Instrument Serif',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#f9ddad 5%,#442341 14%,#c43b1c 25%,#091c24 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:32px}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  .stage {position:absolute;inset:0;z-index:-1}
  .stage::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#161516e8,transparent 27% 68%,#161516ef)}
  main {align-content:space-between} footer {display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap} h1 {text-align:right}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(17.59vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(15.00vw,16dvh)} footer {flex-direction:row-reverse}}
</style>
