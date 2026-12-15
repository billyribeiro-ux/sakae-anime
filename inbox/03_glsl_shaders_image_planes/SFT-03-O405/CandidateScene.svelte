<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { source } from "./plate";
  import type { Attachment } from 'svelte/attachments';
  let bend = $state(.72);
  let repaint=()=>{};
  const lens: Attachment<HTMLCanvasElement> = canvas => {
    const gl = canvas.getContext('webgl2');
    if (!gl) return;
    const program = gl.createProgram();
    if (!program) return;
    function stage(ctx: WebGL2RenderingContext, target: WebGLProgram, kind:number, body:string) {
      const shader = ctx.createShader(kind);
      if (!shader) return;
      ctx.shaderSource(shader, '#version 300 es\n'+body);
      ctx.compileShader(shader);
      if (!ctx.getShaderParameter(shader,ctx.COMPILE_STATUS)) throw new Error(ctx.getShaderInfoLog(shader)??'Shader');
      ctx.attachShader(target,shader);
      ctx.deleteShader(shader);
    }
    stage(gl,program,gl.VERTEX_SHADER,'out vec2 uv; void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); uv=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0.,1.);}');
    stage(gl,program,gl.FRAGMENT_SHADER,`precision highp float;
      in vec2 uv; out vec4 color; uniform float t,b;uniform sampler2D plate;uniform vec2 fit;
      void main(){vec2 q=.5+(uv-.5)*fit*.94;float g=sin(q.y*52.+t*1.8+cos(q.x*11.)); q.x+=.031*b*g;
        color=texture(plate,q);}`);
    gl.linkProgram(program);
    gl.useProgram(program);
    const tex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,tex);
    for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    const time=gl.getUniformLocation(program,'t'), power=gl.getUniformLocation(program,'b');
    const image=new Image();
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0, ready=false;
    const draw=(now=0)=>{
      cancelAnimationFrame(frame);
      if(!ready)return;
      gl.uniform1f(time,reduced.matches ? 0 : now*.001);
      gl.uniform1f(power,bend);
      gl.drawArrays(gl.TRIANGLES,0,3);
      if (!reduced.matches && !document.hidden) frame=requestAnimationFrame(draw);
    };
    const resize=()=>{
      if(!ready)return;
      const d=Math.min(2,devicePixelRatio);
      canvas.width=Math.round(canvas.clientWidth*d);
      canvas.height=Math.round(canvas.clientHeight*d);
      const a=canvas.width*image.height/(canvas.height*image.width);
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.uniform2f(gl.getUniformLocation(program,'fit'),Math.min(1,a),Math.min(1,1/a));
      draw();
    };
    const observer=new ResizeObserver(resize);
    observer.observe(canvas);
    image.onload=()=>{
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
      ready=true;resize();
    };
    image.src=source;
    const sync=()=>draw(performance.now());
    reduced.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    repaint=sync;
    return ()=>{
      image.onload=null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener('change',sync);
      document.removeEventListener('visibilitychange',sync);
      gl.deleteTexture(tex);gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  };
</script>
<main>
  <header><small>Folio　/　01</small><small>MET　45434</small></header>
  <div><h1>Undertow</h1><p>Katsushika Hokusai　·　ca. 1830–32</p></div>
  <figure><img src={source} alt="Under the Wave off Kanagawa " /><canvas aria-label="Refracted print" {@attach lens}></canvas></figure>
  <footer><button onclick={()=>{bend=.72;repaint()}}>Reset</button><input aria-label="Refraction" type="range" min="0" max="1" step=".01" value={bend} oninput={e=>{bend=e.currentTarget.valueAsNumber;repaint()}}/></footer>
</main>
<style>
  main {--tone:oklch(from #eee8dd l c h);--ink:oklch(from #1e231e l c h);--spot:oklch(from #9e3828 l c h);background:var(--tone);color:var(--ink);position:relative;isolation:isolate;min-height:100dvh;overflow:clip;font:500 13px/1.4 system-ui}
  h1 {font:730 clamp(3.4rem,16vw,16rem)/.93 'Space Grotesk Variable',serif;letter-spacing:-.063em;margin:0}
  small {font:500 11px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em}
  button,input {min-width:48px;min-height:46px;cursor:pointer;color:inherit;accent-color:var(--spot)}
  button {padding:0 1.4em;border:1px solid;border-radius:3em;background:transparent;font:inherit}
  :focus-visible {outline:3px double currentColor;outline-offset:3px}
  @media (hover: hover) and (pointer: fine) {button:hover{box-shadow:inset 0 0 0 1px}}
main{display:grid;align-content:space-between;gap:3vh;padding:5vw} header,footer{display:flex;align-items:center;justify-content:space-between} figure{height:47dvh;border-radius:48% 48% 0 0} @media(min-width:920px){main{grid-template-columns:44% 51%;grid-template-rows:auto 1fr auto;align-items:center;padding:5vh 4vw;justify-content:space-between}figure{grid-area:1/2/4/3;height:90dvh}h1{font-size:8vw}}
  figure {margin:0;position:relative;overflow:hidden;background:var(--spot);isolation:isolate}
  img {position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  p {margin:1rem 0 0;font:500 clamp(.95rem,1.45vw,1.35rem)/1.35 system-ui;max-width:31ch}
  input {width:min(43vw,240px)}
  @media(prefers-reduced-motion:no-preference){figure{animation:print-in 1.65s cubic-bezier(.2,.72,.1,1)}}
  @keyframes print-in{from{opacity:.45;scale:.93} to{opacity:1;scale:1}}
  canvas {position:absolute;inset:0;width:100%;height:100%}
</style>
