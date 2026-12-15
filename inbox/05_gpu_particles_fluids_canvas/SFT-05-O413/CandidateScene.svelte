<script lang="ts">
  import '@fontsource-variable/newsreader';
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
        float feed=0.048+.006*extra,decay=0.066;
        float reaction=field.x*field.y*field.y;
        vec2 chemistry=vec2(-reaction+feed*(1.-field.x),reaction-(decay+feed)*field.y);
        vec2 next=field+.89*(vec2(.203,.096)*lap+chemistry);
        float source=step(.79,sin(29.*p.x+3.*sin(12.*p.y+.57*time)+1.3*cos(8.*p.x+time)));
        if(stepIndex==0)next=vec2(1.,0.);
        float pulse=.5+.5*cos(time*2.3+p.y*11.+p.x*5.);
        float dose=stepIndex==0?1.:.043+.21*pulse*pulse;
        next=mix(next,vec2(.34,.8),source*dose);
        next.y+=.036*pen+.018*extra*exp(-52.*r);
        result=vec4(clamp(next,0.,1.),0.,1.);
      }else{
        vec3 paper=vec3(0.875,0.855,0.816),ink=vec3(0.388,0.514,0.592),gold=vec3(0.761,0.518,0.263),light=vec3(0.984,0.937,0.898),shade=vec3(0.200,0.235,0.275);
        float x=clamp(2.3*field.g,0.,1.);
        vec2 slope=vec2(right.g-left.g,above.g-below.g);
        vec3 normal=normalize(vec3(14.*slope,1.));
        float spec=pow(max(0.,dot(normal,normalize(vec3(.4,.3,.85)))),16.);
        vec3 rgb=mix(paper,mix(gold,ink,x),smoothstep(.03,.33,x));rgb=mix(rgb,shade,.55*step(.65,sin(x*23.)));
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
  <aside><h1>Craquelure</h1><small>Glaze tests</small><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Add pigment</button></aside>
  <figure><canvas {@attach scene} aria-label="an eggshell glaze splitting into fault lines"></canvas></figure>
</main>

<style>
  main {--stock:#f7f4e9;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#191815;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;}
  figure {position:relative;min-height:0;min-width:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at 64% 63%,#fbefe5,#638397 17%,#333c46 35%,#dfdad0 64%)}
  
  h1 {margin:0;font:500 min(14.90vw,13dvh)/1 'Newsreader Variable',serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#191815;color:#f7f4e9}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  main {display:grid;grid-template-rows:auto 1fr;gap:4dvh}
  aside {display:grid;grid-template-columns:1fr auto;align-items:end;gap:10px}
  h1 {grid-column:1/-1}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(6.20vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} main {grid-template-rows:1fr;grid-template-columns:2fr 3fr;gap:4vw} aside {align-self:end;grid-template-columns:1fr;justify-items:start;gap:4dvh}}
</style>
