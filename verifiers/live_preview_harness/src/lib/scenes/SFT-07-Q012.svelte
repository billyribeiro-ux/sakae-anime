<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  const PLATES = [
    { no: '01', title: 'Limmatquai, 07:14', author: 'E. Widmer', lens: '80MM f/2.8', film: 'ILFORD HP5', seed: 3, accent: 62 },
    { no: '02', title: 'Hardbrücke, 18:02', author: 'H. Aebischer', lens: '35MM f/5.6', film: 'KODAK TRI-X', seed: 7, accent: 28 },
    { no: '03', title: 'Sihlpost, 12:40', author: 'M. Ott', lens: '50MM f/4', film: 'FUJI NEOPAN', seed: 11, accent: 80 },
    { no: '04', title: 'Bellevue, 23:55', author: 'S. Brüngger', lens: '28MM f/8', film: 'ILFORD DELTA', seed: 17, accent: 44 }
  ];
  let plate = $state(0);
  let stage: HTMLDivElement | null = $state(null);
  let blurTop: HTMLDivElement | null = $state(null);
  let blurBot: HTMLDivElement | null = $state(null);
  let focusC = $state(50);
  let focusB = $state(0);
  let reduced = false;
  const focus = { c: 50, b: 0 };
  const p = $derived(PLATES[plate]);
  const towers = $derived.by(() => {
    const out: { x: number; w: number; h: number }[] = [];
    for (let i = 0; i < 14; i++) {
      const r = Math.abs(Math.sin(p.seed * 13.7 + i * 7.3));
      out.push({ x: i * 7.2, w: 5.4 + r * 1.6, h: 12 + r * 28 });
    }
    return out;
  });
  const backTowers = $derived.by(() => {
    const out: { x: number; w: number; h: number }[] = [];
    for (let i = 0; i < 11; i++) {
      const r = Math.abs(Math.sin(p.seed * 5.1 + i * 11.9));
      out.push({ x: i * 9.4 - 2, w: 7 + r * 2, h: 8 + r * 18 });
    }
    return out;
  });

  function applyFocus() {
    const top = Math.max(0, focus.c - focus.b / 2);
    const bot = Math.min(100, focus.c + focus.b / 2);
    if (focus.b < 0.5) {
      if (blurTop) blurTop.style.clipPath = 'inset(0 0 100% 0)';
      if (blurBot) blurBot.style.clipPath = 'inset(100% 0 0 0)';
    } else {
      if (blurTop) blurTop.style.clipPath = `inset(0 0 ${100 - top}% 0)`;
      if (blurBot) blurBot.style.clipPath = `inset(${bot}% 0 0 0)`;
    }
    focusC = Math.round(focus.c);
    focusB = Math.round(focus.b);
  }

  const annual: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    applyFocus();
    const cTo = gsap.quickTo(focus, 'c', { duration: 0.45, ease: 'power3.out', onUpdate: applyFocus });
    const bTo = gsap.quickTo(focus, 'b', { duration: 0.6, ease: 'power2.out', onUpdate: applyFocus });
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    let pressing = false;
    let pinned = false;
    const yOf = (e: PointerEvent) => {
      if (!stage) return 50;
      const r = stage.getBoundingClientRect();
      return Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100));
    };
    stage?.addEventListener('pointerenter', (e) => { if (fine.matches && !reduced) { bTo(34); cTo(yOf(e)); } }, { signal: events.signal });
    stage?.addEventListener('pointermove', (e) => { if ((fine.matches || pressing) && !reduced) cTo(yOf(e)); }, { signal: events.signal });
    stage?.addEventListener('pointerleave', () => { if (fine.matches && !pinned) bTo(0); }, { signal: events.signal });
    stage?.addEventListener('pointerdown', (e) => {
      pressing = true;
      if (!fine.matches && !reduced) { pinned = !pinned; bTo(pinned ? 34 : 0); cTo(yOf(e)); }
    }, { signal: events.signal });
    window.addEventListener('pointerup', () => { pressing = false; }, { signal: events.signal });
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 22, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      gsap.fromTo('[data-tram]', { x: -40 }, { x: 300, duration: 9, ease: 'none', repeat: -1, yoyo: true });
      gsap.to('[data-signal]', { opacity: 0.2, duration: 0.9, ease: 'steps(1)', repeat: -1, yoyo: true });
    }, root);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    return () => {
      events.abort();
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="annual" {@attach annual}>
  <header class="mast" data-enter>
    <div><strong>KONTUR&nbsp;ANNUAL</strong><span>FOTOGRAFIE / PHOTOGRAPHIES · ZÜRICH 2026</span></div>
    <div class="issue"><span>NR. 12</span><span>CHF 38</span></div>
  </header>
  <i class="rule" data-enter aria-hidden="true"></i>

  <div class="spread">
    <section class="plate-wrap" aria-label="Photographic plate with tilt-shift focus band">
      <div class="stage" bind:this={stage}>
        {#snippet art()}
          <svg viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true">
            <rect x="0" y="0" width="100" height="70" fill="oklch(95% 0.008 90)"/>
            <rect x="0" y="52" width="100" height="18" fill="oklch(78% 0.02 230)"/>
            {#each backTowers as t}
              <rect x={t.x} y={52 - t.h} width={t.w} height={t.h} fill="oklch(62% 0.015 260)" opacity="0.55"/>
            {/each}
            {#each towers as t}
              <rect x={t.x} y={52 - t.h} width={t.w} height={t.h} fill="oklch(24% 0.015 260)"/>
              <rect x={t.x + 0.8} y={52 - t.h + 2} width={t.w - 1.6} height={t.h - 4} fill="oklch(38% 0.015 260)" opacity="0.5"/>
              <rect x={t.x + t.w * 0.3} y={52 - t.h + 4} width="0.9" height="0.9" fill="oklch(95% 0.008 90)" opacity="0.7"/>
              <rect x={t.x + t.w * 0.6} y={52 - t.h + 8} width="0.9" height="0.9" fill="oklch(95% 0.008 90)" opacity="0.5"/>
            {/each}
            <g stroke="oklch(17% 0.012 260)" stroke-width="0.5" fill="none">
              <line x1="86" y1="16" x2="86" y2="52"/>
              <line x1="76" y1="16" x2="97" y2="16"/>
              <line x1="79" y1="16" x2="79" y2="28"/>
            </g>
            <rect x="78" y="28" width="2" height="1.6" fill="var(--red)"/>
            <rect x={p.accent} y="30" width="4" height="22" fill="var(--red)"/>
            <line x1="0" y1="52" x2="100" y2="52" stroke="oklch(17% 0.012 260)" stroke-width="0.5"/>
            <line x1="0" y1="58" x2="100" y2="58" stroke="oklch(17% 0.012 260)" stroke-width="0.3"/>
            <g data-tram><rect x="8" y="55.4" width="7" height="2.4" fill="var(--red)"/><circle cx="10" cy="58.2" r="0.7" fill="oklch(17% 0.012 260)"/><circle cx="13" cy="58.2" r="0.7" fill="oklch(17% 0.012 260)"/></g>
            <circle data-signal cx="92" cy="26" r="1.1" fill="var(--red)"/>
            <line x1="92" y1="27" x2="92" y2="52" stroke="oklch(17% 0.012 260)" stroke-width="0.4"/>
          </svg>
        {/snippet}
        <div class="layer sharp">{@render art()}</div>
        <div class="layer blur" bind:this={blurTop}>{@render art()}</div>
        <div class="layer blur" bind:this={blurBot}>{@render art()}</div>
        <span class="band" style:top={`${focusC - focusB / 2}%`} style:height={`${focusB}%`} style:opacity={focusB > 0 ? 1 : 0} aria-hidden="true"></span>
        <span class="plate-no">TAF. {p.no}</span>
      </div>
      <footer class="caption" data-enter>
        <b>{p.title}</b>
        <span>{p.author} · {p.lens} · {p.film}</span>
      </footer>
    </section>

    <aside class="index" aria-label="Plate index and focus">
      <h2 data-enter>TAFELN / PLATES</h2>
      {#each PLATES as pl, i (pl.no)}
        <button type="button" class:sel={plate === i} aria-pressed={plate === i} data-enter onclick={() => (plate = i)}>
          <b>{pl.no}</b><span>{pl.title}<em>{pl.author}</em></span>
        </button>
      {/each}
      <div class="focusbox" data-enter aria-label="Focus band readout">
        <h3>SCHÄRFE / FOCUS</h3>
        <div><span>BAND CENTRE</span><b>{focusC}%</b></div>
        <div><span>BAND WIDTH</span><b>{focusB}%</b></div>
        <i class="focusmeter" aria-hidden="true"><i style:transform={`scaleX(${focusB / 34})`}></i></i>
      </div>
      <p class="hint" data-enter>ZEIGER ÜBER DIE TAFEL = MINIATUR-WELT: DIE SCHÄRFE WANDELT MIT DEM POINTER. TOUCH: TIPPEN UND ZIEHEN.</p>
      <div class="tech" data-enter>
        <h3>TECHNIK</h3>
        <ol>
          <li>VIEW CAMERA 4×5</li>
          <li>SCHNEIDER 80/2.8</li>
          <li>SHIFT ±12 MM</li>
          <li>SCAN 4000 DPI</li>
        </ol>
      </div>
    </aside>
  </div>

  <i class="rule" data-enter aria-hidden="true"></i>
  <footer class="colophon" data-enter>
    <span>SATZ: AKZIDENZ GROTESK · RASTER 12/8</span>
    <span class="sig" aria-hidden="true"></span>
    <span>SCHÄRFE {focusB}% · KONTUR VERLAG ZÜRICH</span>
  </footer>
</main>

<style>
  .annual {
    --paper: oklch(96% 0.008 90);
    --ink: oklch(17% 0.012 260);
    --red: oklch(55% 0.22 27);
    --dim: oklch(45% 0.015 260);
    --hair: oklch(17% 0.012 260 / 0.25);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto auto 1fr auto auto;
    overflow-x: clip;
    background: var(--paper);
    color: var(--ink);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.45 Arial, Helvetica, sans-serif;
  }
  .mast { display: flex; flex-wrap: wrap; gap: 0.4rem 1.5rem; align-items: baseline; justify-content: space-between; padding: 0.8rem 1rem 0.6rem; }
  .mast strong { font: 900 clamp(1.5rem, 3vw, 2.5rem) / 1 Arial, sans-serif; letter-spacing: -0.03em; }
  .mast span { display: block; font-size: 0.56rem; letter-spacing: 0.3em; color: var(--dim); margin-top: 0.25rem; }
  .issue { display: flex; gap: 1rem; font-size: 0.6rem; letter-spacing: 0.18em; }
  .rule { display: block; height: 3px; background: var(--ink); margin: 0 1rem; }
  .spread { min-height: 0; display: flex; flex-direction: column; gap: 0.9rem; padding: 0.9rem 1rem; }
  .plate-wrap { flex: none; display: flex; flex-direction: column; gap: 0.5rem; min-height: 0; }
  .stage { position: relative; height: 46dvh; min-height: 260px; overflow: hidden; border: 2px solid var(--ink); cursor: crosshair; touch-action: none; }
  .layer { position: absolute; inset: 0; }
  .layer svg { width: 100%; height: 100%; display: block; }
  .layer.blur { filter: blur(5px) saturate(1.15); }
  .band { position: absolute; left: 0; right: 0; border-top: 1px solid oklch(55% 0.22 27 / 0.7); border-bottom: 1px solid oklch(55% 0.22 27 / 0.7); pointer-events: none; }
  .plate-no { position: absolute; left: 0.6rem; top: 0.5rem; font-size: 0.54rem; letter-spacing: 0.24em; color: var(--red); background: oklch(96% 0.008 90 / 0.85); padding: 0.1rem 0.4rem; }
  .caption { display: flex; flex-wrap: wrap; gap: 0.2rem 1rem; justify-content: space-between; border-top: 1px solid var(--hair); padding-top: 0.45rem; font-size: 0.62rem; letter-spacing: 0.12em; }
  .caption b { font-weight: 900; }
  .caption span { color: var(--dim); }
  .index { flex: none; display: flex; flex-direction: column; gap: 0.5rem; min-height: 0; }
  .index h2 { margin: 0; font: 700 0.6rem Arial, sans-serif; letter-spacing: 0.3em; color: var(--red); }
  .index button { display: grid; grid-template-columns: 2.2rem 1fr; gap: 0.7rem; align-items: center; min-height: 56px; padding: 0.4rem 0.5rem; border: 0; border-top: 1px solid var(--hair); background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .index button:last-of-type { border-bottom: 1px solid var(--hair); }
  .index b { font: 900 1.15rem Arial, sans-serif; color: var(--red); }
  .index span { font: 700 0.9rem Arial, sans-serif; }
  .index em { display: block; font-style: normal; font-weight: 400; font-size: 0.6rem; letter-spacing: 0.12em; color: var(--dim); margin-top: 0.15rem; }
  .index button.sel { background: var(--ink); color: var(--paper); }
  .index button.sel em { color: oklch(96% 0.008 90 / 0.7); }
  .focusbox { border: 2px solid var(--ink); padding: 0.6rem; display: grid; gap: 0.35rem; }
  .focusbox h3, .tech h3 { margin: 0; font: 700 0.56rem Arial, sans-serif; letter-spacing: 0.28em; color: var(--red); }
  .focusbox div { display: flex; justify-content: space-between; font-size: 0.6rem; letter-spacing: 0.16em; }
  .focusbox b { font: 900 0.95rem Arial, sans-serif; }
  .focusmeter { height: 5px; background: oklch(17% 0.012 260 / 0.15); }
  .focusmeter > i { display: block; height: 100%; background: var(--red); transform-origin: left; }
  .hint { margin: 0; font-size: 0.54rem; letter-spacing: 0.16em; color: var(--dim); }
  .tech { margin-top: auto; border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .tech ol { list-style: none; margin: 0.4rem 0 0; padding: 0; display: grid; gap: 0.3rem; font-size: 0.6rem; letter-spacing: 0.14em; color: var(--dim); }
  .colophon { display: flex; flex-wrap: wrap; gap: 0.4rem 1.2rem; align-items: center; justify-content: space-between; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); font-size: 0.54rem; letter-spacing: 0.2em; color: var(--dim); }
  .sig { width: 8px; height: 8px; background: var(--red); }
  @media (min-width: 768px) {
    .spread { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); }
    .stage { height: auto; min-height: 0; flex: 1; }
    .plate-wrap { min-height: 0; }
    .index { overflow-y: auto; }
    .index button { flex: 1; }
  }
  @media (min-width: 1200px) {
    .spread { grid-template-columns: minmax(0, 1fr) 360px; padding: 1.2rem 1.4rem; gap: 1.4rem; }
  }
  @media (hover: hover) and (pointer: fine) {
    .index button:hover:not(.sel) { background: oklch(17% 0.012 260 / 0.07); }
  }
  @media (prefers-reduced-motion: reduce) {
    .layer.blur { display: none; }
    .band { display: none; }
  }
</style>