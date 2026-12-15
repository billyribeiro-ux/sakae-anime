<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Program,Triangle,Mesh,Vec2} from 'ogl';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.047,0.125,0.114),ink=vec3(0.173,0.522,0.435),body=vec3(0.596,0.784,0.290),rim=vec3(0.996,0.502,0.329),light=vec3(0.976,0.847,0.510);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    
    float relief(vec2 p){vec2 q=p*vec2(7.,11.);q.y+=.53*cos(p.x*6.+t);q.x+=.5*mod(floor(q.y),2.);vec2 d=fract(q)-vec2(.5,1.);return (.053+.12*k)*(1.-smoothstep(.59,.92,length(d)));}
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
      vec3 color=mix(metal,body,.66*pow(shade,5.))+.47*light*shine;color*=.64+.34*smoothstep(.0,.036,h);
      pixel=vec4(color,1.);
    }`;
  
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
      const scale=Math.min(devicePixelRatio,1.65,1010/Math.max(w,h));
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
  <section class="stage"><canvas {@attach render} aria-label="a shield of scalloped green scales"></canvas></section><h1>Scalework</h1><footer><label>Lift<input type="range" min="0" max="100" value="0" oninput={e => change(e.currentTarget.valueAsNumber/100)} /></label><p>Chitin shell</p></footer>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#102929}
  h1 {margin:0;font:530 min(17.593vw,13dvh)/1 'Fraunces Variable',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#f4c450 5%,#e27256 14%,#79a871 25%,#102929 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  .stage {position:absolute;inset:0;z-index:-1}
  .stage::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#161516e8,transparent 27% 68%,#161516ef)}
  main {align-content:space-between} footer {display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap} h1 {text-align:right}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(17.59vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(15.00vw,16dvh)} footer {flex-direction:row-reverse}}
</style>
