<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import { gsap } from 'gsap';
  import { Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderer } from 'three';
  import { fragment } from './optics';

  const steps = ['Charge', 'Pour', 'Quench'] as const;
  const notes = [
    'The inlet primes while the lower part of the character takes its first charge.',
    'The meniscus climbs the letterform and the side runner begins to drain.',
    'The upper runner closes. The finished slug holds its shape as the surface cools.',
  ];
  let phase = $state(1);
  let feed = $state(78);
  let ready = $state(false);
  let adjust = (_phase: number, _feed: number) => {};

  const cast: Attachment<HTMLCanvasElement> = (canvas) => {
    const context = canvas.getContext('webgl2', { alpha: false, antialias: false });
    if (!context) return;
    const renderer = new WebGLRenderer({ canvas, context, alpha: false, antialias: false });
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
    camera.position.z = 1;
    const scene = new Scene();
    const plate = new PlaneGeometry(2, 2);
    const settings = { feed: .78, phase: 1 };
    const uniforms = {
      uSize: { value: new Vector2() },
      uTime: { value: .72 },
      uFeed: { value: settings.feed },
      uPhase: { value: settings.phase },
    };
    const steel = new ShaderMaterial({
      uniforms,
      fragmentShader: fragment,
      vertexShader: `void main(){gl_Position=vec4(position.xy,0.,1.);}`,
      depthTest: false,
    });
    scene.add(new Mesh(plate, steel));

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const options = { signal: events.signal };
    let tween: gsap.core.Tween | undefined;
    let ticking = false;
    let lost = false;
    let visible = true;
    let elapsed = 0;

    function render() {
      if (lost) return;
      uniforms.uPhase.value = settings.phase;
      uniforms.uFeed.value = settings.feed;
      renderer.render(scene, camera);
    }

    function tick(_time: number, delta: number) {
      elapsed += Math.min(delta, 50);
      if (elapsed < 28) return;
      uniforms.uTime.value += elapsed * .001;
      elapsed = 0;
      render();
    }

    function sync() {
      const next = visible && !lost && !motion.matches && !document.hidden;
      if (!next && ticking) {
        tween?.progress(1).kill();
        gsap.ticker.remove(tick);
        gsap.ticker.sleep();
      }
      if (next && !ticking) gsap.ticker.add(tick);
      ticking = next;
    }

    function fit() {
      const w = Math.max(1, canvas.clientWidth);
      const h = Math.max(1, canvas.clientHeight);
      renderer.setPixelRatio(Math.min(devicePixelRatio * (w < 600 ? 1 : .91), 2));
      renderer.setSize(w, h, false);
      renderer.getDrawingBufferSize(uniforms.uSize.value);
      render();
    }

    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      lost = true;
      ready = false;
      sync();
    }, options);
    canvas.addEventListener('webglcontextrestored', () => {
      lost = false;
      fit();
      ready = true;
      sync();
    }, options);
    document.addEventListener('visibilitychange', sync, options);
    motion.addEventListener('change', () => {
      sync();
      if (motion.matches) {
        uniforms.uTime.value = .72;
        render();
      }
    }, options);
    const resize = new ResizeObserver(fit);
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(canvas);
    inView.observe(canvas);

    adjust = (step, percent) => {
      tween?.kill();
      const amount = percent / 100;
      if (ticking) tween = gsap.to(settings, { phase: step, feed: amount, duration: .46, ease: 'power3.out' });
      else {
        settings.phase = step;
        settings.feed = amount;
        render();
      }
    };
    fit();
    ready = true;
    sync();

    return () => {
      gsap.context(() => {}).revert();
      events.abort();
      resize.disconnect();
      inView.disconnect();
      tween?.kill();
      gsap.ticker.remove(tick);
      gsap.ticker.sleep();
      plate.dispose();
      steel.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  };

  function choose(step: number) {
    phase = step;
    adjust(step, feed);
  }
</script>

<svelte:head><title>Slug Force · Anvil Type Foundry</title></svelte:head>

