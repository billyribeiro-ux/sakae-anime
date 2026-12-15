<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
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
      vec3 night=vec3(0.051,0.098,0.141),mist=vec3(0.333,0.349,0.404),sun=vec3(0.886,0.631,0.341),ivory=vec3(0.992,0.949,0.753);
      
      vec3 col=mix(sun,mist,smoothstep(-.16,.43,p.y));
      float fog=cloud(p*vec2(3.,6.)+.17*t);
      for(int j=0;j<3;j++){
        float a=float(j),x=p.x*(17.-4.*a)+a*t*.12;
        float h=.41*grain(vec2(floor(x),a))-.15-.125*a;
        float lamp=step(.58,grain(vec2(floor(5.*x),floor(40.*p.y))))*step(.68,fract(x*5.))*step(.55,fract(p.y*40.));
        if(p.y<h)col=mix(mist,night,.36+.32*a)+lamp*ivory;
        col=mix(col,sun,.4*fog*(.47+mixIn));
      }
      gl_FragColor=vec4(col+.036*(grain(gl_FragCoord.xy)-.5),1.);
    }`;
  let on=$state(false);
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
  <header><p>City at dusk</p><button aria-pressed={on} onclick={() => {on=!on;change(Number(on))}}>Fog depth</button></header><section class="stage"><canvas {@attach render} aria-label="a brass skyline breaking the lower edge of an approaching fog bank"></canvas></section><h1>Haze</h1>
</main>

<style>
  main {height:100dvh;display:grid;position:relative;isolation:isolate;overflow:hidden;gap:clamp(13px,2.6dvh,36px);padding:4dvh 5vw;grid-template-columns:minmax(0,1fr);background:var(--paper);color:var(--ink);--ink:#fff7df;--paper:#161516}
  h1 {margin:0;font:700 min(22.000vw,13dvh)/1 'Plus Jakarta Sans Variable',sans-serif;letter-spacing:-.046em;white-space:nowrap}
  p {margin:0;letter-spacing:.1em;text-transform:uppercase;font:500 clamp(11px,1vw,16px)/1.45 system-ui}
  .stage {margin:0;position:relative;overflow:hidden;min-width:0;min-height:0;background:radial-gradient(ellipse at 66% 55%,#e8ca8c 5%,#c29141 14%,#825021 25%,#272e34 60%)}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  button {min-width:48px;min-height:48px;padding:0 1.3em;cursor:pointer;border:1px solid;font:600 14px system-ui;color:inherit;background:var(--paper);border-radius:0}
  button[aria-pressed=true] {color:var(--paper);background:var(--ink)}
  @media (hover: hover) and (pointer: fine) {button:hover {outline:2px solid oklch(72% .13 54);outline-offset:4px}}
  button:focus-visible {outline:3px double currentColor;outline-offset:6px}
  main {grid-template-rows:auto 1fr auto} header {display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap} h1 {text-align:right}.stage {clip-path:polygon(0 8%,100% 0,100% 92%,0 100%)}
  @media (min-width:768px) {main {padding-block:5dvh} h1 {font-size:min(18.60vw,14dvh)}}
  @media (min-width:1200px) {h1 {font-size:min(15.00vw,16dvh)} main {padding-inline:10vw}}
</style>
