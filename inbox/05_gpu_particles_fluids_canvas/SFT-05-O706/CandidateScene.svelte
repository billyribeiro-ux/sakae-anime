<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Program,Triangle,Mesh,Vec2} from 'ogl';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.933,0.863,0.776),ink=vec3(0.761,0.322,0.224),body=vec3(0.075,0.286,0.243),rim=vec3(0.941,0.659,0.220),light=vec3(1.000,1.000,1.000);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}float hash(vec2 p){
      vec3 f=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      f+=dot(f,f.zxy+33.33);return fract((f.x+f.y)*f.z);
    }
    float noise2(vec2 p){
      vec2 z=floor(p),q=fract(p);
      q=q*q*(3.-2.*q);
      return mix(mix(hash(z),hash(z+vec2(1,0)),q.x),mix(hash(z+vec2(0,1)),hash(z+1.),q.x),q.y);
    }
    float press(float field,vec2 p,float angle){
      vec2 grid=fract(spin(angle)*p*103.)-.5;
      float coverage=.78*(1.-smoothstep(-.019,.019,field));
      return 1.-smoothstep(coverage-.09,coverage+.04,length(grid));
    }
    void main(){
      vec2 st=gl_FragCoord.xy/size;
      vec2 p=(st-.5)*size/min(size.x,size.y)-.06*pen;
      float grain=hash(gl_FragCoord.xy);
      vec2 q=p+.002*(grain-.5);
      float a=atan(q.y,q.x),r=length(q);
      float phase=t*.61;
      float first=length(vec2(fract(p.x*3.)-.5,max(0.,p.y*2.-.22-.12*sin(phase))))-.39;
      q+=.037*vec2(sin(phase),cos(phase))+.16*k*vec2(.77,-.45);
      float second=length(vec2(fract(3.*q.x)-.5,max(0.,q.y*2.-.21)))-.23;
      float third=abs(q.y+.29)-.019;
      vec3 color=mix(bg,ink,press(first,p,.37));
      color=mix(color,color*body,.93*press(second,p+.015,-.77));
      color=mix(color,rim,.91*press(third,p,.22));
      color+=.13*(grain-.5);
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
      const scale=Math.min(devicePixelRatio,1.65,1330/Math.max(w,h));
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
  <section class="stage"><canvas {@attach render} aria-label="a grid of brick arches opening into a deep green recess"></canvas></section><aside><h1>Archway</h1><p>Building arts</p></aside><div class="dial"><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Alignment</button></div>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#332325}
  h1 {margin:0;font:700 min(17.512vw,13dvh)/1 'Plus Jakarta Sans Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#dbb473 5%,#b35530 14%,#578179 25%,#332325 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:0}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  .stage {position:absolute;inset:0;z-index:-1}
  .stage::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#161516fc,transparent 35% 65%,#161516fa)}
  p {border-block:1px solid;padding:.5em 0}
  h1 {font-stretch:condensed;letter-spacing:-.063em}
  main {align-content:space-between} aside {display:grid;justify-items:start;align-content:start;gap:1.5dvh} .dial {justify-self:end}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(17.51vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(15.00vw,16dvh)} aside {justify-self:end;justify-items:end} .dial {justify-self:start}}
</style>
