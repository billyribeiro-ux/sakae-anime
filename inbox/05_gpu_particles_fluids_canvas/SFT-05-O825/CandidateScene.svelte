<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Program,Triangle,Mesh,Vec2} from 'ogl';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.051,0.075,0.157),ink=vec3(0.145,0.231,0.522),body=vec3(0.310,0.769,0.851),rim=vec3(0.627,0.510,0.906),light=vec3(0.937,0.961,1.000);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    float box3(vec3 p,vec3 b){
      vec3 d=abs(p)-b;
      return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.);
    }
    float ring(vec3 p,float r,float w){return length(vec2(length(p.xy)-r,p.z))-w;}
    float form(vec3 p){p.yz=spin(.89)*p.yz;float r=length(p.xy);float a=atan(p.y,p.x)+.68*t;return min(length(p)-.31,max(max(r-1.09,abs(p.z)-.085),min(r-.41,(.29+.42*k-abs(cos(a*11.)))*.096)));}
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
          color=studio+rim*.56*abs(sin(r.y*8.+t));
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
  <header><p>Rotor plate</p><h1>Wave disc</h1><label><span>Vent size <output>{dial}%</output></span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /></label></header><figure class="stage"><canvas {@attach render} aria-label="an iridescent rotating disc with radial slits"></canvas></figure>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#161516}
  h1 {margin:0;font:700 min(13.620vw,13dvh)/1 'Bricolage Grotesque Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#c2d8ff 5%,#7489e8 14%,#ff7257 25%,#0b1525 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {font-family:ui-monospace,monospace;font-weight:600} p::before {content:"";display:inline-block;margin-right:.8em;width:.7em;height:.7em;background:currentColor}
  .stage {clip-path:polygon(0 0,94% 0,100% 9%,100% 100%,6% 100%,0 91%)}
  main {grid-template-rows:auto 1fr} header {display:grid;justify-items:start;align-content:start;gap:1.5dvh}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(13.62vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(11.83vw,16dvh)} main {padding-inline:8vw} header {display:grid;grid-template-columns:1fr auto;align-items:center} h1 {grid-area:2/1/3/3} header>:last-child {grid-area:1/2/2/3}}
  output {font-variant-numeric:tabular-nums;display:inline-block;text-align:right;width:4ch} label {font-family:ui-monospace,monospace;font-size:13px}
</style>
