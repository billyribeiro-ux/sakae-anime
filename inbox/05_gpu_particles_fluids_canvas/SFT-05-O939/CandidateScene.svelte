<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type {Attachment} from 'svelte/attachments';
  import {Renderer,Program,Triangle,Mesh,Vec2} from 'ogl';
  const field=`#version 300 es
    precision highp float;
    uniform vec2 size,pen;
    uniform float t,k;
    out vec4 pixel;
    const vec3 bg=vec3(0.631,0.871,0.949),ink=vec3(0.961,0.298,0.102),body=vec3(0.071,0.263,0.533),rim=vec3(1.000,0.941,0.514),light=vec3(1.000,0.992,0.953);
    
    void main(){
      vec2 st=gl_FragCoord.xy/size;
      vec2 p=(st-.5)*size/min(size.x,size.y)-.06*pen;
      
      vec2 q=p*vec2(1.,1.3);
      float a=atan(q.y,q.x)+.24*t;
      float r=length(q);
      float f=19.*a/(2.*3.14159);
      float edge=.415+.044*cos(6.283*fract(f))+.035*sin(5.*a+t);
      float mask=smoothstep(.13,.145,r)*(1.-smoothstep(edge-.005,edge,r));
      float pleat=fract(f+(k+.25)*sin(9.*r-t));
      vec3 color=mix(bg,mix(ink,rim,pleat),mask*smoothstep(.05,.09,pleat));
      color=mix(color,light,1.-smoothstep(.122,.125,r));
      color=mix(color,body,1.-smoothstep(.093,.096,r));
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
  <article class="art"><canvas {@attach show} aria-label="an orange silk canopy of tapering streamers under a cyan sky"></canvas></article><header><p>Solar pavilion</p><h1>PARASOL</h1><label><span>Unfurl</span><input type="range" min="0" max="100" value={dial} oninput={e => {dial=e.currentTarget.valueAsNumber;change(dial/100)}} /><output>{dial}%</output></label></header>
</main>

<style>
  main {--sheet:#ecf1f2;--ink:#231d27;color:var(--ink);background:var(--sheet);position:relative;isolation:isolate;height:100dvh;display:grid;overflow:hidden;padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto;gap:clamp(12px,2.4dvh,28px)}
  .art {position:relative;background:radial-gradient(ellipse at 48% 45%,#fcb340 3%,#155abf 21%,#ff4a0b 29%,#d1e6ec 63%);margin:0;min-width:0;min-height:0;overflow:hidden}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  p {margin:0;font:600 clamp(11px,1.04vw,16px)/1.45 system-ui;letter-spacing:.105em;text-transform:uppercase}
  p::before {content:"";display:inline-block;vertical-align:middle;width:.94em;height:.94em;margin-right:.74em;background:#ff4a0b;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 65%,50% 100%,36% 65%,0 50%,36% 35%)}
  h1 {margin:0;font:740 min(13.64vw,13dvh)/.99 "Space Grotesk Variable",sans-serif;letter-spacing:-.052em;white-space:nowrap}
  label {display:inline-grid;grid-template-columns:auto minmax(85px,clamp(110px,11vw,200px)) 4ch;gap:12px;align-items:center;font:550 13px system-ui}
  output {font-variant-numeric:tabular-nums;text-align:right}
  input {height:46px;min-width:0;width:100%;margin:0;cursor:ew-resize;accent-color:currentColor}
  input:focus-visible {outline:3px double currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .19 48);outline-offset:4px}}
  
  header {display:grid;align-content:start;justify-items:start;gap:clamp(12px,2dvh,30px)} .art {clip-path:polygon(12% 0,100% 0,100% 88%,88% 100%,0 100%,0 12%)}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(7.69vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(5.49vw,16dvh)} main {grid-template-columns:3fr 2fr;grid-template-rows:1fr} header {align-self:end}}
</style>