<main>
  <header><strong>Anvil Type Foundry</strong><span>Type-casting bench</span></header>
  <section>
    <figure>
      <div class="die">
        <div class="poster" role="img" aria-label="Molten alloy fills a recessed capital A in a dark steel type die" aria-hidden={ready}>
          <b aria-hidden="true">A</b>
        </div>
        <canvas aria-hidden="true" class={{ ready }} {@attach cast}></canvas>
        <span class="stamp" aria-hidden="true">A / 72 PT</span>
      </div>
      <figcaption>Recessed letterform <span>Steel mould · Lead-free type alloy</span></figcaption>
    </figure>
    <div class="bench">
      <h1 aria-label="Slug Force"><span>Slug</span><span>Force</span></h1>
      <p>Cast a capital A in a steel die. Open the inlet, watch the alloy fill the recess, then close the runner to quench the slug.</p>
      <fieldset>
        <legend>Casting phase</legend>
        <div class="steps">
          {#each steps as step, index (step)}
            <button type="button" aria-pressed={index === phase} onclick={() => choose(index)}>{step}</button>
          {/each}
        </div>
      </fieldset>
      <label for="feed">Metal feed <output for="feed">{feed}%</output></label>
      <input id="feed" type="range" min="0" max="100" bind:value={feed}
        oninput={(event) => adjust(phase, event.currentTarget.valueAsNumber)} />
      <p class="readout" aria-live="polite">{notes[phase]}</p>
    </div>
  </section>
</main>

<style>
  main {
    --paper: oklch(77% .185 42);
    --ink: oklch(16% .038 37);
    --line: color-mix(in oklch, var(--ink) 52%, transparent);
    min-height: 100dvh; box-sizing: border-box; padding: 0 clamp(1rem, 3.8vw, 3.5rem) clamp(1rem, 3vw, 3rem);
    font: 500 .72rem/1.35 ui-monospace, monospace; color: var(--ink); background: var(--paper);
  }
  header, figcaption { display: flex; justify-content: space-between; align-items: center; gap: .5rem; }
  header { min-height: 3.25rem; border-bottom: .24rem solid var(--ink); text-transform: uppercase; }
  header strong { font-size: .78rem; }
  header span { text-align: right; }
  section { display: grid; gap: clamp(1.25rem, 3vw, 3rem); padding-top: clamp(1rem, 4vw, 3.1rem); }
  figure { margin: 0; min-width: 0; }
  .die { position: relative; height: clamp(15.5rem, 42dvh, 27rem); isolation: isolate; overflow: hidden; }
  canvas, .poster { position: absolute; inset: 0; width: 100%; height: 100%; }
  canvas { visibility: hidden; }
  canvas.ready { visibility: visible; }
  .poster { display: grid; place-items: center; color: var(--paper); background: oklch(22% .052 38); }
  .poster b { font: 900 clamp(10rem, 40vw, 36rem)/.75 Impact, sans-serif; }
  .stamp {
    position: absolute; top: .65rem; left: .75rem; color: oklch(87% .05 73);
    background: oklch(16% .035 35); padding: .35rem .55rem; pointer-events: none;
  }
  figcaption { min-height: 2.2rem; border-bottom: 1px solid var(--line); font-size: .58rem; }
  h1 {
    display: flex; flex-wrap: wrap; gap: .03em .16em;
    font: 900 clamp(3.1rem, 8.8vw, 11rem)/.88 Impact, 'Arial Black', sans-serif;
    letter-spacing: -.03em; text-transform: uppercase; margin: 0 0 1rem;
  }
  .bench { min-width: 0; }
  .bench > p { max-width: 38ch; margin: 0 0 1rem; font: 550 .93rem/1.42 system-ui, sans-serif; }
  fieldset { margin: 0 0 .85rem; padding: 0; border: 0; min-width: 0; }
  legend { padding: 0 0 .4rem; }
  .steps { display: grid; grid-template-columns: repeat(3, 1fr); }
  button {
    color: var(--ink); background: transparent; border: 1px solid var(--line); min-height: 44px;
    min-width: 44px; font: inherit; cursor: pointer;
  }
  button + button { border-left: 0; }
  button[aria-pressed='true'] { color: var(--paper); background: var(--ink); }
  label { display: flex; justify-content: space-between; align-items: center; }
  input { width: 100%; min-height: 44px; margin: 0; accent-color: var(--ink); }
  button:focus-visible, input:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
  .bench .readout { min-height: 3rem; border-top: 1px solid var(--line); padding-top: .55rem; font: inherit; }
  @media (hover: hover) and (pointer: fine) {
    button:hover:not([aria-pressed='true']) { background: color-mix(in oklch, var(--ink) 16%, var(--paper)); }
  }
  @media (min-width: 768px) {
    section { grid-template-columns: minmax(0, 1.55fr) minmax(0, .8fr); align-items: center; }
    .die { height: clamp(30rem, 69dvh, 42rem); }
    h1 { display: grid; justify-content: start; }
    figcaption { font-size: .66rem; }
  }
  @media (min-width: 1200px) {
    header { min-height: 4.6rem; }
    section { grid-template-columns: minmax(0, 1.8fr) minmax(0, .75fr); }
    .bench { padding-block: 2rem; border-top: .46rem solid var(--ink); border-bottom: .46rem solid var(--ink); }
  }
  @media (prefers-reduced-motion: reduce) { button { transition: none; } }
</style>
