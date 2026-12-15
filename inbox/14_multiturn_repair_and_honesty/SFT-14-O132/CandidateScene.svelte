<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/archivo';
  let crop = $state(0);
  const formats = ['Open','Square','Scope'];
  const response = $derived(crop*.2);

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
        float a=atan(p.y,p.x+.00001),r=length(p),k=18.;
        float d=abs(p.y)+.2*sin(4.*p.x+t)+.06*sin(k*p.x+t);
        float u=.5+.5*cos(43.*d-t);
        vec3 dye=mix(vec3(0.153,0.227,0.800),vec3(0.996,0.255,0.110),u);
        vec3 foil=mix(dye,vec3(0.992,0.718,0.176),pow(u,6.));
        foil+=.32*pow(u,28.);
        float mask=1.-smoothstep(.81,.827,abs(p.y)*.8+abs(p.x)*.64);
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
      if (last) phase += Math.min(50, now - last) / 1000 * 1;
      last = now;
      if (gl.isContextLost()) return;
      gl.uniform1f(time, phase * .75 + response);
      gl.uniform1f(control, response);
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
    onMount(() => { fit(); });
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
  <header><strong>◆　Raster Atelier</strong><span>Offset　/　14</span></header>
  <article>
    <section><small>Framing guide</small><h1>Tremor</h1></section>
    <figure style:--matte={['0','10% 21%','27% 3%'][crop]} style:--guide={crop?'1px':'0px'}>
      <canvas aria-label="An audio trace etched into foil" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Framing guide">
      <button onclick={() => crop=(crop+1)%3}>Crop guide　→</button>
      <output aria-live="polite">{formats[crop]}</output>
    </div>
  </article>
</main>

<style>
  main {
    --paper:oklch(from #f3efdf l c h); --ink:oklch(from #191b22 l c h);
    --a:#fe411c; --b:#273acc; --c:#fdb72d; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 system-ui,sans-serif;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"art" "title" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:870 clamp(2.35rem,22.5vw,8rem)/1.04 'Archivo Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; transform:rotate(-4deg) scale(.91);outline:8px solid var(--ink);box-shadow:0 28px 44px #0004 }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:3px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  figure::before { content:""; position:absolute; z-index:1; inset:var(--matte); border:var(--guide) solid var(--ink); box-shadow:0 0 0 100vmax #0006 }
  figure { background:radial-gradient(closest-side,var(--c),var(--b) 22%,var(--a) 27%,var(--paper) 72%) }
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-areas:"title art" "controls art"; grid-template-columns:minmax(0,1fr) minmax(0,1.28fr); grid-template-rows:1fr 1fr; gap:2rem 4vw; align-items:center }
    figure { align-self:stretch; min-height:64dvh; max-height:80dvh;  }
    section { align-self:end }
    .tools { align-self:start }
    h1 { font-size:min(9.6vw,22dvh) }
  }
</style>
