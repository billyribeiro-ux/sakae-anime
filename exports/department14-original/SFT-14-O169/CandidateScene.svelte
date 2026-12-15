<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
  const caption = $derived(labels[active]);
  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const ctx = node.getContext('webgl2', { alpha: true });
    if (!ctx) return;
    const gl = ctx;
    const lose = () => gl.getExtension('WEBGL_lose_context')?.loseContext();
    const program = gl.createProgram();
    if (!program) return lose();
    function stage(type: number, source: string) {
      const shader = gl.createShader(type);
      if (!shader) return false;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      const ok = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
      if (ok) gl.attachShader(program, shader);
      gl.deleteShader(shader);
      return ok;
    }
    const vertex = stage(gl.VERTEX_SHADER, `#version 300 es
      void main(){
        vec2 p=vec2((gl_VertexID<<1)&2, gl_VertexID&2);
        gl_Position=vec4(p*2.-1.,0.,1.);
      }`);
    const fragment = stage(gl.FRAGMENT_SHADER, `#version 300 es
      precision highp float;
      uniform vec2 size;
      uniform float t;
      out vec4 color;
      void main(){
        vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
        float a=atan(p.y,p.x+.00001),r=length(p),k=21.;
        float d=length(p*vec2(1.+.33*sin(5.*p.y+t),1.));
        float u=.5+.5*cos(49.*d-t);
        vec3 dye=mix(vec3(0.075,0.298,0.604),vec3(0.322,0.792,0.929),u);
        vec3 foil=mix(dye,vec3(1.000,0.698,0.294),pow(u,6.));
        foil+=.32*pow(u,28.);
        float mask=1.-smoothstep(.86,.866,r);
        color=vec4(foil*(1.-.45*r)*mask,mask);
      }`);
    gl.linkProgram(program);
    function release() { gl.deleteProgram(program); lose(); }
    if (!vertex || !fragment || !gl.getProgramParameter(program, gl.LINK_STATUS)) return release();
    gl.useProgram(program);
    const time = gl.getUniformLocation(program, 't');
    const size = gl.getUniformLocation(program, 'size');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, visible = false, phase = 0, last = 0;
    function paint(now: number) {
      if (last) phase += Math.min(50, now - last) / 1000;
      last = now;
      if (gl.isContextLost()) return;
      gl.uniform1f(time, phase * .75);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !reduce.matches && !document.hidden) frame = requestAnimationFrame(paint);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (reduce.matches) phase = 0;
      paint(0);
    }
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    watch.observe(node);
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', sync);
    function fit() {
      const dpr = Math.min(devicePixelRatio, 2);
      node.width = Math.max(1, Math.round(node.clientWidth*dpr));
      node.height = Math.max(1, Math.round(node.clientHeight*dpr));
      gl.viewport(0, 0, node.width, node.height);
      gl.uniform2f(size, node.width, node.height);
      sync();
    }
    const resize = new ResizeObserver(fit);
    resize.observe(node);
    window.addEventListener('resize', fit);
    fit();
    sync();
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduce.removeEventListener('change', sync);
      resize.disconnect();
      window.removeEventListener('resize', fit);
      release();
    };
  };
</script>

<main>
  <header><strong>⌖　Apogee Lab</strong><span>Kiruna　/　17</span></header>
  <article>
    <section><small>Unit　17　 /　 Flight dynamics</small><h1>Lens</h1></section>
    <figure role="img" aria-label="An elastic column of nested ellipses" class={{ reverse: active === 1 }}><canvas aria-hidden="true" {@attach animate}></canvas></figure>
    <div class="controls"><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip tone　↔</button>
    <span aria-live="polite">{caption}</span></div>
  </article>
  <footer><span>Tracking station</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #081023 l c h); --ink:oklch(from #ddf2ff l c h); --a:#52caed; --b:#134c9a; --c:#ffb24b;
    color:var(--ink); background:linear-gradient(#7ee4ff0b 1px,transparent 1px) 0 0/32px 32px,linear-gradient(90deg,#7ee4ff0b 1px,transparent 1px) 0 0/32px 32px,var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh;  }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"intro" "art" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:end }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:550 clamp(2rem,22vw,8rem)/1.03 'Space Grotesk Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  canvas { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:end }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:0; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"intro intro" "art controls"; grid-template-columns:1.25fr 1fr; grid-template-rows:auto 1fr; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(58vw,47dvh)); grid-area:art }
    h1 { font-size:min(17.1vw,18dvh) }
    section { align-self:end }
    .controls { align-self:center }
  }
  figure { background:radial-gradient(circle,var(--c),var(--b) 35%,var(--a) 36%,transparent 67%) }
</style>
