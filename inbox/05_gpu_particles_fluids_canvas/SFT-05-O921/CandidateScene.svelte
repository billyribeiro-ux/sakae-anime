<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Program,Triangle,Mesh,Vec2} from 'ogl';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.110,0.075,0.161),ink=vec3(0.290,0.071,0.396),body=vec3(0.769,0.424,0.871),rim=vec3(1.000,0.792,0.306),light=vec3(1.000,0.961,0.765);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    float crystal(vec3 p){p.xz=spin(.54*t)*p.xz;p.xy=spin(.45)*p.xy;float a=atan(p.z,p.x);float f=length(p.xz)*cos(mod(a,1.0472)-.5236);return max(p.y-.51,max(f+.57*p.y-1.13,f-.77*p.y-1.08))*.74;}
    vec3 room(vec3 v){float lamp=pow(max(.0,sin(15.*v.x+4.*v.y)),7.);return mix(ink,body,v.y*.5+.5)+rim*lamp;}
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
  <header><p>Crown jewel</p><h1>Six lights</h1></header><section class="art"><canvas {@attach show} aria-label="a faceted amethyst cut in the shape of a star"></canvas></section><footer><button aria-pressed={on} onclick={() => {on=!on;change(+on)}}>Fire</button></footer>
</main>

<style>
  main {--sheet:#211428;--ink:#fff5df;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#f9c34e 3%,#ec9950 21%,#b82e33 29%,#241729 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#fce9bc;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:400 min(14.12vw,13dvh)/.99 "Instrument Serif",serif;letter-spacing:-.052em;white-space:nowrap}
  button {color:inherit;background:var(--sheet);cursor:pointer;min-height:48px;min-width:54px;padding:0 1.25rem;font:650 14px system-ui;border:1px solid;border-radius:5px}
  button[aria-pressed=true] {background:var(--ink);color:var(--sheet)}
  button::after {content:"";display:inline-block;width:.54em;height:.54em;margin-left:.9em;border:1px solid;transform:rotate(45deg)}
  button[aria-pressed=true]::after {background:currentColor}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .art {border-radius:50vw 50vw 1vw 1vw}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(7.96vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(5.69vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:1fr auto} .art {grid-area:1/2/3/3} header {align-self:center}}
</style>
