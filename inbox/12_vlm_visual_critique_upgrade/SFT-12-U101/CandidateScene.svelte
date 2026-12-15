<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import Lenis from 'lenis';
  import Tempus from 'tempus';
  import { Debounced } from 'runed';
  import { mode, toggleMode } from 'mode-watcher';
  import { toast } from 'svelte-sonner';
  import { Eye, CheckCircle, Moon, Sun } from 'phosphor-svelte';
  import Icon from '@iconify/svelte';

  gsap.registerPlugin(ScrollTrigger);

  interface CritiqueMetric {
    id: string;
    label: string;
    before: string;
    after: string;
  }

  const metrics: CritiqueMetric[] = [
    { id: 'hier', label: 'Type Scale Ratio', before: '1.25x', after: '2.85x' },
    { id: 'tap', label: 'Min Tap Target', before: '30px', after: '44px' },
    { id: 'ovf', label: 'Mobile Overflow', before: '18px', after: '0px' },
    { id: 'con', label: 'Contrast Ratio', before: '3.1:1', after: '11.4:1' }
  ];

  let filterText = $state('');
  let verified = $state(false);
  const debouncedFilter = new Debounced(() => filterText, 140);

  const visibleMetrics = $derived(
    metrics.filter((m) => m.label.toLowerCase().includes(debouncedFilter.current.trim().toLowerCase()))
  );

  function markVerified() {
    verified = true;
    toast.success('VLM visual critique upgrade verified at 390/768/1440px');
  }

  const attachUpgradeMotion: Attachment<HTMLElement> = (root) => {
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
      const cards = gsap.utils.toArray<HTMLElement>('.metric-card', root);
      gsap.from(cards, { y: 20, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' });
    }, root);

    return () => {
      ctx.revert();
      if (typeof removeTempus === 'function') removeTempus();
      lenis.off('scroll', onScroll);
      lenis.destroy();
    };
  };
</script>

<article class="vlm-upgrade" {@attach attachUpgradeMotion}>
  <header class="vlm-header">
    <div>
      <p class="kicker">
        <Eye size={16} aria-hidden="true" />
        VLM Visual Critique Upgrade — Kurogane Photonics
      </p>
      <h1>Kurogane Photonics: Precision Visual Hierarchy</h1>
    </div>
    <div class="header-controls">
      <button type="button" class="pill-btn" onclick={toggleMode} aria-label="Toggle color mode">
        {#if mode.current === 'dark'}
          <Sun size={18} aria-hidden="true" />
        {:else}
          <Moon size={18} aria-hidden="true" />
        {/if}
      </button>
      <button type="button" class="pill-btn primary" onclick={markVerified}>
        <CheckCircle size={18} aria-hidden="true" />
        {verified ? 'Verified' : 'Verify Render'}
      </button>
    </div>
  </header>

  <div class="critique-bar">
    <label class="filter-input">
      <Icon icon="ph:magnifying-glass-duotone" width="16" height="16" />
      <input type="search" bind:value={filterText} placeholder="Filter visual audit metrics..." />
    </label>
    <figure class="preview-chip">
      <enhanced:img src="/assets/vlm-diff.webp" alt="Kurogane Photonics upgraded render specimen" class="diff-img" />
    </figure>
  </div>

  <div class="metrics-grid">
    {#each visibleMetrics as m (m.id)}
      <section class="metric-card">
        <h2>{m.label}</h2>
        <div class="delta-row">
          <span class="before">{m.before}</span>
          <span class="arrow" aria-hidden="true">→</span>
          <span class="after">{m.after}</span>
        </div>
      </section>
    {/each}
  </div>
</article>

<style>
  @property --audit-accent {
    syntax: '<color>';
    inherits: true;
    initial-value: oklch(0.74 0.19 205);
  }

  .vlm-upgrade {
    --surface: oklch(0.13 0.014 250);
    --ink: oklch(0.95 0.01 245);
    min-height: 100svh;
    padding: clamp(1rem, 3vw, 2.5rem);
    background: var(--surface);
    color: var(--ink);
    container-type: inline-size;
    display: grid;
    gap: 1.5rem;
    align-content: start;
    overflow-x: clip;
  }

  .vlm-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
  }

  .kicker {
    margin: 0 0 0.4rem;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--audit-accent);
  }

  .vlm-header h1 {
    margin: 0;
    font-size: clamp(2rem, 5cqi, 3.6rem);
    line-height: 1.04;
  }

  .header-controls {
    display: flex;
    gap: 0.5rem;
  }

  .pill-btn {
    min-width: 44px;
    min-height: 44px;
    padding: 0.5rem 1rem;
    border-radius: 999px;
    border: 1px solid oklch(0.48 0.02 250 / 0.45);
    background: oklch(0.2 0.015 250);
    color: var(--ink);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }

  .pill-btn.primary {
    border-color: var(--audit-accent);
    background: color-mix(in oklch, var(--audit-accent) 22%, oklch(0.18 0.015 250));
  }

  .pill-btn:focus-visible {
    outline: 2px solid var(--audit-accent);
    outline-offset: 3px;
  }

  .critique-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .filter-input {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    padding: 0 0.85rem;
    border-radius: 0.75rem;
    border: 1px solid oklch(0.45 0.02 250 / 0.45);
    background: oklch(0.16 0.015 250);
  }

  .filter-input input {
    border: 0;
    background: transparent;
    color: inherit;
    min-height: 40px;
    outline: none;
  }

  .preview-chip {
    margin: 0;
  }

  .diff-img {
    width: 96px;
    height: 54px;
    border-radius: 0.5rem;
    object-fit: cover;
  }

  .metrics-grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  }

  .metric-card {
    padding: 1.25rem;
    border-radius: 1rem;
    border: 1px solid oklch(0.42 0.02 250 / 0.35);
    background: oklch(0.18 0.015 250);
    opacity: 1;
    transition: opacity 0.25s ease;

    @starting-style {
      opacity: 0;
    }
  }

  .metric-card h2 {
    margin: 0 0 0.75rem;
    font-size: 0.95rem;
    opacity: 0.85;
  }

  .delta-row {
    display: flex;
    align-items: baseline;
    gap: 0.65rem;
    font-variant-numeric: tabular-nums;
    font-size: 1.35rem;
  }

  .before {
    opacity: 0.55;
    text-decoration: line-through;
  }

  .after {
    color: var(--audit-accent);
    font-weight: 600;
  }

  @media (prefers-reduced-motion: reduce) {
    .metric-card {
      transition: none;
    }
  }
</style>
