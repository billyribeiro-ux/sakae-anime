<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import { gsap } from 'gsap';
  import {
    Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector4, WebGLRenderer, WebGLRenderTarget,
  } from 'three';
  import { fragment, simulation } from './optics';

  let available = $state(false);
  let exposure = $state(47);
  let stopped = $state(false);
  let setExposure = (_value: number) => {};
  let setPlayback = () => {};

  const project: Attachment<HTMLCanvasElement> = (canvas) => {
    const context = canvas.getContext('webgl2', { alpha: false, antialias: false });
    if (!context) return;
    const renderer = new WebGLRenderer({ canvas, context, alpha: false, antialias: false });

    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
    camera.position.z = 1;
    const scene = new Scene();
    const geometry = new PlaneGeometry(2, 2);
    const uniforms = {
      uSize: { value: new Vector2() }, uTime: { value: 0.65 },
      uProgress: { value: .47 }, uMouse: { value: new Vector2() },
      uHover: { value: 0 }, uVelocity: { value: 0 },
      uPlate: { value: new Vector4(0, 0, 1, 1) },
    };
    const side = Math.min(canvas.clientWidth, 960) < 600 ? 192 : 320;
    let front = new WebGLRenderTarget(side, side, { depthBuffer: false });
    let back = new WebGLRenderTarget(side, side, { depthBuffer: false });
    const simUniforms = {
      uBack: { value: front.texture }, uGrid: { value: new Vector2(side, side) },
      uTime: uniforms.uTime, uPressure: uniforms.uProgress, uFresh: { value: 1 },
      uDrag: { value: new Vector2() }, uVelocity: uniforms.uVelocity, uHover: uniforms.uHover,
    };
    const screen = new Scene();
    const vertexShader = `void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`;
    const transport = new ShaderMaterial({
      vertexShader, fragmentShader: simulation, uniforms: simUniforms, depthTest: false, depthWrite: false,
    });
    screen.add(new Mesh(geometry, transport));

    const fluid = { value: front.texture };
    const material = new ShaderMaterial({
      uniforms: { ...uniforms, uFluid: fluid }, fragmentShader: fragment,
      vertexShader,
      depthTest: false, depthWrite: false,
    });
    scene.add(new Mesh(geometry, material));

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const events = new AbortController();
    const options = { signal: events.signal };
    const aim = { x: 0, y: 0, exposure: .47 };
    let lost = false;
    let visible = true;
    let playing = true;
    let ticking = false;
    let tween: gsap.core.Tween | undefined;
    let feedback: gsap.core.Tween | undefined;
    const feedbackState = { hover: 0, velocity: 0 };
    let scrollY = window.scrollY;
    const registration = canvas.parentElement?.querySelector('.poster');

    function register() {
      if (!registration) return;
      const plate = registration.getBoundingClientRect();
      const box = canvas.getBoundingClientRect();
      if (box.width && box.height) uniforms.uPlate.value.set(
        (plate.left-box.left)/box.width, (box.bottom-plate.bottom)/box.height,
        plate.width/box.width, plate.height/box.height,
      );
    }

    function animateFeedback(hover: number, velocity: number) {
      feedback?.kill();
      if (ticking) feedback = gsap.fromTo(feedbackState, { hover, velocity }, {
        hover: hover * 0.5, velocity: 0, duration: 0.65, ease: 'power2.out',
      });
    }

    function scroll() {
      const current = window.scrollY;
      animateFeedback(0, Math.max(-1, Math.min(1, (current-scrollY)/32)));
      scrollY = current;
      register();
    }

    function draw() {
      if (lost) return;
      uniforms.uMouse.value.set(aim.x, aim.y);
      uniforms.uHover.value = feedbackState.hover;
      uniforms.uVelocity.value = feedbackState.velocity;
      uniforms.uProgress.value = aim.exposure;
      simUniforms.uDrag.value.set(aim.x*.5+.5, aim.y*.5+.5);
      const passes = motion.matches && simUniforms.uFresh.value === 1 ? 18 : 2;
      for (let pass = 0; pass < passes; pass++) {
        simUniforms.uBack.value = front.texture;
        renderer.setRenderTarget(back);
        renderer.render(screen, camera);
        [front, back] = [back, front];
        simUniforms.uFresh.value = 0;
      }
      fluid.value = front.texture;
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
    }

    let elapsed = 0;
    function frame(_time: number, delta: number) {
      elapsed += Math.min(delta, 48);
      if (elapsed < 28) return;
      uniforms.uTime.value += elapsed * 0.001;
      elapsed = 0;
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
        feedback?.kill();
        feedbackState.hover = feedbackState.velocity = 0;
        gsap.ticker.sleep();
      }
    }

    function resize() {
      const { clientWidth: width, clientHeight: height } = canvas;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2) * (width < 600 ? 0.78 : 0.7));
      renderer.setSize(Math.max(1, width), Math.max(1, height), false);
      renderer.getDrawingBufferSize(uniforms.uSize.value);
      register();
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
        simUniforms.uFresh.value = 1;
        uniforms.uTime.value = 0.65;
        aim.x = aim.y = 0;
        draw();
      }
      sync();
    }

    function point(event: PointerEvent) {
      if (!ticking || (!fine.matches && event.buttons !== 1)) return;
      const box = canvas.getBoundingClientRect();
      aim.x = (event.clientX - box.left) / box.width * 2 - 1;
      aim.y = 1 - (event.clientY - box.top) / box.height * 2;
      animateFeedback(1, (event.movementY || 0) / 44);
    }

    canvas.addEventListener('pointermove', point, options);
    canvas.addEventListener('pointerdown', (event) => {
      if (!ticking) return;
      const box = canvas.getBoundingClientRect();
      aim.x = (event.clientX-box.left)/box.width*2-1;
      aim.y = 1-(event.clientY-box.top)/box.height*2;
      canvas.setPointerCapture(event.pointerId);
      animateFeedback(1, .25);
    }, options);
    window.addEventListener('scroll', scroll, { ...options, passive: true });
    canvas.addEventListener('pointerleave', () => { aim.x = aim.y = 0; }, options);
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      lost = true;
      available = false;
      sync();
    }, options);
    canvas.addEventListener('webglcontextrestored', () => {
      lost = false;
      simUniforms.uFresh.value = 1;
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
      feedback?.kill();
      gsap.ticker.sleep();
      geometry.dispose();
      material.dispose();
      transport.dispose();
      front.dispose();
      back.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  };
</script>

<svelte:head><title>Film Nuclei · Marsh Nickel Finish</title></svelte:head>

<main>
  <header><strong>Marsh Nickel Finish</strong><span>OPTICS / 55</span></header>
  <section>
    <figure>
      <div class="plate">
        <div class="poster" role="img" aria-hidden={available} aria-label="Colour study for Film Nuclei. A coating bath makes mirrored nucleation sites crawl across a tool face."></div>
        <canvas aria-hidden="true" class={{ ready: available }} {@attach project}></canvas>
        <span class="plate-mark" aria-hidden="true">+<i></i>+</span>
      </div>
      <figcaption><span>PLATING SPECIMEN</span><span>FIG. 55 · LIVE OPTICS</span></figcaption>
    </figure>
    <div class="editorial">
      <p class="kicker">PLATING SPECIMEN</p>
      <h1 aria-label="Film Nuclei">Film<br /><em>Nuclei.</em></h1>
      <p class="note">A coating bath makes mirrored nucleation sites crawl across a tool face.</p>
      <div class="controls">
        <label for="exposure">Precipitation <output for="exposure">{exposure}%</output></label>
        <input id="exposure" type="range" min="0" max="100" bind:value={exposure}
          oninput={(event) => setExposure(event.currentTarget.valueAsNumber)} />
        <button type="button" onclick={() => setPlayback()} disabled={!available}>
          {stopped ? 'Run plate' : 'Hold plate'}
        </button>
      </div>
    </div>
  </section>
  <footer><span>MARSH NICKEL FINISH</span><span>FLUID OPTICS COLLECTION</span></footer>
</main>

<style>

  main {
    --stock: oklch(22% 0.035 247);
    --ink: oklch(94% 0.028 226);
    --accent: oklch(81% 0.14 217);
    --rule: color-mix(in oklch, var(--ink) 35%, transparent);
    box-sizing: border-box; min-height: 100dvh; padding: 0 clamp(1rem, 4.5vw, 4rem);
    display: grid; grid-template-rows: auto 1fr auto;
    background: var(--stock); color: var(--ink); font: 0.72rem/1.25 ui-monospace, monospace;
  }
  header, footer, figcaption {
    display: flex; align-items: center; justify-content: space-between; gap: .5rem; letter-spacing: .05em;
  }
  header { min-height: 3.25rem; border-bottom: 1px solid var(--rule); }
  header strong { text-transform: uppercase; min-width: 0; }
  header > span { flex-shrink: 0; }
  footer { color: color-mix(in oklch, var(--ink) 74%, transparent); }
  footer { min-height: 3rem; border-top: 1px solid var(--rule); font-size: .57rem; }
  section { display: grid; gap: 1rem; align-content: center; padding-block: 1rem; min-width: 0; }
  figure { margin: 0; min-width: 0; }
  .plate { box-sizing: border-box; position: relative; height: clamp(15rem, 43dvh, 38rem); overflow: hidden; isolation: isolate; }
  canvas, .poster { position: absolute; inset: 0; width: 100%; height: 100%; }
  canvas { visibility: hidden; }
  canvas.ready { visibility: visible; }

  .poster {
    
    background: radial-gradient(ellipse at 49% 54%, var(--accent), transparent 14%),
      radial-gradient(ellipse at 37% 44%, oklch(37% 0.07 217), transparent 37%),
      repeating-linear-gradient(138deg, transparent 0 13px, var(--rule) 14px 15px),
      linear-gradient(145deg, oklch(37% 0.07 217), var(--stock));
  }
  .plate-mark { color: oklch(92% .03 86); position: absolute; inset: 9px 10px auto; display: flex; justify-content: space-between; pointer-events: none; }
  figcaption { font-size: .53rem; min-height: 1.85rem; border-bottom: 1px solid var(--rule); }
  .editorial { align-self: center; min-width: 0; }
  .kicker { color: var(--accent); margin: 0 0 .6rem; }
  h1 { margin: 0; font: 400 clamp(3.1rem, 7vw, 8rem)/.78 Arial, sans-serif; letter-spacing: -.077em; }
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
  @media (prefers-reduced-motion: reduce) { button, input { transition: none; } }

  h1 { overflow-wrap: anywhere; }

  h1 { line-height: .84; letter-spacing: -.09em; font-weight: 600; }
  h1 em { font-weight: 600; color: var(--accent); }
  .plate { outline: 1px solid var(--rule); }
  @media (min-width: 768px) {
    section { display: block; position: relative; align-self: center; }
    .plate { height: min(74dvh, 50rem); }
    .editorial { width: min(37%, 27rem); padding: 1.3rem; position: absolute; top: 24%; left: 1.5rem; background: color-mix(in oklch,var(--stock) 94%,transparent); }
    h1 { font-size: clamp(3rem, 6vw, 7.5rem); }
    canvas, .poster { width: 100%; }
  }

  .plate { border: 1px solid var(--rule); }
  .editorial { align-self: end; }
  @media (min-width: 1200px) {
    section { grid-template-columns: minmax(0, 2.1fr) minmax(0, 1fr); }
    .editorial { padding-bottom: 4.5rem; }
    h1 { font-size: clamp(3.5rem, 5.9vw, 8rem); }
  }
</style>
