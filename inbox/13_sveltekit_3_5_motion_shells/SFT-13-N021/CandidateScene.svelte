<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import { page } from '$app/state';
  import { onNavigate } from '$app/navigation';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  
  import Lenis from 'lenis';
  import Tempus from 'tempus';
  import * as THREE from 'three';
  import { Debounced, PressedKeys } from 'runed';
  import { mode, toggleMode } from 'mode-watcher';
  import { Dialog, Tabs } from 'bits-ui';
  import { toast } from 'svelte-sonner';
  import { Compass, Moon, Sun, ArrowsClockwise, SlidersHorizontal } from 'phosphor-svelte';
  import Icon from '@iconify/svelte';

  gsap.registerPlugin(ScrollTrigger);

  interface ShellRoute {
    slug: string;
    label: string;
    summary: string;
    metric: string;
  }

  const routes: ShellRoute[] = [
    { slug: '/', label: 'Overview', summary: 'Kurogane Photonics primary optical lithography telemetry showcase shell', metric: '60 fps' },
    { slug: '/work', label: 'Systems', summary: 'Persistent motion & ScrollTrigger choreography across route swaps', metric: '0 ms jank' },
    { slug: '/telemetry', label: 'Telemetry', summary: 'Deterministic Tempus + Lenis lifecycle and teardown verification', metric: '100% clean' }
  ];

  let activeRouteIndex = $state(0);
  let searchQuery = $state('');
  let drawerOpen = $state(false);
  let contextLost = $state(false);
  let scrollPercent = $state(0);

  const debouncedQuery = new Debounced(() => searchQuery, 180);
  const keys = new PressedKeys();

  const currentRoute = $derived(routes[activeRouteIndex] ?? routes[0]);
  const filteredRoutes = $derived(
    routes.filter((r) =>
      r.label.toLowerCase().includes(debouncedQuery.current.toLowerCase()) ||
      r.summary.toLowerCase().includes(debouncedQuery.current.toLowerCase())
    )
  );
  const currentPathname = $derived(page?.url?.pathname ?? currentRoute.slug);
  const shortcutActive = $derived(keys.has('Meta') && keys.has('k'));

  onNavigate((navigation) => {
    if (!document.startViewTransition) return;
    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });

  function switchRoute(index: number) {
    const run = () => {
      activeRouteIndex = index;
      toast.success(`Switched shell route to ${routes[index]?.label ?? 'Overview'}`);
    };
    if (typeof document !== 'undefined' && 'startViewTransition' in document && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(run);
    } else {
      run();
    }
  }

  const attachShellMotion: Attachment<HTMLElement> = (root) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return () => {};

    const lenis = new Lenis({ smoothWheel: true, lerp: 0.1, autoRaf: false });
    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const removeTempus = Tempus.add(({ time }) => {
      lenis.raf(time);
      gsap.updateRoot(time / 1000);
    }, { order: 0 });

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.route-card', root);
      gsap.from(cards, { y: 24, opacity: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out' });
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          scrollPercent = Math.round(self.progress * 100);
        }
      });
    }, root);

    return () => {
      ctx.revert();
      if (typeof removeTempus === 'function') removeTempus();
      lenis.off('scroll', onScroll);
      lenis.destroy();
    };
  };
  
  const attachViewport: Attachment<HTMLCanvasElement> = (canvas) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 100);
    camera.position.z = 4.2;
    const geom = new THREE.IcosahedronGeometry(1.15, 2);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uRoute: { value: 0 } },
      vertexShader: 'varying vec3 vNorm; void main() { vNorm = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uTime; uniform float uRoute; varying vec3 vNorm; void main() { float glow = 0.5 + 0.5 * sin(uTime + vNorm.y * 3.0 + uRoute); gl_FragColor = vec4(0.18 + glow * 0.45, 0.55, 0.78, 0.92); }'
    });
    const mesh = new THREE.Mesh(geom, mat);
    scene.add(mesh);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    canvas.addEventListener('webglcontextlost', onContextLost, false);
    canvas.addEventListener('webglcontextrestored', onContextRestored, false);

    const resize = () => {
      const w = canvas.clientWidth || 640;
      const h = canvas.clientHeight || 360;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const removeRaf = Tempus.add(({ time }) => {
      if (reduced || contextLost) return;
      mat.uniforms.uTime.value = time * 0.001;
      mat.uniforms.uRoute.value = activeRouteIndex;
      mesh.rotation.y = time * 0.00045 + activeRouteIndex * 0.6;
      mesh.rotation.x = time * 0.00025;
      renderer.render(scene, camera);
    }, { order: 1 });

    return () => {
      if (typeof removeRaf === 'function') removeRaf();
      ro.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      geom.dispose();
      mat.dispose();
      renderer.dispose();
    };
  };
