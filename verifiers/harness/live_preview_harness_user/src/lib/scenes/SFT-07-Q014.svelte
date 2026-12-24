<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  const POSTERS = [
    { id: 'p1', title: 'Cemento Armato', date: '12 MAR 1977', venue: 'PALASPORT · BOLOGNA', hue: 28, shape: 0 },
    { id: 'p2', title: 'Notte Metallo', date: '04 NOV 1979', venue: 'VELVET · MILANO', hue: 210, shape: 1 },
    { id: 'p3', title: 'Ferro Battuto', date: '21 GIU 1981', venue: 'ARENA · VERONA', hue: 140, shape: 2 },
    { id: 'p4', title: 'Vetro Rotto', date: '09 FEB 1983', venue: 'TENTH · TORINO', hue: 330, shape: 3 },
    { id: 'p5', title: 'Catrame Vivo', date: '30 OTT 1985', venue: 'FORTE · ROMA', hue: 60, shape: 4 },
    { id: 'p6', title: 'Luce Nera', date: '17 APR 1989', venue: 'BASILE · PALERMO', hue: 270, shape: 5 }
  ];
  let root: HTMLElement | null = $state(null);
  let list: HTMLDivElement | null = $state(null);
  let cards = $state<(HTMLDivElement | null)[]>([null, null, null]);
  let hover = $state<number | null>(null);
  let sel = $state(0);
  let stamped = $state(false);
  let reduced = false;
  const shown = $derived(hover ?? sel);
  const poster = $derived(POSTERS[shown]);
  const selPoster = $derived(POSTERS[sel]);
  let movers: { x: ((v: number) => void) | null; y: ((v: number) => void) | null }[] = [];

  const riot: Attachment<HTMLElement> = (el) => {
    root = el;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    movers = cards.map((c, i) => ({
      x: c ? gsap.quickTo(c, 'x', { duration: 0.3 + i * 0.26, ease: 'power3.out' }) : null,
      y: c ? gsap.quickTo(c, 'y', { duration: 0.3 + i * 0.26, ease: 'power3.out' }) : null
    }));
    list?.addEventListener('pointermove', (e) => {
      if (!fine.matches || reduced || !root) return;
      const r = root.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      for (const m of movers) { m.x?.(x); m.y?.(y); }
    }, { signal: events.signal });
    list?.addEventListener('pointerleave', leave, { signal: events.signal });
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-row]', { x: -34, duration: 0.5, ease: 'power4.out', stagger: 0.06, clearProps: 'transform' });
      gsap.from('[data-preview]', { scale: 0.9, rotation: -2, duration: 0.6, ease: 'back.out(2)', clearProps: 'transform' });
      gsap.to('[data-marquee]', { xPercent: -50, duration: 22, ease: 'none', repeat: -1 });
      gsap.to('[data-new]', { opacity: 0.15, duration: 0.7, ease: 'steps(1)', repeat: -1, yoyo: true });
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

  function enter(i: number) {
    if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    hover = i;
    cards.forEach((c, k) => { if (c) gsap.to(c, { opacity: k === 0 ? 1 : k === 1 ? 0.5 : 0.25, scale: 1 - k * 0.08, duration: 0.25, ease: 'power2.out', overwrite: 'auto' }); });
  }
  function leave() {
    hover = null;
    cards.forEach((c) => { if (c) gsap.to(c, { opacity: 0, scale: 0.6, duration: 0.3, ease: 'power3.in', overwrite: 'auto' }); });
  }
</script>

