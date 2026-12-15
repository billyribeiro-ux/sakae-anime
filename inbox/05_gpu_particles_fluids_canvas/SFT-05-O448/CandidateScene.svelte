<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type { Attachment } from 'svelte/attachments';
  const dynamics=`#version 300 es
    layout(location=0) in vec4 state;
    out vec4 future;
    out float hue;
    uniform float t,mode,diameter,dt;
    uniform vec2 ratio,cursor;
    void main(){
      float id=float(gl_VertexID),u=fract(id*.618034),v=fract(id*.37163);
      float a=u*6.283185,b=v*6.283185;
      vec2 home=(.39+.21*cos(8.*a)+.19*v)*vec2(cos(a),sin(a));
      vec2 p=state.xy,speed=state.zw;
      if(dt==0.)p=home;
      vec2 push=p-cursor;
      vec2 acceleration=18.*(home-p)+2.2*vec2(-p.y,p.x)*sin(13.*v+t*2.);
      acceleration+=push*2.1/(.014+dot(push,push))*exp(-5.*dot(push,push));
      acceleration+=mode*2.*p/(.28+length(p));
      speed=(speed+acceleration*dt)*exp(-2.8*dt);
      p+=speed*dt;
      future=vec4(p,speed);
      gl_Position=vec4((.68*p+mode*.09*home)/ratio-vec2(0.,.06),0.,1.);
      gl_PointSize=diameter*(.53+.9*v);
      hue=v;
    }`;
  let focus = $state(false);
  let move: (value:boolean)=>void = ()=>{};
  const scene: Attachment<HTMLCanvasElement> = node => {
    const context=node.getContext('webgl2',{alpha:false});
    if(!context){node.style.opacity='0';return}
    const gl=context;
    const program=gl.createProgram();
    const stamp=`#version 300 es
      precision highp float;
      in float hue;
      out vec4 pixel;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float mask=1.-smoothstep(.24,.5,length(p));
        vec3 low=vec3(0.059,0.341,0.239),high=vec3(0.663,0.702,0.278),tip=vec3(0.898,0.514,0.322);
        vec3 dye=mix(low,high,hue);
        pixel=vec4(mix(dye,tip,smoothstep(.82,1.,hue)),mask*.65);
      }`;
    for(const [idx,src] of [dynamics,stamp].entries()){
      const sh=gl.createShader(idx?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER)!;
      gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(program,sh);gl.deleteShader(sh);
    }
    gl.transformFeedbackVaryings(program,['future'],gl.INTERLEAVED_ATTRIBS);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
      gl.deleteProgram(program);node.style.opacity='0';gl.getExtension('WEBGL_lose_context')?.loseContext();return
    }
    gl.useProgram(program);
    const count=10560,loc=(name:string)=>gl.getUniformLocation(program,name);
    const stores=Array.from({length:2},()=>{
      const array=gl.createVertexArray(),buffer=gl.createBuffer();
      gl.bindVertexArray(array);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.bufferData(gl.ARRAY_BUFFER,count*16,gl.DYNAMIC_COPY);
      gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(0);
      return {array,buffer}
    });
    gl.bindBuffer(gl.ARRAY_BUFFER,null);
    const clock=loc('t'),mode=loc('mode'),cursor=loc('cursor'),delta=loc('dt');
    gl.uniform2f(cursor,9,9);
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0.894,0.875,0.733,1);
    let index=0,prior=-1,rx=1,ry=1;
    function draw(t:number,q:number){
      gl.uniform1f(clock,t);gl.uniform1f(mode,q);
      gl.uniform1f(delta,prior<0?0:Math.min(.05,t-prior));
      prior=t;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindVertexArray(stores[index].array);
      index=1-index;
      gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,stores[index].buffer);
      gl.beginTransformFeedback(gl.POINTS);
      gl.drawArrays(gl.POINTS,0,count);
      gl.endTransformFeedback();
      gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,null);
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
      const density=Math.min(devicePixelRatio,1.6,1400/Math.max(w,h));
      node.width=w*density;node.height=h*density;
      gl.viewport(0,0,node.width,node.height);
      rx=w/Math.min(w,h);ry=h/Math.min(w,h);
      gl.uniform2f(loc('ratio'),rx,ry);
      gl.uniform1f(loc('diameter'),4.5*density*Math.min(w,h)/640);
      wake();
    }
    const ro = new ResizeObserver(measure);
    const io = new IntersectionObserver(([entry])=>{active=entry.isIntersecting;wake()});
    const events = new AbortController(), options={signal:events.signal};
    node.addEventListener('pointermove',e=>{
      gl.uniform2f(cursor,rx*(2*e.offsetX/node.clientWidth-1),ry*(1-2*e.offsetY/node.clientHeight));
    },options);
    node.addEventListener('pointerleave',()=>gl.uniform2f(cursor,9,9),options);
    quiet.addEventListener('change',wake,options);
    document.addEventListener('visibilitychange',wake,options);
    node.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);node.style.opacity='0'},options);
    move = value=>{target=Number(value);wake()};
    measure(); ro.observe(node); io.observe(node);
    return ()=>{
      cancelAnimationFrame(frame); events.abort(); ro.disconnect(); io.disconnect();
      move=()=>{};
      for(const item of stores){gl.deleteVertexArray(item.array);gl.deleteBuffer(item.buffer)}
      gl.deleteProgram(program);gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  };
</script>

<main>
  <canvas {@attach scene} aria-label="a botanical rosette spinning out of colored dust"></canvas>
  <section><small>The green core</small><h1>Rosette</h1></section><button aria-pressed={focus} onclick={() => {focus=!focus;move(focus)}}>Repel</button>
</main>

<style>
  main {--stock:#e4dfbb;position:relative;isolation:isolate;height:100dvh;padding:4dvh 5vw;overflow:hidden;color:#191815;background:var(--stock)}
  canvas {display:block;width:100%;height:100%;position:absolute;inset:0;z-index:-2}
  main {background:radial-gradient(ellipse at 64% 63%,#e58352,#0f573d 17%,#64692e 35%,#e4dfbb 64%)}
  main::before {content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(to top,#f7f4e9ee,transparent 34%,transparent 76%,#f7f4e9bb)}
  h1 {margin:0;font:500 min(20.00vw,13dvh)/1 'Fraunces Variable',serif;letter-spacing:-.05em;white-space:nowrap}
  small {font:500 clamp(11px,1vw,15px)/1.45 monospace;letter-spacing:.12em;text-transform:uppercase}
  button {border:1px solid;border-radius:30px;min-height:46px;padding:0 1.35em;background:var(--stock);color:inherit;font:500 14px system-ui;cursor:pointer}
  button[aria-pressed=true] {background:#191815;color:#f7f4e9}
  button:focus-visible {outline:3px double currentColor;outline-offset:4px}
  section {text-align:center;display:grid;gap:1.5dvh}
  button {position:absolute;bottom:5%;left:50%;transform:translateX(-50%)}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:0 0 0 3px oklch(65% .09 74 / .55)}}
  @media (min-width:768px) {h1 {font-size:min(14.00vw,15dvh)}}
  @media (min-width:1200px) {main {padding-block:5dvh} }
</style>
