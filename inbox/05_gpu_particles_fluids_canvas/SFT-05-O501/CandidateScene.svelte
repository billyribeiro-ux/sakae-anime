<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type {Attachment} from 'svelte/attachments';
  import { RawShaderMaterial,WebGLRenderer,Mesh,PlaneGeometry,OrthographicCamera,Scene,Vector2 } from 'three';
  const sky=`precision highp float;
    varying vec2 st;
    uniform float t,mixIn;
    uniform vec2 aspect,pen;
    float grain(vec2 p) {
      vec3 z=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      z+=dot(z,z.yzx+33.33);return fract((z.x+z.y)*z.z);
    }
    float field(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(grain(i),grain(i+vec2(1,0)),f.x),mix(grain(i+vec2(0,1)),grain(i+1.),f.x),f.y);
    }
    float cloud(vec2 p){
      float v=0.,w=.52;
      for(int i=0;i<5;i++){v+=w*field(p);p=mat2(1.6,-1.2,1.2,1.6)*p+5.73;w*=.5;}
      return v;
    }
    void main(){
      vec2 p=(st-.5)*aspect-.09*pen;
      vec3 night=vec3(0.071,0.051,0.133),mist=vec3(0.573,0.251,0.220),sun=vec3(0.969,0.455,0.235),ivory=vec3(1.000,0.945,0.698);
      
      vec2 s=p-vec2(.16,.21-.38*mixIn);
      vec3 col=mix(sun,mist,smoothstep(-.16,.42,p.y));
      col+=ivory*.3*exp(-5.*length(s));
      col=mix(col,ivory,1.-smoothstep(.152,.155,length(s)));
      for(int j=0;j<5;j++){
        float i=float(j),z=cloud(vec2(p.x*(3.+i)+.045*t*(i+1.),.21*i+6.));
        float y=.37*z-.155-.091*i;
        col=mix(col,mix(mist,night,.22+i*.19),1.-smoothstep(y,y+.002,p.y));
      }
      gl_FragColor=vec4(col+.036*(grain(gl_FragCoord.xy)-.5),1.);
    }`;
  
  let change:(value:number)=>void=()=>{};
  const render:Attachment<HTMLCanvasElement> = node => {
    const context=node.getContext('webgl2');
    if(!context){node.style.opacity='0';return}
    const gl=context;
    const camera=new OrthographicCamera(-1,1,1,-1,0,1),world=new Scene();
    const renderer=new WebGLRenderer({canvas:node,context:gl});
    const pen=new Vector2(),aspect=new Vector2();
    const uniforms={pen:{value:pen},aspect:{value:aspect},t:{value:0},mixIn:{value:0}};
    const material=new RawShaderMaterial({
      uniforms,fragmentShader:sky,
      vertexShader:`precision highp float;
        attribute vec3 position;
        varying vec2 st;
        void main(){gl_Position=vec4(position,1.);st=position.xy*.5+.5;}`
    });
    const screen=new Mesh(new PlaneGeometry(2,2),material);
    world.add(screen);
    function paint(time:number,q:number){
      uniforms.t.value=time;uniforms.mixIn.value=q;
      renderer.render(world,camera);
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
      const scale=Math.min(devicePixelRatio,1.65,1050/Math.max(w,h));
      renderer.setSize(w*scale,h*scale,false);aspect.set(w/Math.min(w,h),h/Math.min(w,h));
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
      screen.geometry.dispose();material.dispose();renderer.dispose();renderer.forceContextLoss();
    };
  };
</script>

<main>
  <figure class="stage"><canvas {@attach render} aria-label="a setting sun behind successive ridges of film-grained mountains"></canvas></figure><footer><p>Winter solstice</p><h1>Cold sun</h1></footer><label>Sundown<input type="range" min="0" max="100" value="0" oninput={e => change(e.currentTarget.valueAsNumber/100)} /></label>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#151019}
  h1 {margin:0;font:400 min(19.792vw,13dvh)/1 'Instrument Serif',serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#f9ddad 5%,#f69e48 14%,#c43b1c 25%,#151019 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  label {display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;max-width:100%;font:500 13px system-ui}
  input {height:46px;margin:0;max-width:100%;width:clamp(115px,14vw,280px);accent-color:currentColor;cursor:ew-resize}
  @media (hover: hover) and (pointer: fine) {input:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  input:focus-visible {outline:3px double currentColor;outline-offset:6px}
  .stage {position:absolute;inset:0;z-index:-1}
  .stage::after {content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#161516e8,transparent 27% 68%,#161516ef)}
  main {align-content:end;justify-items:start} footer {display:grid;gap:2dvh;justify-items:start}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(18.60vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(15.00vw,16dvh)} main {grid-template-columns:1fr auto;align-items:end}}
</style>
