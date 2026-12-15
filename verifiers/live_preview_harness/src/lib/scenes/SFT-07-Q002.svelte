<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  type Article = { no: string; title: string; author: string; pages: string; tag: string };
  const ARTICLES: Article[] = [
    { no: '01', title: 'Der Raster als Programm', author: 'E. Widmer', pages: '12–19', tag: 'GRID' },
    { no: '02', title: 'Typographie ohne Fussnoten', author: 'H. Aebischer', pages: '20–27', tag: 'TYPE' },
    { no: '03', title: 'Farbe als Information', author: 'M. Ott', pages: '28–33', tag: 'COLOR' },
    { no: '04', title: 'Weissraum / White Space', author: 'S. Brüngger', pages: '34–41', tag: 'SPACE' },
    { no: '05', title: 'Plakatwand Zürich', author: 'R. Keller', pages: '42–50', tag: 'POSTER' }
  ];
  let active = $state<number | null>(null);
  let pinned = $state<number | null>(null);
  let left: HTMLDivElement | null = $state(null);
  let right: HTMLDivElement | null = $state(null);
  let stage: HTMLDivElement | null = $state(null);
  let reduced = false;
  const shown = $derived(pinned ?? active ?? 0);
  const isOpen = $derived((pinned ?? active) !== null);
  const caption = $derived(isOpen ? ARTICLES[shown] : null);

  function curtain(open: boolean) {
    if (!left || !right || !stage) return;
    if (reduced) {
      gsap.set(left, { xPercent: open ? -101 : 0 });
      gsap.set(right, { xPercent: open ? 101 : 0 });
      gsap.set(stage, { scale: 1 });
      return;
    }
    gsap.to(left, { xPercent: open ? -101 : 0, duration: 0.7, ease: 'power4.inOut', overwrite: 'auto' });
    gsap.to(right, { xPercent: open ? 101 : 0, duration: 0.7, ease: 'power4.inOut', overwrite: 'auto' });
    if (open) gsap.fromTo(stage, { scale: 1.06 }, { scale: 1, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
  }
  function reveal(i: number) { active = i; curtain(true); }
  function conceal() { active = null; if (pinned === null) curtain(false); }
  function toggle(i: number) {
    if (pinned === i) { pinned = null; active = null; curtain(false); }
    else { pinned = i; active = i; curtain(true); }
  }

  const press: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-row]', { y: 22, duration: 0.5, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      gsap.from('[data-rule]', { scaleX: 0, transformOrigin: '0 50%', duration: 0.8, ease: 'power4.inOut', stagger: 0.1, clearProps: 'transform' });
      gsap.to('[data-cursor]', { opacity: 0, duration: 0.7, ease: 'steps(1)', repeat: -1, yoyo: true });
      gsap.to('[data-reg]', { rotation: 360, transformOrigin: '50% 50%', duration: 24, ease: 'none', repeat: -1 });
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

<main class="journal" {@attach press}>
  <header class="masthead">
    <div class="mast-left">
      <strong>RASTER&nbsp;NEUE</strong>
      <span>INTERNATIONALE ZEITSCHRIFT FÜR GESTALTUNG</span>
    </div>
    <div class="mast-right">
      <span>NR. 47</span><span>DEZEMBER 2026</span><span>CHF 24 / EUR 22</span>
    </div>
  </header>
  <i class="rule" data-rule aria-hidden="true"></i>

  <div class="spread">
    <nav class="index" aria-label="Article index" onmouseleave={conceal}>
      <h2 data-row>INHALT / SOMMAIRE / CONTENTS</h2>
      {#each ARTICLES as a, i (a.no)}
        <button
          type="button"
          class="row"
          class:on={shown === i && isOpen}
          data-row
          aria-pressed={pinned === i}
          onmouseenter={() => reveal(i)}
          onfocus={() => reveal(i)}
          onblur={conceal}
          onclick={() => toggle(i)}
        >
          <b>{a.no}</b>
          <span class="t">{a.title}<em>{a.author}</em></span>
          <span class="p">{a.pages}</span>
          <span class="tag">{a.tag}</span>
        </button>
      {/each}
      <p class="hint" data-row>ZEIGER AUF ZEILE = VORHANG ÖFFNET · KLICK = FIXIERT · TOUCH: TIPPEN</p>
    </nav>

    <section class="stage-wrap" aria-label="Article plate">
      <div class="stage" bind:this={stage}>
        <div class="plate" class:on={shown === 0} aria-hidden="true">
          <svg viewBox="0 0 400 300"><g fill="none" stroke="currentColor" stroke-width="1">{#each Array(8) as _, r}{#each Array(10) as _, c}<rect x={20 + c * 36} y={20 + r * 32} width="28" height="24"/>{/each}{/each}</g><rect x="164" y="116" width="28" height="24" fill="var(--red)" stroke="none"/><rect x="236" y="180" width="28" height="24" fill="currentColor" stroke="none"/></svg>
          <span class="plate-no">FIG. 1 — RASTER 10×8</span>
        </div>
        <div class="plate" class:on={shown === 1} aria-hidden="true">
          <svg viewBox="0 0 400 300"><text x="24" y="212" font-family="Arial, Helvetica, sans-serif" font-size="190" font-weight="700" fill="currentColor">Aa</text><line x1="24" y1="238" x2="376" y2="238" stroke="var(--red)" stroke-width="3"/><line x1="24" y1="60" x2="376" y2="60" stroke="currentColor" stroke-width="1"/><text x="24" y="48" font-family="monospace" font-size="12" fill="currentColor">VERSALIEN / VERSALHÖHE 190 PT</text></svg>
          <span class="plate-no">FIG. 2 — VERSAL</span>
        </div>
        <div class="plate" class:on={shown === 2} aria-hidden="true">
          <svg viewBox="0 0 400 300"><rect x="40" y="30" width="70" height="240" fill="currentColor"/><rect x="130" y="30" width="70" height="160" fill="var(--red)"/><rect x="220" y="30" width="70" height="100" fill="none" stroke="currentColor" stroke-width="2"/><rect x="310" y="30" width="50" height="240" fill="currentColor" opacity="0.25"/><line x1="40" y1="284" x2="360" y2="284" stroke="currentColor" stroke-width="1"/></svg>
          <span class="plate-no">FIG. 3 — WERTSKALA</span>
        </div>
        <div class="plate" class:on={shown === 3} aria-hidden="true">
          <svg viewBox="0 0 400 300"><circle cx="290" cy="90" r="46" fill="none" stroke="currentColor" stroke-width="2"/><line x1="40" y1="200" x2="240" y2="200" stroke="currentColor" stroke-width="1"/><line x1="40" y1="216" x2="180" y2="216" stroke="currentColor" stroke-width="1"/><rect x="40" y="60" width="14" height="14" fill="var(--red)"/></svg>
          <span class="plate-no">FIG. 4 — WEISSRAUM</span>
        </div>
        <div class="plate" class:on={shown === 4} aria-hidden="true">
          <svg viewBox="0 0 400 300"><g stroke="none"><rect x="-40" y="150" width="500" height="34" fill="currentColor" transform="rotate(-18 200 150)"/><rect x="-40" y="200" width="500" height="34" fill="var(--red)" transform="rotate(-18 200 150)"/><rect x="-40" y="250" width="500" height="34" fill="currentColor" opacity="0.3" transform="rotate(-18 200 150)"/></g><circle cx="330" cy="60" r="26" fill="none" stroke="currentColor" stroke-width="2"/></svg>
          <span class="plate-no">FIG. 5 — PLAKATWAND</span>
        </div>
        <div class="curtain half-l" bind:this={left} aria-hidden="true"><span>R</span></div>
        <div class="curtain half-r" bind:this={right} aria-hidden="true"><span>N</span></div>
      </div>
      <footer class="caption">
        {#if caption}
          <b>{caption.no} · {caption.title}</b>
          <span>{caption.author} · SEITE {caption.pages}</span>
        {:else}
          <b>PLATE CLOSED</b>
          <span>HOVER A ROW TO SPLIT THE CURTAIN</span>
        {/if}
      </footer>
    </section>
  </div>

  <i class="rule" data-rule aria-hidden="true"></i>
  <footer class="colophon">
    <span>SATZ: HELVETIKA NEUE · RASTER: 12 SPALTEN / 8 PT</span>
    <span class="setzerei">SETZEREI AKTIV<i data-cursor aria-hidden="true"></i></span>
    <svg data-reg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1"/><path d="M12 0v24M0 12h24" stroke="currentColor" stroke-width="1"/></svg>
    <span>DRUCK: ZÜRICH · AUFLAGE 4'800</span>
  </footer>
</main>

<style>
  .journal {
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
  .masthead { display: flex; flex-wrap: wrap; gap: 0.4rem 1.5rem; align-items: baseline; justify-content: space-between; padding: 0.8rem 1rem 0.6rem; }
  .mast-left strong { font: 900 clamp(1.5rem, 3vw, 2.5rem) / 1 Arial, Helvetica, sans-serif; letter-spacing: -0.03em; }
  .mast-left span { display: block; font-size: 0.56rem; letter-spacing: 0.3em; color: var(--dim); margin-top: 0.25rem; }
  .mast-right { display: flex; gap: 1rem; font-size: 0.6rem; letter-spacing: 0.18em; }
  .rule { display: block; height: 3px; background: var(--ink); margin: 0 1rem; }
  .spread { min-height: 0; display: grid; grid-template-columns: 1fr; grid-template-rows: auto 1fr; gap: 0.9rem; padding: 0.9rem 1rem; }
  .index { display: flex; flex-direction: column; min-height: 0; }
  .index h2 { margin: 0 0 0.5rem; font: 700 0.6rem / 1 Arial, sans-serif; letter-spacing: 0.3em; color: var(--red); }
  .row { display: grid; grid-template-columns: 2.2rem 1fr auto; grid-template-areas: 'no t p' 'no tag p'; gap: 0.1rem 0.7rem; align-items: center; min-height: 56px; padding: 0.45rem 0.5rem; border: 0; border-top: 1px solid var(--hair); background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .row:last-of-type { border-bottom: 1px solid var(--hair); }
  .row b { grid-area: no; font: 900 1.15rem / 1 Arial, sans-serif; color: var(--red); }
  .row .t { grid-area: t; font: 700 clamp(0.86rem, 1.3vw, 1.12rem) / 1.2 Arial, sans-serif; letter-spacing: -0.01em; }
  .row .t em { display: block; font-style: normal; font-weight: 400; font-size: 0.62rem; letter-spacing: 0.12em; color: var(--dim); margin-top: 0.15rem; }
  .row .p { grid-area: p; font-size: 0.66rem; letter-spacing: 0.1em; }
  .row .tag { grid-area: tag; justify-self: start; font-size: 0.52rem; letter-spacing: 0.24em; border: 1px solid var(--hair); padding: 0.1rem 0.4rem; color: var(--dim); }
  .row.on { background: var(--ink); color: var(--paper); }
  .row.on .t em, .row.on .tag { color: oklch(96% 0.008 90 / 0.7); }
  .row.on .tag { border-color: oklch(96% 0.008 90 / 0.4); }
  .hint { margin: auto 0 0; padding: 0.6rem 0 0.6rem; font-size: 0.5rem; letter-spacing: 0.12em; color: var(--dim); }
  .stage-wrap { min-height: 0; display: grid; grid-template-rows: 1fr auto; gap: 0.5rem; }
  .stage { position: relative; min-height: 220px; overflow: hidden; border: 2px solid var(--ink); background: var(--paper); }
  .plate { position: absolute; inset: 0; display: grid; place-items: center; opacity: 0; transition: opacity 0.25s linear; color: var(--ink); padding: 0.8rem; }
  .plate.on { opacity: 1; }
  .plate svg { width: 100%; height: 100%; max-height: 46dvh; }
  .plate-no { position: absolute; left: 0.7rem; bottom: 0.5rem; font-size: 0.54rem; letter-spacing: 0.24em; color: var(--dim); }
  .curtain { position: absolute; top: 0; bottom: 0; width: 50.5%; background: var(--ink); color: var(--paper); display: grid; place-items: center; }
  .curtain span { font: 900 clamp(3rem, 9vw, 7rem) / 1 Arial, sans-serif; letter-spacing: -0.04em; opacity: 0.9; }
  .half-l { left: 0; border-right: 2px solid var(--red); background-image: repeating-linear-gradient(-45deg, oklch(96% 0.008 90 / 0.06) 0 2px, transparent 2px 10px); }
  .half-r { right: 0; border-left: 2px solid var(--red); background-image: repeating-linear-gradient(45deg, oklch(96% 0.008 90 / 0.06) 0 2px, transparent 2px 10px); }
  .caption { display: flex; flex-wrap: wrap; gap: 0.2rem 1rem; justify-content: space-between; border-top: 1px solid var(--hair); padding-top: 0.45rem; font-size: 0.62rem; letter-spacing: 0.12em; }
  .caption b { font-weight: 900; }
  .caption span { color: var(--dim); }
  .colophon { display: flex; flex-wrap: wrap; gap: 0.4rem 1.2rem; align-items: center; justify-content: space-between; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); font-size: 0.54rem; letter-spacing: 0.2em; color: var(--dim); }
  .setzerei { display: inline-flex; align-items: center; gap: 0.35rem; color: var(--ink); }
  .setzerei i { width: 7px; height: 12px; background: var(--red); }
  .colophon svg { width: 18px; height: 18px; color: var(--red); }
  @media (min-width: 768px) {
    .spread { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); grid-template-rows: 1fr; }
    .row { flex: 1; }
    .plate svg { max-height: 60dvh; }
  }
  @media (min-width: 1200px) {
    .spread { grid-template-columns: 470px minmax(0, 1fr); padding: 1.2rem 1.4rem; gap: 1.4rem; }
    .row { min-height: 64px; }
  }
  @media (hover: hover) and (pointer: fine) {
    .row:hover:not(.on) { background: oklch(17% 0.012 260 / 0.07); }
  }
  @media (prefers-reduced-motion: reduce) {
    .plate { transition: none; }
  }
</style>