<main class="riot" {@attach riot}>
  <header class="mast" data-row>
    <strong>POSTER&nbsp;RIOT</strong>
    <span>ARCHIVIO MANIFESTI · 1977–1989</span>
    <span class="new" data-new>NEW ACQUISITION ✳</span>
  </header>

  <div class="floor">
    <div class="list" bind:this={list} aria-label="Poster archive list">
      {#each POSTERS as p, i (p.id)}
        <button
          type="button"
          class="row"
          class:sel={sel === i}
          data-row
          aria-pressed={sel === i}
          onmouseenter={() => enter(i)}
          onfocus={() => enter(i)}
          onblur={leave}
          onclick={() => { sel = i; stamped = false; }}
        >
          <b>{String(i + 1).padStart(2, '0')}</b>
          <span class="t">{p.title}<em>{p.date} · {p.venue}</em></span>
          <span class="dot" style:background={`oklch(62% 0.2 ${p.hue})`} aria-hidden="true"></span>
        </button>
      {/each}
      <p class="list-note" data-row>IL PUNTATORE TRASCINA IL MANIFESTO: DUE ECHI IN RITARDO, COME CARTA STRAPPATA DALLA MANO.</p>
    </div>

    <aside class="preview" aria-label="Selected poster">
      <div class="sheet" data-preview style:background={`oklch(94% 0.01 90)`}>
        <svg viewBox="0 0 180 240" aria-hidden="true">
          {#if selPoster.shape === 0}
            <rect x="-30" y="120" width="260" height="40" fill={`oklch(58% 0.2 ${selPoster.hue})`} transform="rotate(-18 90 120)"/>
            <rect x="-30" y="170" width="260" height="18" fill="oklch(16% 0.01 260)" transform="rotate(-18 90 120)"/>
          {:else if selPoster.shape === 1}
            <circle cx="90" cy="100" r="58" fill={`oklch(58% 0.2 ${selPoster.hue})`}/>
            <rect x="20" y="96" width="140" height="8" fill="oklch(94% 0.01 90)"/>
          {:else if selPoster.shape === 2}
            <path d="M90 30l26 60 64 6-48 42 14 62-56-34-56 34 14-62-48-42 64-6z" fill={`oklch(58% 0.2 ${selPoster.hue})`}/>
          {:else if selPoster.shape === 3}
            <path d="M30 40l50 30-20 50 60-20-10 60 40-30" fill="none" stroke={`oklch(58% 0.2 ${selPoster.hue})`} stroke-width="14"/>
          {:else if selPoster.shape === 4}
            <rect x="24" y="40" width="132" height="132" fill={`oklch(58% 0.2 ${selPoster.hue})`}/>
            <circle cx="90" cy="106" r="34" fill="oklch(94% 0.01 90)"/>
          {:else}
            <rect x="0" y="0" width="180" height="120" fill="oklch(16% 0.01 260)"/>
            <circle cx="90" cy="120" r="44" fill={`oklch(58% 0.2 ${selPoster.hue})`}/>
          {/if}
          <rect x="6" y="186" width="168" height="44" fill="oklch(94% 0.01 90)"/>
          <text x="14" y="206" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size={selPoster.title.length > 11 ? 15 : 21} fill="oklch(16% 0.01 260)">{selPoster.title.toUpperCase()}</text>
          <text x="14" y="224" font-family="monospace" font-size="9" fill="oklch(40% 0.01 260)">{selPoster.date}</text>
        </svg>
      </div>
      <dl data-preview>
        <div><dt>DATA</dt><dd>{selPoster.date}</dd></div>
        <div><dt>SEDE</dt><dd>{selPoster.venue}</dd></div>
        <div><dt>STAMPA</dt><dd>SERIGRAFIA 2/4</dd></div>
        <div><dt>STATO</dt><dd>{stamped ? 'COLLEZIONATO ✓' : 'IN ARCHIVIO'}</dd></div>
      </dl>
      <button type="button" class="stamp" aria-pressed={stamped} onclick={() => (stamped = !stamped)}>{stamped ? 'COLLEZIONATO ✓' : 'COLLEZIONA'}</button>
      <p class="prev-note" data-preview>Manifesti stampati a mano su carta da zucchero: il colore è un solo passaggio, il nero è la folla.</p>
    </aside>
  </div>

  <footer class="marquee" aria-hidden="true">
    <div class="track" data-marquee>
      {#each Array(2) as _}
        <span>POSTER RIOT ✳ ARCHIVIO MANIFESTI ✳ 1977–1989 ✳ SERIGRAFIA ✳ CARTA DA ZUCCHERO ✳ </span>
      {/each}
    </div>
  </footer>

  {#each [0, 1, 2] as k}
    <div class="fly" bind:this={cards[k]} style:z-index={30 - k} aria-hidden="true">
      <svg viewBox="0 0 180 240">
        <rect x="0" y="0" width="180" height="240" fill="oklch(94% 0.01 90)"/>
        {#if poster.shape === 0}
          <rect x="-30" y="120" width="260" height="40" fill={`oklch(58% 0.2 ${poster.hue})`} transform="rotate(-18 90 120)"/>
        {:else if poster.shape === 1}
          <circle cx="90" cy="100" r="58" fill={`oklch(58% 0.2 ${poster.hue})`}/>
        {:else if poster.shape === 2}
          <path d="M90 30l26 60 64 6-48 42 14 62-56-34-56 34 14-62-48-42 64-6z" fill={`oklch(58% 0.2 ${poster.hue})`}/>
        {:else if poster.shape === 3}
          <path d="M30 40l50 30-20 50 60-20-10 60 40-30" fill="none" stroke={`oklch(58% 0.2 ${poster.hue})`} stroke-width="14"/>
        {:else if poster.shape === 4}
          <rect x="24" y="40" width="132" height="132" fill={`oklch(58% 0.2 ${poster.hue})`}/>
          <circle cx="90" cy="106" r="34" fill="oklch(94% 0.01 90)"/>
        {:else}
          <rect x="0" y="0" width="180" height="120" fill="oklch(16% 0.01 260)"/>
          <circle cx="90" cy="120" r="44" fill={`oklch(58% 0.2 ${poster.hue})`}/>
        {/if}
        <rect x="6" y="186" width="168" height="44" fill="oklch(94% 0.01 90)"/>
        <text x="14" y="206" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size={poster.title.length > 11 ? 15 : 21} fill="oklch(16% 0.01 260)">{poster.title.toUpperCase()}</text>
      </svg>
    </div>
  {/each}
</main>

<style>
  .riot {
    --paper: oklch(90% 0.012 90);
    --ink: oklch(16% 0.01 260);
    --red: oklch(56% 0.22 28);
    --dim: oklch(42% 0.012 260);
    --hair: oklch(16% 0.01 260 / 0.3);
    position: relative;
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    overflow-x: clip;
    background: var(--paper);
    background-image: repeating-linear-gradient(0deg, oklch(16% 0.01 260 / 0.04) 0 2px, transparent 2px 9px);
    color: var(--ink);
    font: 700 clamp(0.74rem, 0.9vw, 0.9rem) / 1.4 Arial, Helvetica, sans-serif;
  }
  .mast { display: flex; flex-wrap: wrap; gap: 0.3rem 1.4rem; align-items: center; justify-content: space-between; padding: 0.7rem 1rem; border-bottom: 3px solid var(--ink); }
  .mast strong { font: 900 clamp(1.4rem, 3vw, 2.4rem) / 1 Arial, sans-serif; letter-spacing: -0.03em; }
  .mast span { font-size: 0.6rem; letter-spacing: 0.24em; color: var(--dim); }
  .mast .new { color: var(--red); }
  .floor { min-height: 0; display: flex; flex-direction: column; gap: 0.9rem; padding: 0.9rem 1rem; }
  .list { flex: none; display: flex; flex-direction: column; min-height: 0; }
  .row { display: grid; grid-template-columns: 2.6rem 1fr auto; gap: 0.8rem; align-items: center; min-height: 62px; padding: 0.4rem 0.6rem; border: 0; border-top: 2px solid var(--ink); background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .row:last-of-type { border-bottom: 2px solid var(--ink); }
  .row b { font: 900 1.3rem Arial, sans-serif; color: var(--red); }
  .row .t { font: 900 clamp(1.1rem, 2.2vw, 1.9rem) / 1.05 Arial, sans-serif; letter-spacing: -0.02em; text-transform: uppercase; }
  .row .t em { display: block; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.18em; color: var(--dim); font-style: normal; margin-top: 0.2rem; }
  .row .dot { width: 14px; height: 14px; }
  .row.sel { background: var(--ink); color: var(--paper); }
  .row.sel .t em { color: oklch(90% 0.012 90 / 0.7); }
  .list-note { margin: 0.6rem 0 0; font-size: 0.56rem; letter-spacing: 0.16em; color: var(--dim); }
  .preview { flex: none; display: flex; flex-direction: column; gap: 0.7rem; min-height: 0; }
  .sheet { border: 3px solid var(--ink); box-shadow: 8px 8px 0 var(--red); max-width: 220px; }
  .sheet svg { width: 100%; height: auto; display: block; }
  .preview dl { margin: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem; }
  .preview dl div { border: 2px solid var(--ink); padding: 0.4rem 0.5rem; display: grid; gap: 0.1rem; }
  .preview dt { font-size: 0.5rem; letter-spacing: 0.24em; color: var(--dim); }
  .preview dd { margin: 0; font: 900 0.72rem Arial, sans-serif; letter-spacing: 0.04em; }
  .stamp { min-height: 48px; border: 3px solid var(--ink); background: var(--red); color: var(--paper); font: 900 0.7rem Arial, sans-serif; letter-spacing: 0.26em; cursor: pointer; }
  .stamp[aria-pressed='true'] { background: var(--ink); }
  .prev-note { margin: 0; font-size: 0.6rem; color: var(--dim); }
  .marquee { overflow: hidden; border-top: 3px solid var(--ink); background: var(--ink); color: var(--paper); padding: 0.5rem 0; }
  .track { display: flex; white-space: nowrap; will-change: transform; }
  .track span { font: 900 0.95rem Arial, sans-serif; letter-spacing: 0.14em; }
  .fly { position: absolute; left: 0; top: 0; width: 150px; margin: -190px 0 0 -75px; opacity: 0; pointer-events: none; border: 2px solid var(--ink); box-shadow: 6px 6px 0 oklch(16% 0.01 260 / 0.35); will-change: transform, opacity; }
  .fly svg { width: 100%; height: auto; display: block; }
  @media (min-width: 768px) {
    .floor { display: grid; grid-template-columns: minmax(0, 1fr) 340px; }
    .row { flex: 1; }
    .preview { overflow-y: auto; }
    .sheet { max-width: none; }
  }
  @media (min-width: 1200px) {
    .floor { grid-template-columns: minmax(0, 1fr) 400px; padding: 1.2rem 1.4rem; gap: 1.4rem; }
  }
  @media (hover: hover) and (pointer: fine) {
    .row:hover:not(.sel) { background: oklch(16% 0.01 260 / 0.08); }
    .stamp:hover:not([aria-pressed='true']) { background: var(--ink); }
  }
  @media (prefers-reduced-motion: reduce) {
    .fly { display: none; }
  }
</style>