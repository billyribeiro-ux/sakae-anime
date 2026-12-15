<script lang="ts">
  import '@fontsource-variable/archivo';
  let gear = $state(1);
  const gears = [0,1,2,4];
  const tempo=$derived(gears[gear]);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const ctx = node.getContext('webgl2', { alpha: true });
    if (!ctx) return;
    const gl = ctx;
    const lose = () => gl.getExtension('WEBGL_lose_context')?.loseContext();
    const program = gl.createProgram();
    if (!program) return lose();
    const stage = (type: number, source: string) => {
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
      uniform float t, control;
      out vec4 color;
      void main(){
        vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
        p*=1.-.19*control;
        float a=atan(p.y,p.x+.00001),r=length(p),k=23.;
        float d=max(abs(p.x+.18*sin(p.y*6.+t)),abs(p.y+.18*cos(p.x*8.)));
        float u=.5+.5*cos(17.*d-t*1.6);
        vec3 dye=mix(vec3(0.341,0.200,0.867),vec3(0.961,0.451,0.965),smoothstep(.12,.79,u));
        vec3 foil=mix(dye,vec3(0.820,0.988,0.137),pow(u,8.));
        foil+=.13*sin((p.y+u)*111.)*u;
        float mask=1.-smoothstep(.83,.842,r+.07*sin(9.*a));
        color=vec4(foil*max(.35,1.-.43*r)*mask,mask);
      }`);
    gl.linkProgram(program);
    const release = () => { gl.deleteProgram(program); lose(); };
    if (!vertex || !fragment || !gl.getProgramParameter(program, gl.LINK_STATUS)) return release();
    gl.useProgram(program);
    const control = gl.getUniformLocation(program, 'control');
    const time = gl.getUniformLocation(program, 't');
    const size = gl.getUniformLocation(program, 'size');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, visible = false, phase = 0, last = 0;
    function paint(now: number) {
      const speed=tempo;
      if (last) phase += Math.min(50, now - last) / 1000 * speed;
      last = now;
      if (gl.isContextLost()) return;
      gl.uniform1f(time, phase * .75 + 0);
      gl.uniform1f(control, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (speed && visible && !reduce.matches && !document.hidden) frame = requestAnimationFrame(paint);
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
    $effect(fit);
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
  <header><strong>▥　Grip Audio</strong><span>Motion score　19</span></header>
  <article>
    <section><small>Transport</small><h1>Wobble</h1></section>
    <figure>
      <canvas aria-label="A pinched interference grid" {@attach animate}></canvas>
    </figure>
    <div class="controls" aria-label="Transport" role="group">
      <button onclick={() => gear=(gear+1)%4}>Change speed</button>
      <output aria-live="polite">{gear?gears[gear]+"×":"Paused"}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #191b19 l c h); --ink:oklch(from #f9f3ed l c h); --accent:#fd4729;
    --line:color-mix(in oklch,var(--ink) 52%,transparent);
    background:var(--paper);color:var(--ink);font:500 clamp(14px,1vw,17px)/1.45 system-ui,sans-serif;
    min-height:100dvh;padding:3dvh 5vw;display:flex;flex-direction:column;gap:2dvh
  }
  header, .controls {display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
  header {justify-content:space-between;padding-block:.72rem}
  header span,small {font:500 clamp(11px,.9vw,14px)/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  article {display:grid;flex:1;gap:1rem;grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "ui";align-content:end;padding-block:2dvh;text-align:end;min-height:0}
  section {grid-area:title;min-width:0}
  h1 {margin:.07em 0;font:870 clamp(2.2rem,21.58vw,9rem)/1.04 'Archivo Variable',sans-serif;letter-spacing:-.061em;overflow-wrap:anywhere}
  figure {margin:0;overflow:clip;}
  canvas {position:absolute;inset:0;width:100%;height:100%}
  .controls {grid-area:ui;justify-content:end;min-width:0}
  button {font:inherit; color:inherit; background:var(--paper); border:1px solid var(--line); min-width:46px; min-height:46px; padding:0 1em; border-radius:2px}
  button {cursor:pointer}
  figure {background:radial-gradient(closest-side,var(--accent),transparent)}
  main {isolation:isolate;position:relative}
  figure {position:absolute;inset:0;z-index:-2}
  main::before {content:'';position:absolute;inset:0;background:linear-gradient(var(--paper), transparent 26% 40%, var(--paper) 88%);z-index:-1}
  section {text-shadow:0 1px 28px var(--paper)}
  :focus-visible {outline:3px solid var(--ink);outline-offset:4px}
  @media (hover: hover) and (pointer: fine) { button:hover {box-shadow:inset 0 -3px var(--accent)} }
  header {background:var(--ink);color:var(--paper);padding-inline:1em} h1 {font-style:italic}
  @media (min-width:768px) { main {padding:4dvh 5vw}  }
  @media (min-width:1200px) {
    article {align-content:end;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);grid-template-areas:"ui title";align-items:end} .controls {justify-content:start}
    h1 {font-size:min(13.55vw,21dvh)}
  }
</style>
