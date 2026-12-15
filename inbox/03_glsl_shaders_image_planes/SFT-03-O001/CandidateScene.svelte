<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import { gsap } from 'gsap';
  import {
    Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderer,
  } from 'three';
  import { fragment } from './optics';

  let available = $state(false);
  let exposure = $state(42);
  let stopped = $state(false);
  let setExposure = (_value: number) => {};
  let setPlayback = () => {};

  const project: Attachment<HTMLCanvasElement> = (canvas) => {
    let renderer: WebGLRenderer;
    try { renderer = new WebGLRenderer({ canvas, alpha: false, antialias: false }); }
    catch { return; }

    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
    camera.position.z = 1;
    const scene = new Scene();
    const geometry = new PlaneGeometry(2, 2);
    const uniforms = {
      uSize: { value: new Vector2() }, uTime: { value: 0.65 },
      uExposure: { value: 0.42 }, uMouse: { value: new Vector2() },
    };
    const material = new ShaderMaterial({
      uniforms, fragmentShader: fragment,
      vertexShader: `void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`,
      depthTest: false, depthWrite: false,
    });
    scene.add(new Mesh(geometry, material));

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const events = new AbortController();
    const options = { signal: events.signal };
    const aim = { x: 0, y: 0, exposure: 0.42 };
    let lost = false;
    let visible = true;
    let playing = true;
    let ticking = false;
    let tween: gsap.core.Tween | undefined;

    function draw() {
      if (lost) return;
      uniforms.uMouse.value.set(aim.x, aim.y);
      uniforms.uExposure.value = aim.exposure;
      renderer.render(scene, camera);
    }

    function frame(_time: number, delta: number) {
      uniforms.uTime.value += Math.min(delta, 48) * 0.001;
      draw();
    }

    function sync() {
      const next = !document.hidden && visible && !lost && !motion.matches && playing;
      if (next === ticking) return;
      ticking = next;
      if (next) gsap.ticker.add(frame);
      else {
        gsap.ticker.remove(frame);
        tween?.progress(1).kill();
        gsap.ticker.sleep();
      }
    }

    function resize() {
      const { clientWidth: width, clientHeight: height } = canvas;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2) * (width < 600 ? 0.78 : 0.7));
      renderer.setSize(Math.max(1, width), Math.max(1, height), false);
      renderer.getDrawingBufferSize(uniforms.uSize.value);
      draw();
    }

    function dissolve(percent: number) {
      const value = percent / 100;
      tween?.kill();
      if (ticking) tween = gsap.to(aim, { exposure: value, duration: 0.55, ease: 'power3.out' });
      else {
        aim.exposure = value;
        draw();
      }
    }

    function settle() {
      if (motion.matches) {
        uniforms.uTime.value = 0.65;
        aim.x = aim.y = 0;
        draw();
      }
      sync();
    }

    function point(event: PointerEvent) {
      if (!fine.matches || !ticking) return;
      const box = canvas.getBoundingClientRect();
      aim.x = (event.clientX - box.left) / box.width * 2 - 1;
      aim.y = 1 - (event.clientY - box.top) / box.height * 2;
    }

    canvas.addEventListener('pointermove', point, options);
    canvas.addEventListener('pointerleave', () => { aim.x = aim.y = 0; }, options);
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      lost = true;
      available = false;
      sync();
    }, options);
    canvas.addEventListener('webglcontextrestored', () => {
      lost = false;
      resize();
      available = true;
      sync();
    }, options);
    document.addEventListener('visibilitychange', sync, options);
    motion.addEventListener('change', settle, options);
    const resizeObserver = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resizeObserver.observe(canvas);
    intersection.observe(canvas);

    setExposure = dissolve;
    setPlayback = () => { playing = !playing; stopped = !playing; sync(); };
    resize();
    available = true;
    sync();

    return () => {
      gsap.context(() => {}).revert();
      events.abort();
      resizeObserver.disconnect();
      intersection.disconnect();
      gsap.ticker.remove(frame);
      tween?.kill();
      gsap.ticker.sleep();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  };
</script>

<svelte:head><title>Black Dailies · Stillwell Film Laboratory</title></svelte:head>

