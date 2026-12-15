<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type { Attachment } from 'svelte/attachments';
  const simulate=`#version 300 es
    precision highp float;
    uniform sampler2D image;
    uniform float time,extra;
    uniform vec2 aspect,touchPoint;
    uniform int stepIndex;
    in vec2 uv;
    out vec4 result;
    void main(){
      vec2 p=(uv-.5)*aspect;
      float r=length(p),a=atan(p.y,p.x);
      vec2 field=texture(image,uv).rg;
      vec2 dx=vec2(1./float(textureSize(image,0).x),0.),dy=vec2(0.,1./float(textureSize(image,0).y));
      vec2 right=texture(image,uv+dx).rg,left=texture(image,uv-dx).rg;
      vec2 above=texture(image,uv+dy).rg,below=texture(image,uv-dy).rg;
      vec2 lap=right+left+above+below-4.*field;
      if(stepIndex>=0){
        float pen=1.-smoothstep(.009,.04,length((uv-touchPoint)*aspect));
        float feed=0.04+.006*extra,decay=0.062;
        float reaction=field.x*field.y*field.y;
        vec2 chemistry=vec2(-reaction+feed*(1.-field.x),reaction-(decay+feed)*field.y);
        vec2 next=field+.89*(vec2(.203,.096)*lap+chemistry);
        float source=step(.76,sin(p.x*37.)*cos(p.y*35.))*step(r,.43);
        if(stepIndex==0)next=vec2(1.,0.);
        float pulse=.5+.5*cos(time*2.3+p.y*11.+p.x*5.);
        float dose=stepIndex==0?1.:.043+.21*pulse*pulse;
        next=mix(next,vec2(.34,.8),source*dose);
        next.y+=.036*pen+.018*extra*exp(-52.*r);
        result=vec4(clamp(next,0.,1.),0.,1.);
      }else{
        vec3 paper=vec3(0.063,0.035,0.094),ink=vec3(0.882,0.298,0.200),gold=vec3(0.961,0.588,0.267),light=vec3(0.910,0.710,0.647),shade=vec3(0.220,0.125,0.224);
        float x=clamp(2.3*field.g,0.,1.);
        vec2 slope=vec2(right.g-left.g,above.g-below.g);
        vec3 normal=normalize(vec3(14.*slope,1.));
        float spec=pow(max(0.,dot(normal,normalize(vec3(.4,.3,.85)))),16.);
        vec3 rgb=mix(paper,mix(ink,gold,x),smoothstep(.03,.31,x))+spec*light*.72;
        result=vec4(rgb,1.);
      }
    }`;
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const surface=node.getContext('webgl2');
    if(!surface){node.style.opacity='0';return}
    const gl=surface;
    const pipeline=gl.createProgram();
    for(const [index,src] of [`#version 300 es
      out vec2 uv;
      void main(){
        uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
        gl_Position=vec4(uv*2.-1.,0.,1.);
      }`,simulate].entries()){
      const shader=gl.createShader(index?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER)!;
      gl.shaderSource(shader,src);gl.compileShader(shader);
      gl.attachShader(pipeline,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(pipeline);
    if(!gl.getProgramParameter(pipeline,gl.LINK_STATUS)){
      node.style.opacity='0';gl.deleteProgram(pipeline);return;
    }
    gl.useProgram(pipeline);
    const loc=(name:string)=>gl.getUniformLocation(pipeline,name);
    const step=loc('stepIndex'),clock=loc('time'),pointer=loc('touchPoint'),power=loc('extra');
    const targets=Array.from({length:2},()=>({tex:gl.createTexture(),buffer:gl.createFramebuffer()}));
    let width=0,height=0,index=0;
    gl.uniform2f(pointer,-2,-2);
    function draw(time:number,zoom:number){
      gl.uniform1f(power,zoom);
      gl.viewport(0,0,width,height);
      for(let k=index?4:24;k>0;k--){
        gl.bindFramebuffer(gl.FRAMEBUFFER,targets[1-index%2].buffer);
        gl.bindTexture(gl.TEXTURE_2D,targets[index%2].tex);
        gl.uniform1i(step,index++);
        gl.uniform1f(clock,time-.012*k);
        gl.drawArrays(gl.TRIANGLES,0,3);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      gl.bindTexture(gl.TEXTURE_2D,targets[index%2].tex);
      gl.viewport(0,0,node.width,node.height);gl.uniform1i(step,-1);
      gl.drawArrays(gl.TRIANGLES,0,3);
    }
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    let active = false, frame = 0, before = 0, seconds = 0, zoom = 0, target = 0;
    function tick(now: number) {
      const dt = before ? Math.min(.05,(now-before)/1000) : 0;
      before = now;
      seconds += dt;
      zoom += (target-zoom)*(quiet.matches ? 1 : 1-Math.exp(-6*dt));
      draw(seconds,zoom);
      if (!quiet.matches) frame=requestAnimationFrame(tick);
    }
    function wake() {
      cancelAnimationFrame(frame);
      before=0;
      if (active && !document.hidden && !gl.isContextLost()) tick(0);
    }
    function measure() {
      const w=node.clientWidth,h=node.clientHeight;
      if (!w || !h) return;
      const density=Math.min(devicePixelRatio,1.6,1230/Math.max(w,h));
      node.width=w*density;node.height=h*density;
      const s=186/Math.max(w,h);
      width=Math.round(w*s);height=Math.round(h*s);index=0;
      gl.uniform2f(loc('aspect'),w/Math.min(w,h),h/Math.min(w,h));
      for(const target of targets){
        gl.bindTexture(gl.TEXTURE_2D,target.tex);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,width,height,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
        gl.bindFramebuffer(gl.FRAMEBUFFER,target.buffer);
        gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,target.tex,0);
      }
      wake();
    }
    const ro = new ResizeObserver(measure);
    const io = new IntersectionObserver(([entry])=>{active=entry.isIntersecting;wake()});
    const events = new AbortController(), options={signal:events.signal};
    const stroke=(e:PointerEvent)=>gl.uniform2f(pointer,e.offsetX/node.clientWidth,1-e.offsetY/node.clientHeight);
    node.addEventListener('pointermove',stroke,options);
    node.addEventListener('pointerdown',stroke,options);
    node.addEventListener('pointerleave',()=>gl.uniform2f(pointer,-2,-2),options);
    quiet.addEventListener('change',wake,options);
    document.addEventListener('visibilitychange',wake,options);
    node.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);node.style.opacity='0'},options);
    move = value=>{target=Number(value);wake()};
    measure(); ro.observe(node); io.observe(node);
    return ()=>{
      cancelAnimationFrame(frame); events.abort(); ro.disconnect(); io.disconnect();
      move=()=>{};
      for(const q of targets){gl.deleteTexture(q.tex);gl.deleteFramebuffer(q.buffer)}
      gl.deleteProgram(pipeline);gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  };
</script>

<main>
  <header><small>Cinder field</small><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Add pigment</button></header>
  <figure><canvas {@attach scene} aria-label="a branching cluster of hot cinders"></canvas><figcaption><h1>Combustion</h1></figcaption></figure>
</main>

<style>
  main {--stock:#12131b;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#faf7ea;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;}
  figure {position:relative;min-height:0;min-width:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#e8b5a5,#e14c33 17%,#382039 35%,#100918 64%)}
  
  h1 {margin:0;font:400 min(14.90vw,13dvh)/1 'Instrument Serif',serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#faf7ea;color:#12131b}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  main {display:grid;grid-template-rows:auto 1fr;gap:2dvh}
  header {display:flex;justify-content:space-between;align-items:center}
  figcaption {position:absolute;bottom:0;left:0;background:var(--stock);padding:2dvh 3vw 0 0}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(14.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
