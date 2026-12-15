<script lang="ts">
  import '@fontsource-variable/unbounded';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Program,Triangle,Mesh,Vec2} from 'ogl';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.094,0.043,0.165),ink=vec3(0.408,0.212,0.820),body=vec3(0.988,0.278,0.518),rim=vec3(0.353,1.000,0.992),light=vec3(1.000,0.855,0.435);
    mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    void main(){
      vec2 st=gl_FragCoord.xy/size;
      vec2 p=(st-.5)*size/min(size.x,size.y)-.06*pen;
      p.y+=.023*sin(7.*p.x+t);
      p.x+=(.021+.082*k)*sin(6.*p.y+t*.93);
      vec2 q=vec2(atan(p.y,p.x)*5.09296+1.2*t,log(.13+length(p))*17.+t);
      vec2 id=floor(q),v=fract(id/17.)-.5,d=fract(q)-.5;
      vec3 warp=mix(ink,body,step(.53,fract(id.x*.13))),weft=mix(rim,light,step(.53,fract(id.y*.13)));
      float top=mod(floor(id.x/3.)+floor(id.y/3.),2.);
      vec2 height=sqrt(max(vec2(0.),1.-4.*d*d));
      vec2 silk=.61+.36*height+.036*cos(d*63.);
      vec3 color=mix(weft*silk.y,warp*silk.x,top);
      color*=.86+.19*cos(9.*p.x+4.*p.y+t);
      color+=light*.19*pow(.5+.5*cos(11.*p.y+6.*p.x+t),7.);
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
      const scale=Math.min(devicePixelRatio,1.65,1280/Math.max(w,h));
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
  <header><p>Metallic mesh</p><label>Ripple<input type="range" min="0" max="100" value="0" oninput={e => change(e.currentTarget.valueAsNumber/100)} /></label></header><section class="stage"><canvas {@attach render} aria-label="a holographic check of pink and cyan ribbons"></canvas></section><h1>NIGHT PARTY</h1>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#161516}
  h1 {margin:0;font:700 min(7.592vw,13dvh)/1 'Unbounded Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#40d6ac 5%,#fa5994 14%,#ffad35 25%,#271534 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  p {border-block:1px solid;padding:.5em 0}
  .stage {border-radius:0}
  h1 {font-stretch:condensed;letter-spacing:-.063em}
  main {grid-template-rows:auto 1fr auto} header {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between} h1 {text-align:right}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(3.96vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(3.20vw,16dvh)} main {grid-template-columns:2fr 3fr;grid-template-rows:auto 1fr} .stage {grid-area:1/2/3/3} h1 {align-self:end;text-align:left} header {display:grid;justify-items:start;align-content:start;gap:1.5dvh}}
</style>