<main>
  <header><strong>Stillwell<span> Film Laboratory</span></strong><span>OPTICAL TEST / 01</span></header>
  <section>
    <figure>
      <div class="plate">
        <div class="poster" role="img" aria-label="Mercury drops joining under amber darkroom lamps"></div>
        <canvas aria-hidden="true" class={{ ready: available }} {@attach project}></canvas>
        <span class="plate-mark" aria-hidden="true">+<i></i>+</span>
      </div>
      <figcaption><span>FIG. 01 / CONTACT SHEET</span><span>LIQUID SILVER · LIVE STUDY</span></figcaption>
    </figure>
    <div class="editorial">
      <p class="kicker">EMULSION STUDIES — VOLUME I</p>
      <h1>Black<br /><em>Dailies.</em></h1>
      <p class="note">Liquid silver gathers on an unexposed plate. Adjust the darkroom lamps and watch the surface carry the light.</p>
      <div class="controls">
        <label for="exposure">Exposure <output for="exposure">{exposure}%</output></label>
        <input id="exposure" type="range" min="0" max="100" bind:value={exposure}
          oninput={(event) => setExposure(event.currentTarget.valueAsNumber)} />
        <button type="button" onclick={() => setPlayback()} disabled={!available}>
          {stopped ? 'Run plate' : 'Hold plate'}
        </button>
      </div>
    </div>
  </section>
  <footer><span>STILLWELL · DARKROOM REGISTER</span><span>35 MM / SILVER HALIDE</span></footer>
</main>

<style>
  main {
    --stock: oklch(15% 0.018 49);
    --ink: oklch(93% 0.031 81);
    --accent: oklch(79% 0.139 69);
    --rule: color-mix(in oklch, var(--ink) 35%, transparent);
    box-sizing: border-box; min-height: 100dvh; padding: 0 clamp(1rem, 4.5vw, 4rem);
    display: grid; grid-template-rows: auto 1fr auto;
    background: var(--stock); color: var(--ink); font: 0.72rem/1.25 ui-monospace, monospace;
  }
  header, footer, figcaption {
    display: flex; align-items: center; justify-content: space-between; gap: .5rem; letter-spacing: .05em;
  }
  header { min-height: 3.25rem; border-bottom: 1px solid var(--rule); }
  header strong { text-transform: uppercase; }
  header strong span, footer { color: color-mix(in oklch, var(--ink) 74%, transparent); }
  footer { min-height: 3rem; border-top: 1px solid var(--rule); font-size: .57rem; }
  section { display: grid; gap: 1rem; align-content: center; padding-block: 1rem; min-width: 0; }
  figure { margin: 0; min-width: 0; }
  .plate { position: relative; height: clamp(15rem, 43dvh, 38rem); overflow: hidden; isolation: isolate; }
  canvas, .poster { position: absolute; inset: 0; width: 100%; height: 100%; }
  canvas { visibility: hidden; }
  canvas.ready { visibility: visible; }
  .poster {
    background: radial-gradient(ellipse at 57% 60%, oklch(90% .07 83), oklch(48% .14 55) 15%, transparent 28%),
      radial-gradient(ellipse at 40% 43%, oklch(85% .13 74), oklch(26% .09 42) 24%, transparent 40%),
      linear-gradient(123deg, oklch(31% .07 45), var(--stock));
  }
  .plate-mark { position: absolute; inset: 9px 10px auto; display: flex; justify-content: space-between; pointer-events: none; }
  figcaption { font-size: .53rem; min-height: 1.85rem; border-bottom: 1px solid var(--rule); }
  .editorial { align-self: center; min-width: 0; }
  .kicker { color: var(--accent); margin: 0 0 .6rem; }
  h1 { margin: 0; font: 400 clamp(3.1rem, 9vw, 9rem)/.78 Georgia, serif; letter-spacing: -.077em; }
  h1 em { font-weight: 400; }
  .note { margin: .95rem 0 .6rem; max-width: 30ch; font: 1rem/1.35 Georgia, serif; }
  .controls { display: grid; grid-template-columns: minmax(0, 1fr) auto; max-width: 23rem; column-gap: .8rem; }
  label { grid-column: 1; display: flex; justify-content: space-between; align-items: end; }
  output { color: var(--accent); }
  input { grid-column: 1; width: 100%; height: 44px; margin: 0; accent-color: var(--accent); }
  button {
    grid-column: 2; grid-row: 1 / span 2; align-self: end; cursor: pointer;
    min-height: 44px; min-width: 44px; padding-inline: .8rem;
    font: inherit; color: inherit; border: 1px solid var(--rule); background: transparent;
  }
  button:focus-visible, input:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
  @media (hover: hover) and (pointer: fine) { button:hover { background: var(--ink); color: var(--stock); } }
  @media (min-width: 768px) {
    section { grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: clamp(1.25rem, 4vw, 4.25rem); }
    .plate { height: clamp(25rem, 65dvh, 42rem); }
  }
  @media (min-width: 1200px) { header { min-height: 4.5rem; } figcaption { font-size: .68rem; } }
  @media (prefers-reduced-motion: reduce) { canvas { scroll-behavior: auto; } }
</style>