</script>

<div class="kit-shell" data-arch="persistent_three_camera_flight_shell" data-shortcut={shortcutActive} {@attach attachShellMotion}>
  <header class="shell-bar">
    <div class="brand-lockup">
      <Compass size={22} weight="duotone" aria-hidden="true" />
      <div>
        <p class="eyebrow">Kurogane Photonics</p>
        <p class="route-path">{currentPathname} — {scrollPercent}%</p>
      </div>
    </div>

    <nav class="route-nav" aria-label="Primary shell navigation">
      {#each routes as route, idx (route.slug)}
        <button
          type="button"
          class="nav-pill"
          class:is-active={idx === activeRouteIndex}
          onclick={() => switchRoute(idx)}
        >
          {route.label}
        </button>
      {/each}
    </nav>

    <div class="shell-actions">
      <button type="button" class="icon-btn" aria-label="Toggle color mode" onclick={toggleMode}>
        {#if mode.current === 'dark'}
          <Sun size={18} aria-hidden="true" />
        {:else}
          <Moon size={18} aria-hidden="true" />
        {/if}
      </button>

      <Dialog.Root bind:open={drawerOpen}>
        <Dialog.Trigger class="icon-btn" aria-label="Open shell diagnostics">
          <SlidersHorizontal size={18} aria-hidden="true" />
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay class="sheet-overlay" />
          <Dialog.Content class="sheet-panel">
            <Dialog.Title class="sheet-title">Kurogane Photonics Shell Inspector</Dialog.Title>
            <Dialog.Description class="sheet-desc">
              SvelteKit 3.5.2 persistent motion shell (persistent_three_camera_flight_shell) with Tempus + Lenis + GSAP cleanup.
            </Dialog.Description>
            <label class="search-field">
              <span>Filter routes</span>
              <input type="search" bind:value={searchQuery} placeholder="Filter routes..." />
            </label>
            <div class="sheet-list">
              {#each filteredRoutes as item (item.slug)}
                <div class="sheet-row">
                  <span>{item.label}</span>
                  <span>{item.metric}</span>
                </div>
              {/each}
            </div>
            <Dialog.Close class="close-btn">Close</Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  </header>

  <main class="shell-main">
    <section class="hero-panel">
      <div class="hero-copy">
        <span class="kicker">
          <Icon icon="ph:sparkle-duotone" width="16" height="16" />
          SvelteKit 3.5.2 Motion Shell
        </span>
        <h1>{currentRoute.label}: Kurogane Photonics</h1>
        <p>{currentRoute.summary}</p>
        <div class="hero-cta">
          <button type="button" class="primary-btn" onclick={() => switchRoute((activeRouteIndex + 1) % routes.length)}>
            <ArrowsClockwise size={18} aria-hidden="true" />
            Next Route Transition
          </button>
        </div>
      </div>

      <figure class="hero-media">
        <enhanced:img src="/assets/specimen.webp" alt="Kurogane Photonics optical lithography telemetry preview" class="specimen-img" />
      </figure>
    </section>
    
    <div class="stage-viewport">
      {#if contextLost}
        <div class="fallback-banner" role="status">WebGL context paused — accessible fallback active.</div>
      {:else}
        <canvas class="persistent-canvas" aria-label="Kurogane Photonics persistent WebGL route canvas" {@attach attachViewport}></canvas>
      {/if}
    </div>

    <Tabs.Root value={currentRoute.slug} class="route-tabs">
      <Tabs.List class="tabs-list">
        {#each routes as r, idx (r.slug)}
          <Tabs.Trigger value={r.slug} class="tab-trigger" onclick={() => switchRoute(idx)}>
            {r.label}
          </Tabs.Trigger>
        {/each}
      </Tabs.List>
      {#each routes as r (r.slug)}
        <Tabs.Content value={r.slug} class="route-card">
          <h2>{r.label}</h2>
          <p>{r.summary}</p>
          <span class="metric-pill">{r.metric}</span>
        </Tabs.Content>
      {/each}
    </Tabs.Root>
  </main>
</div>

<style>
  @property --shell-glow {
    syntax: '<percentage>';
    inherits: false;
    initial-value: 18%;
  }

  .kit-shell {
    --accent: oklch(0.74 0.19 205);
    --surface: oklch(0.13 0.014 250);
    --ink: oklch(0.95 0.01 245);
    min-height: 100svh;
    background: radial-gradient(circle at 18% var(--shell-glow), color-mix(in oklch, var(--accent) 18%, transparent), transparent 55%), var(--surface);
    color: var(--ink);
    container-type: inline-size;
    padding: clamp(1rem, 3vw, 2.5rem);
    display: grid;
    gap: 1.5rem;
  }

  .shell-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.75rem 1rem;
    border-radius: 1rem;
    border: 1px solid oklch(0.45 0.02 250 / 0.35);
    background: oklch(0.18 0.015 250 / 0.75);
    backdrop-filter: blur(12px);
  }

  .brand-lockup {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .eyebrow {
    margin: 0;
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent);
  }

  .route-path {
    margin: 0;
    font-size: 0.78rem;
    font-variant-numeric: tabular-nums;
    opacity: 0.78;
  }

  .route-nav,
  .shell-actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .nav-pill,
  .icon-btn,
  .primary-btn,
  :global(.close-btn),
  :global(.tab-trigger) {
    min-width: 44px;
    min-height: 44px;
    padding: 0.5rem 1rem;
    border-radius: 999px;
    border: 1px solid oklch(0.5 0.02 250 / 0.4);
    background: oklch(0.2 0.015 250);
    color: var(--ink);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    transition: transform 0.2s ease, border-color 0.2s ease;
  }

  .nav-pill.is-active,
  .primary-btn {
    border-color: var(--accent);
    background: color-mix(in oklch, var(--accent) 22%, oklch(0.18 0.015 250));
  }

  .shell-main {
    display: grid;
    gap: 1.5rem;
  }

  .hero-panel {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: 1fr;
    align-items: center;
  }

  @container (min-width: 48rem) {
    .hero-panel {
      grid-template-columns: 1.2fr 0.8fr;
    }
  }

  .hero-copy h1 {
    margin: 0.5rem 0;
    font-size: clamp(1.9rem, 4.5cqi, 3.4rem);
    line-height: 1.05;
  }

  .kicker {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.8rem;
    color: var(--accent);
  }

  .hero-media {
    margin: 0;
    border-radius: 1rem;
    overflow: hidden;
    border: 1px solid oklch(0.42 0.02 250 / 0.35);
  }

  .specimen-img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 10;
    object-fit: cover;
  }
  
  .stage-viewport {
    position: relative;
    border-radius: 1rem;
    overflow: hidden;
    border: 1px solid oklch(0.45 0.02 250 / 0.35);
    min-height: 260px;
  }

  .persistent-canvas {
    display: block;
    width: 100%;
    height: 300px;
  }

  .fallback-banner {
    padding: 2rem;
    text-align: center;
  }

  :global(.sheet-overlay) {
    position: fixed;
    inset: 0;
    background: oklch(0.08 0.01 250 / 0.65);
  }

  :global(.sheet-panel) {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: min(92vw, 32rem);
    padding: 1.5rem;
    border-radius: 1rem;
    background: oklch(0.17 0.015 250);
    color: oklch(0.95 0.01 250);
    border: 1px solid oklch(0.45 0.02 250 / 0.45);
    display: grid;
    gap: 1rem;
    opacity: 1;
    transition: opacity 0.25s ease, transform 0.25s ease;

    @starting-style {
      opacity: 0;
      transform: translate(-50%, -46%);
    }
  }

  .search-field {
    display: grid;
    gap: 0.4rem;
  }

  .search-field input {
    min-height: 44px;
    padding: 0.5rem 0.75rem;
    border-radius: 0.5rem;
    border: 1px solid oklch(0.45 0.02 250 / 0.45);
    background: oklch(0.12 0.015 250);
    color: inherit;
  }

  .sheet-list {
    display: grid;
    gap: 0.5rem;
  }

  .sheet-row {
    display: flex;
    justify-content: space-between;
    padding: 0.5rem 0.75rem;
    border-radius: 0.5rem;
    background: oklch(0.22 0.015 250);
  }

  :global(.tabs-list) {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
  }

  :global(.route-card) {
    padding: 1.25rem;
    border-radius: 1rem;
    border: 1px solid oklch(0.42 0.02 250 / 0.35);
    background: oklch(0.18 0.015 250);
  }

  .metric-pill {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    background: color-mix(in oklch, var(--accent) 22%, transparent);
    color: var(--accent);
    font-size: 0.8rem;
  }

  @media (prefers-reduced-motion: reduce) {
    .nav-pill,
    .icon-btn,
    .primary-btn,
    :global(.sheet-panel) {
      transition: none;
    }
  }
</style>
